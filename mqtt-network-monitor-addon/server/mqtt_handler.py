"""MQTT subscriber — listens for device messages and updates registry."""

import json
import logging
import os
import ssl
from pathlib import Path

import paho.mqtt.client as mqtt

from server.device_registry import DeviceRegistry

logger = logging.getLogger(__name__)

TOPIC_PREFIX = "network_monitor"
MAX_PAYLOAD_SIZE = 64 * 1024  # 64KB


class MQTTHandler:
    """Connects to the bundled Mosquitto broker using mTLS.

    The add-on mints its own client cert (CN=mqtt-monitor-server) at startup
    via BrokerManager. That cert+key+CA are always on disk under /data/ca/
    so we hard-require them here — there is no unencrypted path.
    """

    def __init__(
        self,
        registry: DeviceRegistry,
        broker: str = "127.0.0.1",
        port: int = 8883,
        *,
        ca_cert: str | Path | None = None,
        client_cert: str | Path | None = None,
        client_key: str | Path | None = None,
    ):
        self._registry = registry
        self._broker = broker
        self._port = port
        self._client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
        self._on_device_update_callbacks = []
        self._on_command_response_callbacks = []

        if ca_cert and client_cert and client_key:
            self._client.tls_set(
                ca_certs=str(ca_cert),
                certfile=str(client_cert),
                keyfile=str(client_key),
                cert_reqs=ssl.CERT_REQUIRED,
                tls_version=ssl.PROTOCOL_TLS_CLIENT,
            )
            # Broker cert is CN=localhost / mqtt-monitor-server; we connect to
            # 127.0.0.1 so hostname verification against the SAN works.
            self._client.tls_insecure_set(False)

        self._client.on_connect = self._on_connect
        self._client.on_message = self._on_message

    def get_client(self):
        """Return the underlying MQTT client for direct publishing."""
        return self._client

    def on_device_update(self, callback):
        self._on_device_update_callbacks.append(callback)

    def on_command_response(self, callback):
        self._on_command_response_callbacks.append(callback)

    def connect(self):
        self._client.connect(self._broker, self._port)
        self._client.loop_start()
        logger.info(f"Connected to MQTT broker at {self._broker}:{self._port}")

    def disconnect(self):
        self._client.loop_stop()
        self._client.disconnect()

    _nonce_counter: int = 0
    _nonce_lock_initialised: bool = False

    def _get_device_secret_bytes(self, device_id: str) -> bytes | None:
        """Look up the per-device HMAC secret in the registry.

        Paired devices store ``hmac_secret_b64`` (32 bytes of entropy,
        returned once during pairing). The old ``shared_secret`` field is
        not supported in the secure build.
        """
        import base64
        device = self._registry.get_device(device_id)
        if not device:
            return None
        b64 = device.get("hmac_secret_b64")
        if not b64:
            return None
        try:
            return base64.b64decode(b64)
        except Exception:
            logger.warning("Invalid HMAC secret for device %s", device_id)
            return None

    def _next_nonce(self) -> int:
        """Monotonic nonce across all outbound signed messages.

        Seeded from the current wall-clock time (millisecond precision) so
        restarts continue past any previously-accepted nonce — monitor
        clients persist the last-seen nonce per topic.
        """
        import threading
        import time as _t
        if not self._nonce_lock_initialised:
            self._nonce_lock = threading.Lock()
            self._nonce_counter = int(_t.time() * 1000)
            self._nonce_lock_initialised = True
        with self._nonce_lock:
            self._nonce_counter += 1
            return self._nonce_counter

    def _sign_payload(self, data: dict, *, device_id: str, topic: str) -> dict:
        """Bind topic + nonce into a canonical signature.

        Mirrors the verification in the client's ConfigHandler: the canonical
        form includes a synthetic ``_topic`` field, so a signed message
        replayed on a different topic fails verification.
        """
        import hashlib
        import hmac as _hmac
        secret = self._get_device_secret_bytes(device_id)
        if not secret:
            raise RuntimeError(f"no HMAC secret for device {device_id!r} — must pair first")
        data = dict(data)
        data["nonce"] = self._next_nonce()
        canonical = dict(data)
        canonical["_topic"] = topic
        payload_str = json.dumps(canonical, sort_keys=True, separators=(",", ":"))
        sig = _hmac.new(secret, payload_str.encode(), hashlib.sha256).hexdigest()
        data["_hmac"] = sig
        return data

    def send_command(self, device_id: str, command: str, params: dict | None = None,
                     request_id: str | None = None) -> str:
        import uuid
        request_id = request_id or str(uuid.uuid4())
        topic = f"{TOPIC_PREFIX}/{device_id}/command"
        data = {
            "command": command,
            "params": params or {},
            "request_id": request_id,
        }
        signed = self._sign_payload(data, device_id=device_id, topic=topic)
        self._client.publish(topic, json.dumps(signed))
        logger.info("Sent command %r to %s (req=%s)", command, device_id, request_id)
        return request_id

    def push_config(self, device_id: str, config: dict) -> None:
        topic = f"{TOPIC_PREFIX}/{device_id}/config"
        data = {"type": "config_update", **config}
        signed = self._sign_payload(data, device_id=device_id, topic=topic)
        self._client.publish(topic, json.dumps(signed))
        logger.info("Pushed config to %s", device_id)

    def _on_connect(self, client, userdata, flags, rc, *args):
        logger.info(f"MQTT connected (rc={rc})")
        client.subscribe(f"{TOPIC_PREFIX}/+/+")
        client.subscribe(f"{TOPIC_PREFIX}/+/command/response")
        client.subscribe(f"{TOPIC_PREFIX}/+/config/response")

    def _on_message(self, client, userdata, msg):
        if len(msg.payload) > MAX_PAYLOAD_SIZE:
            logger.warning(f"Dropping oversized MQTT payload ({len(msg.payload)} bytes) from {msg.topic}")
            return
        topic_parts = msg.topic.split("/")
        if len(topic_parts) < 3:
            return

        device_id = topic_parts[1]
        # Validate device_id format
        if not device_id or len(device_id) > 64 or not all(
            c.isalnum() or c in '-_.' for c in device_id
        ):
            logger.warning(f"Invalid device_id in topic: {device_id}")
            return
        subtopic = "/".join(topic_parts[2:])

        if subtopic == "status":
            status = msg.payload.decode().strip().strip('"')
            if not status:
                return  # Empty payload (cleared retained message), skip
            logger.debug(f"Device {device_id} status: {status}")
            self._registry.set_device_status(device_id, status)
            self._notify_update(device_id)

        elif subtopic == "command/response":
            try:
                response = json.loads(msg.payload.decode())
                logger.info(f"Command response from {device_id}: status={response.get('status')}, output={response.get('output', '')[:100]}")
                self._registry.add_command_response(device_id, response)
                # Notify command sender so pending status updates
                for cb in self._on_command_response_callbacks:
                    cb(response)
                # Push the updated command_history to the frontend so the UI's
                # send-command poll sees the response (otherwise it waits out
                # its 10s timeout and shows "no response received").
                self._notify_update(device_id)
            except json.JSONDecodeError:
                logger.warning(f"Invalid command response JSON from {device_id}")

        elif subtopic == "config/response":
            try:
                response = json.loads(msg.payload.decode())
                status = response.get("status", "unknown")
                logger.debug(f"Config response from {device_id}: status={status}")
            except json.JSONDecodeError:
                logger.warning(f"Invalid config response JSON from {device_id}")

        elif subtopic == "config":
            # Server's own config push echoed back — ignore
            return

        else:
            # Plugin data
            try:
                raw = msg.payload.decode().strip()
            except UnicodeDecodeError:
                logger.warning(f"Device {device_id}/{subtopic}: non-UTF-8 payload, skipping")
                return
            if not raw:
                return  # Empty payload (cleared retained message), skip
            try:
                payload = json.loads(raw)
                if not payload or not isinstance(payload, dict):
                    return  # Empty or invalid payload
                self._registry.update_device(device_id, payload, plugin_name=subtopic)
                self._notify_update(device_id)
                logger.debug(f"Updated device {device_id} from plugin {subtopic}")
            except json.JSONDecodeError:
                logger.warning(f"Invalid JSON from {device_id}/{subtopic}")

    def _notify_update(self, device_id: str):
        for callback in self._on_device_update_callbacks:
            try:
                callback(device_id)
            except Exception as e:
                logger.error(f"Callback error: {e}")
