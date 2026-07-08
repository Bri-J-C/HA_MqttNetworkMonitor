"""Tracks all known devices, their current state, tags, and groups."""

import copy
import logging
import threading
import time
from typing import Any

from server.storage.store import Storage

logger = logging.getLogger(__name__)

DEVICES_FILE = "devices.json"
GROUPS_FILE = "groups.json"


class DeviceRegistry:
    def __init__(self, storage: Storage):
        self._storage = storage
        self._lock = threading.RLock()
        self._devices: dict[str, dict[str, Any]] = {}
        self._groups: dict[str, dict[str, Any]] = {}
        self._warning_thresholds: dict[str, float] = {
            "cpu_usage": 90.0,
            "memory_usage": 90.0,
            "disk_usage": 95.0,
            "cpu_temp": 80.0,
        }
        self._settings_resolver = None
        self._devices_dirty = False
        self._devices_save_timer = None
        self._devices_save_lock = threading.Lock()
        self._groups_dirty = False
        self._groups_save_timer = None
        self._groups_save_lock = threading.Lock()
        self._load()

    def _load(self):
        devices = self._storage.load(DEVICES_FILE)
        if devices:
            self._devices = devices
        groups = self._storage.load(GROUPS_FILE)
        if groups:
            self._groups = groups

    def _mark_devices_dirty(self):
        """Mark devices as needing save. Actual save happens within 5 seconds."""
        self._devices_dirty = True
        with self._devices_save_lock:
            if self._devices_save_timer is None:
                self._devices_save_timer = threading.Timer(5.0, self._flush_devices)
                self._devices_save_timer.daemon = True
                self._devices_save_timer.start()

    def _flush_devices(self):
        """Actually write devices to disk."""
        with self._devices_save_lock:
            self._devices_save_timer = None
            if self._devices_dirty:
                with self._lock:
                    snapshot = copy.deepcopy(self._devices)
                self._storage.save(DEVICES_FILE, snapshot)
                self._devices_dirty = False

    def _save_devices(self):
        """Debounced save — marks dirty and schedules a flush within 5 seconds."""
        self._mark_devices_dirty()

    def _mark_groups_dirty(self):
        """Mark groups as needing save. Actual save happens within 5 seconds."""
        self._groups_dirty = True
        with self._groups_save_lock:
            if self._groups_save_timer is None:
                self._groups_save_timer = threading.Timer(5.0, self._flush_groups)
                self._groups_save_timer.daemon = True
                self._groups_save_timer.start()

    def _flush_groups(self):
        """Actually write groups to disk."""
        with self._groups_save_lock:
            self._groups_save_timer = None
            if self._groups_dirty:
                with self._lock:
                    snapshot = copy.deepcopy(self._groups)
                self._storage.save(GROUPS_FILE, snapshot)
                self._groups_dirty = False

    def _save_groups(self):
        """Debounced save — marks dirty and schedules a flush within 5 seconds."""
        self._mark_groups_dirty()

    def _flush_groups_immediate(self):
        """Persist groups to disk immediately (bypasses debounce)."""
        with self._lock:
            snapshot = copy.deepcopy(self._groups)
        self._storage.save(GROUPS_FILE, snapshot)
        self._groups_dirty = False
        if self._groups_save_timer:
            self._groups_save_timer.cancel()
            self._groups_save_timer = None

    def flush(self):
        """Force immediate save of both devices and groups. Call on shutdown."""
        self._flush_devices()
        self._flush_groups()

    @staticmethod
    def _default_device(device_id: str) -> dict:
        """Return a new device record with all default fields."""
        return {
            "device_id": device_id,
            "first_seen": time.time(),
            "status": "online",
            "server_tags": [],
            "groups": [],
            "group_policy": None,
            "ha_exposure_overrides": {},
            "threshold_overrides": {},
            "allowed_commands": [],
            "server_commands": {},
            "server_sensors": {},
            "config_interval": None,
            "hidden_attributes": [],
            "hidden_commands": [],
            "attributes": {},
        }

    # Fields that MQTT telemetry is NOT allowed to set. In the secure build
    # these are either server-authored or admin-set-only. Letting them flow
    # from MQTT would let any publisher smuggle shell-command templates
    # into a device record (see security review C1/C3).
    _MQTT_FORBIDDEN_KEYS = frozenset({
        "allowed_commands",
        "commands",
        "server_commands",
        "server_sensors",
        "custom_commands",
        "custom_sensors",
        "hmac_secret_b64",
        "shared_secret",
        "paired",
        "group_policy",
    })

    def update_device(self, device_id: str, payload: dict, plugin_name: str | None = None) -> None:
        with self._lock:
            # Secure build invariant: only *paired* devices publish telemetry.
            # A payload arriving before pairing means the client forged the
            # topic — drop it, don't auto-create.
            if device_id not in self._devices:
                logger.warning("Dropping telemetry from unpaired device_id=%r", device_id)
                return
            if not self._devices[device_id].get("paired"):
                logger.warning("Dropping telemetry from unpaired device_id=%r", device_id)
                return

            # Strip forbidden keys (defence in depth — broker ACLs already
            # prevent cross-device publishes, but a compromised device MUST
            # NOT be able to rewrite its own allowlist from telemetry).
            payload = {k: v for k, v in payload.items() if k not in self._MQTT_FORBIDDEN_KEYS}

            device = self._devices[device_id]
            device["device_name"] = payload.get("device_name", device.get("device_name") or device_id)
            device["device_type"] = payload.get("device_type", device.get("device_type") or "unknown")
            device["tags"] = payload.get("tags", device.get("tags", []))
            device["last_seen"] = time.time()
            # Per-plugin attribute tracking: replace attributes from the publishing plugin,
            # keep attributes from other plugins. This ensures removed sensors disappear.
            incoming_attrs = payload.get("attributes", {})
            if plugin_name:
                # Track which plugin owns which attributes
                plugin_attrs = device.get("plugin_attrs", {})
                # Remove old attributes that this plugin previously owned
                old_keys = plugin_attrs.get(plugin_name, [])
                existing_attrs = device.get("attributes", {})
                for key in old_keys:
                    if key not in incoming_attrs:
                        existing_attrs.pop(key, None)
                # Add/update incoming attributes
                existing_attrs.update(incoming_attrs)
                device["attributes"] = existing_attrs
                # Update ownership tracking
                plugin_attrs[plugin_name] = list(incoming_attrs.keys())
                device["plugin_attrs"] = plugin_attrs
            else:
                # No plugin name (legacy) — merge as before
                existing_attrs = device.get("attributes", {})
                existing_attrs.update(incoming_attrs)
                device["attributes"] = existing_attrs
            if payload.get("network"):
                device["network"] = payload["network"]
            # allowed_commands is forbidden from MQTT ingest (see _MQTT_FORBIDDEN_KEYS).
            # Server-authored only via REST.
            if "active_plugins" in payload:
                device["active_plugins"] = payload["active_plugins"]
            if "collection_interval" in payload:
                device["collection_interval"] = payload["collection_interval"]
            if "client_version" in payload:
                device["client_version"] = payload["client_version"]

            # Derive status — receiving plugin data proves the device is alive,
            # so allow recovery from offline (e.g. after a stale LWT race).
            new_status = self._derive_status(device, receiving_data=True)
            if new_status != device.get("status"):
                now = time.time()
                last_change = device.get("_status_changed_at", 0)
                if now - last_change >= 10:
                    device["status"] = new_status
                    device["_status_changed_at"] = now
                    logger.info(f"Device {device_id} status changed to {new_status}")
            logger.debug(f"Device {device_id} attributes updated (plugin={plugin_name})")
            self._save_devices()

    def set_device_status(self, device_id: str, status: str) -> None:
        with self._lock:
            if device_id not in self._devices:
                self._devices[device_id] = self._default_device(device_id)
            old_status = self._devices[device_id].get("status")
            self._devices[device_id]["status"] = status
            self._devices[device_id]["last_seen"] = time.time()
            if old_status != status:
                logger.info(f"Device {device_id} status: {old_status} -> {status}")
            self._save_devices()

    @staticmethod
    def _check_threshold(value, threshold) -> bool:
        """Check if a value exceeds a threshold. Supports operator format."""
        if isinstance(threshold, dict):
            op = threshold.get("op", ">")
            thresh_val = threshold.get("value")
        elif isinstance(threshold, (int, float)):
            op = ">"
            thresh_val = threshold
        else:
            return False
        if thresh_val is None:
            return False
        if op == ">": return value > thresh_val
        if op == "<": return value < thresh_val
        if op == ">=": return value >= thresh_val
        if op == "<=": return value <= thresh_val
        if op == "==": return value == thresh_val
        if op == "!=": return value != thresh_val
        return value > thresh_val

    def set_settings_resolver(self, resolver) -> None:
        """Set a callable (device) -> effective_settings used for threshold resolution."""
        self._settings_resolver = resolver

    def _derive_status(self, device: dict, receiving_data: bool = False) -> str:
        if device.get("status") == "offline" and not receiving_data:
            return "offline"
        attrs = device.get("attributes", {})
        effective = None
        if self._settings_resolver is not None:
            try:
                effective = self._settings_resolver(device)
            except Exception:
                effective = None

        # Check crit thresholds first (highest severity)
        crit_thresholds = effective.get("crit_thresholds", {}) if effective else {}
        for attr_name, threshold in crit_thresholds.items():
            if threshold is None:
                continue
            value = self._get_attr_value(attrs, attr_name)
            if value is not None and self._check_threshold(value, threshold):
                return "critical"

        # Then warning thresholds
        thresholds = effective.get("thresholds", {}) if effective else self._warning_thresholds
        for attr_name, threshold in thresholds.items():
            if threshold is None:
                continue
            value = self._get_attr_value(attrs, attr_name)
            if value is not None and self._check_threshold(value, threshold):
                return "warning"

        return "online"

    @staticmethod
    def _get_attr_value(attrs, attr_name):
        """Extract numeric value from an attribute."""
        attr = attrs.get(attr_name)
        if attr is None:
            return None
        if isinstance(attr, dict):
            value = attr.get("value")
        elif isinstance(attr, (int, float)):
            value = attr
        else:
            return None
        if isinstance(value, (int, float)):
            return value
        return None

    def get_device(self, device_id: str) -> dict | None:
        with self._lock:
            dev = self._devices.get(device_id)
            return copy.deepcopy(dev) if dev else None

    def get_all_devices(self) -> dict[str, dict]:
        with self._lock:
            return copy.deepcopy(self._devices)

    def get_groups(self) -> dict[str, dict]:
        with self._lock:
            return copy.deepcopy(self._groups)

    def create_group(self, group_id: str, name: str, device_ids: list[str] | None = None) -> dict:
        with self._lock:
            members = device_ids or []
            self._groups[group_id] = {
                "id": group_id,
                "name": name,
                "device_ids": members,
                "thresholds": {},
                "ha_exposed_attributes": [],
                "custom_sensors": {},
                "custom_commands": {},
                "interval": None,
            }
            # Set group_policy on initial members
            devices_changed = False
            for did in members:
                device = self._devices.get(did)
                if device is not None:
                    device["group_policy"] = group_id
                    devices_changed = True
            if devices_changed:
                self._save_devices()
            self._flush_groups_immediate()
            return self._groups[group_id]

    def add_server_tags(self, device_id: str, tags: list[str]) -> None:
        with self._lock:
            device = self._devices.get(device_id)
            if device:
                existing = set(device.get("server_tags", []))
                existing.update(tags)
                device["server_tags"] = sorted(existing)
                self._save_devices()

    def remove_server_tag(self, device_id: str, tag: str) -> None:
        with self._lock:
            device = self._devices.get(device_id)
            if device:
                tags = device.get("server_tags", [])
                device["server_tags"] = [t for t in tags if t != tag]
                self._save_devices()

    def set_server_tags(self, device_id: str, tags: list[str]) -> None:
        with self._lock:
            device = self._devices.get(device_id)
            if device:
                device["server_tags"] = sorted(set(tags))
                self._save_devices()

    def update_group(self, group_id: str, fields: dict) -> dict | None:
        with self._lock:
            group = self._groups.get(group_id)
            if not group:
                return None

            # Handle device_ids specially — need to update device.group_policy refs
            if "device_ids" in fields:
                old_ids = set(group.get("device_ids") or [])
                new_ids = set(fields["device_ids"])
                # Devices removed: clear group_policy
                for did in old_ids - new_ids:
                    device = self._devices.get(did)
                    if device is not None and device.get("group_policy") == group_id:
                        device["group_policy"] = None
                # Current members: set group_policy
                for did in new_ids:
                    device = self._devices.get(did)
                    if device is not None:
                        device["group_policy"] = group_id
                self._save_devices()

            # Merge all fields into group
            group.update(fields)
            self._flush_groups_immediate()
            return dict(group)

    def delete_group(self, group_id: str) -> bool:
        with self._lock:
            if group_id not in self._groups:
                return False
            # Clear group_policy from all member devices
            group = self._groups[group_id]
            for did in group.get("device_ids", []):
                device = self._devices.get(did)
                if device and device.get("group_policy") == group_id:
                    device["group_policy"] = None
            self._save_devices()
            del self._groups[group_id]
            self._flush_groups_immediate()
            return True

    def delete_attribute(self, device_id: str, attr_name: str) -> bool:
        with self._lock:
            device = self._devices.get(device_id)
            if not device:
                return False
            attrs = device.get("attributes", {})
            if attr_name in attrs:
                del attrs[attr_name]
                self._save_devices()
                return True
            return False

    def delete_device(self, device_id: str) -> bool:
        with self._lock:
            if device_id not in self._devices:
                return False
            # Remove from all groups
            for group in self._groups.values():
                if device_id in group.get("device_ids", []):
                    group["device_ids"].remove(device_id)
            self._save_groups()
            del self._devices[device_id]
            self._save_devices()
            return True

    def upsert_paired_device(
        self,
        *,
        device_id: str,
        hmac_secret_b64: str,
        device_name: str | None = None,
        device_type: str | None = None,
    ) -> None:
        """Register (or refresh) a device paired via the pairing flow.

        Sets the ``paired`` flag and the per-device HMAC secret. All future
        MQTT command / config pushes to this device are signed with this
        secret; the device verifies on receipt. Re-pairing overwrites the
        secret (which invalidates any in-flight messages).
        """
        with self._lock:
            existing = self._devices.get(device_id, {})
            existing.update(
                {
                    "device_id": device_id,
                    "paired": True,
                    "hmac_secret_b64": hmac_secret_b64,
                    "paired_at": time.time(),
                    "status": existing.get("status", "offline"),
                }
            )
            if device_name:
                existing["device_name"] = device_name
            if device_type:
                existing["device_type"] = device_type
            self._devices[device_id] = existing
            self._save_devices()

    def get_hmac_secret_b64(self, device_id: str) -> str | None:
        with self._lock:
            dev = self._devices.get(device_id)
            if not dev:
                return None
            return dev.get("hmac_secret_b64")

    def set_warning_thresholds(self, thresholds: dict[str, float]) -> None:
        self._warning_thresholds.update(thresholds)

    def add_command_response(self, device_id: str, response: dict) -> None:
        """Store a command response in the device's command_history (last 20 kept)."""
        with self._lock:
            device = self._devices.get(device_id)
            if device:
                if "command_history" not in device:
                    device["command_history"] = []
                device["command_history"].append({
                    **response,
                    "received_at": time.time(),
                })
                # Keep only the last 20 responses
                device["command_history"] = device["command_history"][-20:]
                self._save_devices()

    def check_stale_devices(self, timeout_seconds: int = 300) -> None:
        """Mark devices as offline if they haven't been seen within timeout."""
        with self._lock:
            now = time.time()
            logger.debug(f"Heartbeat check: {len(self._devices)} devices, timeout={timeout_seconds}s")
            changed = False
            for device_id, device in self._devices.items():
                if device.get("status") not in ("offline", None):
                    last_seen = device.get("last_seen", 0)
                    if now - last_seen > timeout_seconds:
                        device["status"] = "offline"
                        changed = True
                        logger.warning(
                            f"Device {device_id} marked offline (heartbeat timeout)"
                        )
            if changed:
                self._save_devices()

    def migrate_config_fields(self):
        """One-time migration: extract server_sensors, config_interval, and commands
        from remote_config into top-level fields. Idempotent — safe to re-run."""
        changed = False
        for device_id, device in self._devices.items():
            rc = device.get("remote_config") or {}
            if not rc:
                continue

            # Extract sensors if not already set
            if not device.get("server_sensors"):
                rc_sensors = (rc.get("plugins") or {}).get("custom_command", {}).get("commands", {})
                if rc_sensors:
                    device["server_sensors"] = dict(rc_sensors)
                    changed = True

            # Extract interval if not already set
            if device.get("config_interval") is None and "interval" in rc:
                device["config_interval"] = rc["interval"]
                changed = True

            # Extract commands not already in server_commands
            rc_commands = rc.get("commands") or {}
            if rc_commands:
                existing = device.get("server_commands") or {}
                merged = dict(existing)
                for name, shell in rc_commands.items():
                    if name not in merged:
                        merged[name] = shell
                        changed = True
                if merged != existing:
                    device["server_commands"] = merged

        if changed:
            self._save_devices()
            logger.info("Migrated config fields from remote_config to top-level fields")

    def set_device_settings(self, device_id: str, settings: dict) -> dict | None:
        """Update group_policy, ha_exposure_overrides, and/or threshold_overrides for a device."""
        with self._lock:
            device = self._devices.get(device_id)
            if not device:
                return None
            allowed_keys = {"group_policy", "ha_exposure_overrides", "threshold_overrides",
                            "crit_threshold_overrides", "server_commands", "remote_config",
                            "hidden_attributes", "hidden_commands", "card_attributes",
                            "server_sensors", "config_interval", "attribute_transforms",
                            "allowed_commands", "attributes"}
            changed_keys = [key for key in allowed_keys if key in settings]
            for key in changed_keys:
                device[key] = settings[key]
            if changed_keys:
                logger.debug(f"Device {device_id} settings updated: {changed_keys}")
            self._save_devices()
            return device
