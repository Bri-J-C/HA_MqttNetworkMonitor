"""Main MQTT Monitor client — orchestrates plugins, MQTT, and commands."""

import json
import logging
import os
import shlex
import signal
import sys
import threading
import time
from pathlib import Path

import paho.mqtt.client as mqtt

from mqtt_monitor.command_handler import CommandHandler
from mqtt_monitor.config import Config, ConfigLoader
from mqtt_monitor.config_handler import ConfigHandler
from mqtt_monitor.message import MessageBuilder
from mqtt_monitor.plugins.registry import PluginRegistry

logger = logging.getLogger(__name__)

MIN_INTERVAL = 5  # seconds — prevents tight loops from misconfigured remotes


WATCHDOG_INTERVAL = 10  # seconds between connection health checks
WATCHDOG_RECONNECT_AFTER = 60  # force full reconnect after this many seconds disconnected


class MQTTMonitorClient:
    def __init__(self, config: Config, config_dir: Path | None = None):
        self.config = config
        # paho MQTT client_id = device CN ensures broker log messages are readable.
        self._mqtt = mqtt.Client(
            mqtt.CallbackAPIVersion.VERSION2,
            client_id=f"mqtt-monitor-{config.device.id}",
        )
        self._message_builder = MessageBuilder(
            device_id=config.device.id,
            device_name=config.device.name,
            device_type=config.device.type,
            tags=config.device.tags,
            allowed_commands=config.allowed_commands,
        )
        self._command_handler = CommandHandler(config.allowed_commands)
        self._local_commands = set(config.allowed_commands)  # never removed by remote push
        self._plugins = []
        self._plugin_timers: dict[str, threading.Timer] = {}
        self._timer_lock = threading.Lock()
        self._running = False
        self._last_published: dict[str, dict] = {}
        self._force_full_publish = True
        self._last_connected_at: float = 0
        self._disconnect_logged = False

        _config_dir = config_dir if config_dir is not None else Path(".")
        # HMAC is mandatory in the secure build. shared_secret comes from
        # config.hmac_secret_b64 which was populated at pairing time.
        self._config_handler = ConfigHandler(
            _config_dir,
            on_config_applied=self._apply_config_update,
            shared_secret=config.hmac_secret_b64,
        )

        registry = PluginRegistry()
        registry.load_builtins()
        self._plugins = registry.create_from_config(config.plugins)
        self._sync_active_plugins()

        self._mqtt.on_connect = self._on_connect
        self._mqtt.on_disconnect = self._on_disconnect
        self._mqtt.on_message = self._on_message

    def _setup_mqtt(self):
        """One-time MQTT client configuration (mTLS).

        The secure build requires mutual TLS: we present a client cert signed
        by the add-on's CA; the broker presents a cert also signed by that CA.
        No username/password path exists.

        Deliberately NO Last-Will-and-Testament: the broker-side LWT delivery
        can race with the reconnect publish after a keep-alive blip, leaving
        the retained status topic stuck at ``offline`` while the client is
        healthy. The add-on's own heartbeat check (see
        ``device_registry.check_stale_devices``) is the single source of truth
        for abnormal disconnects; graceful shutdowns still publish ``offline``
        explicitly from ``stop()`` / the SIGTERM handler.
        """
        import ssl

        broker = self.config.broker
        for p in (broker.ca_cert, broker.client_cert, broker.client_key):
            if not Path(p).exists():
                raise FileNotFoundError(f"required cert file missing: {p}")

        self._mqtt.tls_set(
            ca_certs=str(broker.ca_cert),
            certfile=str(broker.client_cert),
            keyfile=str(broker.client_key),
            cert_reqs=ssl.CERT_REQUIRED,
            tls_version=ssl.PROTOCOL_TLS_CLIENT,
        )
        self._mqtt.tls_insecure_set(False)
        self._mqtt.reconnect_delay_set(min_delay=1, max_delay=30)

    def connect(self):
        self._mqtt.connect(self.config.broker.host, self.config.broker.port, keepalive=60)

    def _force_reconnect(self):
        """Tear down and rebuild the MQTT connection from scratch."""
        try:
            self._mqtt.loop_stop()
        except Exception:
            pass
        try:
            self._mqtt.disconnect()
        except Exception:
            pass
        self.connect()
        self._mqtt.loop_start()

    def _on_disconnect(self, client, userdata, *args):
        # paho v2 can fire this callback twice per disconnect — deduplicate
        if self._disconnect_logged:
            return
        self._disconnect_logged = True
        # Extract reason code if available (paho v2 passes it in args)
        rc = None
        for arg in args:
            if hasattr(arg, 'value'):
                rc = arg  # ReasonCode object
                break
            if isinstance(arg, int):
                rc = arg
                break
        reason = f" (rc={rc})" if rc is not None else ""
        logger.warning(f"Disconnected from MQTT broker{reason}")
        # Cancel all plugin timers -- _on_connect will restart them
        with self._timer_lock:
            for timer in self._plugin_timers.values():
                timer.cancel()
            self._plugin_timers.clear()

    def _on_connect(self, client, userdata, flags, rc, *args):
        if rc != 0:
            logger.error(f"MQTT connection failed (rc={rc})")
            return
        logger.info(f"Connected to MQTT broker (rc={rc})")
        self._last_connected_at = time.time()
        self._disconnect_logged = False
        # Cancel any leftover timers from previous connection
        with self._timer_lock:
            for timer in self._plugin_timers.values():
                timer.cancel()
            self._plugin_timers.clear()
        self._force_full_publish = True  # Send all attributes on reconnect
        self._last_published.clear()

        client.publish(
            self._message_builder.status_topic,
            payload="online",
            retain=True,
        )

        client.subscribe(self._message_builder.command_topic)
        client.subscribe(self._message_builder.config_topic)

        self._start_collection()

    def _verify_hmac(self, data: dict, *, topic: str) -> bool:
        """Verify HMAC (fail-closed) over payload + topic + monotonic nonce.

        The secure build uses the same HMAC layer for both command and
        config messages. The ``_config_handler`` already owns the secret +
        the replay-protection state, so delegate to it for commands too.
        """
        return self._config_handler.verify_hmac(data, topic=topic)

    def _on_message(self, client, userdata, msg):
        if msg.topic == self._message_builder.command_topic:
            try:
                payload_str = msg.payload.decode()
            except UnicodeDecodeError:
                logger.warning(f"Non-UTF8 payload on {msg.topic}, ignoring")
                return

            try:
                data = json.loads(payload_str)
            except json.JSONDecodeError:
                logger.warning("Invalid JSON on command topic")
                return

            logger.info("Received command: %s", data.get("command", "?"))
            if not self._verify_hmac(data, topic=msg.topic):
                client.publish(
                    self._message_builder.command_response_topic,
                    payload=json.dumps({
                        "request_id": data.get("request_id", ""),
                        "status": "rejected",
                        "output": "Authentication failed",
                    }),
                )
                return

            result = self._command_handler.handle(json.dumps(data))
            client.publish(self._message_builder.command_response_topic, payload=json.dumps(result))

        elif msg.topic == self._message_builder.config_topic:
            try:
                payload_str = msg.payload.decode()
            except UnicodeDecodeError:
                logger.warning(f"Non-UTF8 payload on {msg.topic}, ignoring")
                return
            logger.info("Received config update")
            result = self._config_handler.handle_config_message(payload_str, topic=msg.topic)
            client.publish(self._message_builder.config_response_topic, payload=json.dumps(result))

    def _sync_active_plugins(self):
        """Keep MessageBuilder's active_plugins and collection_interval in sync."""
        self._message_builder.active_plugins = [p.name for p in self._plugins]
        # Report the interval of the first plugin as the collection interval
        if self._plugins:
            self._message_builder.collection_interval = self._plugins[0].interval

    def _publish_metadata(self):
        """Publish metadata message (allowed_commands, active_plugins, interval)."""
        message = self._message_builder.build_metadata_message()
        topic = self._message_builder.topic_for_plugin("metadata")
        self._mqtt.publish(topic, message)
        logger.info("Published metadata")

    def _apply_config_update(self, remote_config: dict):
        """Apply remote config changes to running plugins."""
        if "interval" in remote_config:
            try:
                new_interval = max(int(remote_config["interval"]), MIN_INTERVAL)
            except (ValueError, TypeError):
                logger.warning(f"Invalid interval value: {remote_config['interval']}")
                new_interval = None
            if new_interval:
                for plugin in self._plugins:
                    plugin.interval = new_interval
                    logger.info(f"Updated {plugin.name} interval to {new_interval}s")

        # Handle custom_command plugin — create, update, or remove sensors
        plugins_config = remote_config.get("plugins", {})
        cc_config = plugins_config.get("custom_command", {})
        cc_commands = cc_config.get("commands")  # None means not specified, {} means empty
        if cc_commands is not None:
            from mqtt_monitor.plugins.custom_command import CustomCommandPlugin
            existing = None
            for p in self._plugins:
                if p.name == "custom_command":
                    existing = p
                    break

            if existing:
                # Replace commands entirely — this handles removals
                existing.commands = dict(cc_commands)
                if "interval" in cc_config:
                    existing.interval = max(cc_config["interval"], MIN_INTERVAL)
                logger.info(f"Set custom_command sensors: {list(cc_commands.keys()) if cc_commands else '(none)'}")
            elif cc_commands:
                new_plugin = CustomCommandPlugin({
                    "commands": cc_commands,
                    "interval": max(cc_config.get("interval", remote_config.get("interval", 30)), MIN_INTERVAL),
                })
                self._plugins = [*self._plugins, new_plugin]
                if self._running:
                    self._schedule_plugin(new_plugin)
                logger.info(f"Created custom_command plugin with: {list(cc_commands.keys())}")

        if "commands" in remote_config:
            pushed_cmds = remote_config["commands"]
            # Remove commands that were previously pushed but are no longer in the list
            # Keep commands that came from the original config (self._local_commands)
            current = self._command_handler.get_commands()
            for name in list(current.keys()):
                if name not in pushed_cmds and name not in self._local_commands:
                    self._command_handler.remove_command(name)
                    logger.info(f"Removed remote command: {name}")
            # Add/update commands from the push. The server stores commands as
            # shell *strings*; the secure CommandHandler is argv-list only, so
            # tokenise strings into an argv list — never char-explode via
            # list(str). posix=False on Windows preserves backslash paths.
            for name, shell_cmd in pushed_cmds.items():
                if isinstance(shell_cmd, str):
                    argv = shlex.split(shell_cmd, posix=(os.name != "nt"))
                else:
                    argv = shell_cmd
                try:
                    self._command_handler.add_command(name, argv)
                    self._command_handler.enable(name)
                except ValueError as exc:
                    logger.warning("Ignoring invalid pushed command %r: %s", name, exc)
                    continue
                logger.info(f"Added remote command: {name}")
            self._message_builder.allowed_commands = sorted(
                self._command_handler.allowed_commands
            )

        self._sync_active_plugins()

        # Republish metadata immediately so add-on sees the change
        if self._running:
            self._publish_metadata()
            self._reschedule_all_plugins()

    def _reschedule_all_plugins(self):
        """Cancel all plugin timers and reschedule immediately."""
        with self._timer_lock:
            for timer in self._plugin_timers.values():
                timer.cancel()
            self._plugin_timers.clear()
        for plugin in self._plugins:
            self._schedule_plugin(plugin)
        logger.info("Rescheduled all plugins after config update")

    def _collect_and_publish(self, plugin):
        try:
            attributes = plugin.collect()
            try:
                network = plugin.get_network_info()
            except Exception:
                network = None

            # Filter out unchanged static attributes (unless first publish)
            if plugin.static_attributes and not self._force_full_publish:
                prev = self._last_published.get(plugin.name, {})
                filtered = {}
                for name, data in attributes.items():
                    if name in plugin.static_attributes:
                        prev_val = prev.get(name)
                        if prev_val is not None and prev_val == data:
                            continue  # Skip — unchanged static attribute
                    filtered[name] = data
                if not filtered:
                    logger.debug(f"Skipped {plugin.name}: no changes")
                    return
                attributes = filtered

            # Track what we published
            if plugin.name not in self._last_published:
                self._last_published[plugin.name] = {}
            self._last_published[plugin.name].update(attributes)

            message = self._message_builder.build_attribute_message(
                plugin.name, attributes, network
            )
            topic = self._message_builder.topic_for_plugin(plugin.name)

            self._mqtt.publish(topic, message)
            logger.debug(f"Published {plugin.name}: {len(attributes)} attributes")
        except Exception as e:
            logger.error(f"Error collecting from {plugin.name}: {e}")

    def _schedule_plugin(self, plugin):
        if not self._running:
            return
        if self._mqtt.is_connected():
            self._collect_and_publish(plugin)
        if plugin.send_once:
            return  # Don't schedule recurring timer for send_once plugins
        # Cancel existing timer for this plugin before creating a new one
        with self._timer_lock:
            old_timer = self._plugin_timers.get(plugin.name)
            if old_timer:
                old_timer.cancel()
            timer = threading.Timer(plugin.interval, self._schedule_plugin, [plugin])
            timer.daemon = True
            timer.start()
            self._plugin_timers[plugin.name] = timer

    def _start_collection(self):
        self._running = True
        # Publish metadata once on connect
        self._publish_metadata()
        for plugin in self._plugins:
            self._schedule_plugin(plugin)
        self._force_full_publish = False  # Clear after ALL plugins get their initial publish

    def run(self):
        self._setup_mqtt()

        # Retry initial connection with backoff — on Windows the service
        # may start before the network is ready after a reboot.
        delay = 1
        max_delay = 30
        while True:
            try:
                self.connect()
                break
            except Exception as e:
                logger.warning(f"Initial MQTT connection failed: {e} — retrying in {delay}s")
                time.sleep(delay)
                delay = min(delay * 2, max_delay)

        self._running = True
        self._last_connected_at = time.time()

        # Start paho's network loop in a background thread.
        # paho handles basic reconnection internally; our watchdog below
        # catches cases where that stalls.
        self._mqtt.loop_start()

        def shutdown(sig, frame):
            logger.info("Shutting down...")
            self._running = False
            with self._timer_lock:
                for timer in self._plugin_timers.values():
                    timer.cancel()
                self._plugin_timers.clear()
            self._mqtt.publish(
                self._message_builder.status_topic,
                payload="offline",
                retain=True,
            )
            self._mqtt.loop_stop()
            self._mqtt.disconnect()
            sys.exit(0)

        # Signal handlers only work in the main thread (not when running as a Windows service)
        if threading.current_thread() is threading.main_thread():
            signal.signal(signal.SIGINT, shutdown)
            signal.signal(signal.SIGTERM, shutdown)

        # Watchdog loop — monitors connection health from the main thread.
        # If paho's built-in reconnect hasn't recovered within
        # WATCHDOG_RECONNECT_AFTER seconds, tear down and rebuild.
        # Uses exponential backoff (10s → 20s → 40s … 300s max) between
        # forced reconnect attempts to avoid log spam during long outages.
        watchdog_delay = WATCHDOG_INTERVAL
        while self._running:
            time.sleep(watchdog_delay)
            if self._mqtt.is_connected():
                self._last_connected_at = time.time()
                watchdog_delay = WATCHDOG_INTERVAL  # reset backoff
                continue
            disconnected_for = time.time() - self._last_connected_at
            if disconnected_for > WATCHDOG_RECONNECT_AFTER:
                logger.warning(
                    f"Disconnected for {disconnected_for:.0f}s, forcing full reconnect"
                )
                try:
                    self._force_reconnect()
                    self._last_connected_at = time.time()
                    watchdog_delay = WATCHDOG_INTERVAL  # reset on success
                except Exception as e:
                    logger.error(f"Forced reconnect failed: {e}")
                    watchdog_delay = min(watchdog_delay * 2, 300)  # backoff, cap 5 min
        self._mqtt.loop_stop()

    def stop(self):
        self._running = False
        with self._timer_lock:
            for timer in self._plugin_timers.values():
                timer.cancel()
            self._plugin_timers.clear()
        try:
            self._mqtt.publish(
                self._message_builder.status_topic,
                payload="offline",
                retain=True,
            )
            time.sleep(0.5)
        except Exception:
            pass
        self._mqtt.loop_stop()
        self._mqtt.disconnect()


def main():
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    )

    config_path = Path("config.yaml")
    if len(sys.argv) > 1:
        config_path = Path(sys.argv[1])

    remote_path = config_path.parent / "config.remote.yaml"
    config = ConfigLoader.load_with_remote(config_path, remote_path)
    logger.info(f"Starting MQTT Monitor for device: {config.device.id}")

    client = MQTTMonitorClient(config, config_dir=config_path.parent)
    client.run()


if __name__ == "__main__":
    main()
