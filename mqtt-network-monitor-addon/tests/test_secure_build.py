"""Secure-build invariants: no telemetry from unpaired, no key smuggling, HMAC round-trip."""
from __future__ import annotations

import base64
import hashlib
import hmac as hmac_mod
import json
from pathlib import Path
from unittest.mock import MagicMock

import pytest

from server.device_registry import DeviceRegistry
from server.mqtt_handler import MQTTHandler
from server.storage.store import Storage


@pytest.fixture
def reg(tmp_path: Path) -> DeviceRegistry:
    return DeviceRegistry(Storage(tmp_path))


def test_update_device_drops_unpaired(reg: DeviceRegistry) -> None:
    reg.update_device("unknown-device", {"attributes": {"cpu": {"value": 99}}})
    assert reg.get_device("unknown-device") is None


def test_update_device_strips_forbidden_keys_from_mqtt(reg: DeviceRegistry) -> None:
    secret_b64 = base64.b64encode(b"x" * 32).decode()
    reg.upsert_paired_device(device_id="paired", hmac_secret_b64=secret_b64)

    reg.update_device(
        "paired",
        {
            "device_name": "Paired",
            "allowed_commands": ["rm -rf /"],  # forbidden
            "commands": {"evil": "sh"},        # forbidden
            "custom_commands": {"x": "..."},   # forbidden
            "hmac_secret_b64": "attacker-rotates-secret",  # forbidden
            "paired": False,                   # forbidden (cannot unpair via MQTT)
            "attributes": {"cpu": {"value": 50}},
        },
    )
    device = reg.get_device("paired")
    # Attributes did get through
    assert device["attributes"]["cpu"]["value"] == 50
    # Forbidden keys were dropped — HMAC secret is unchanged, device still paired
    assert device["hmac_secret_b64"] == secret_b64
    assert device["paired"] is True
    # allowed_commands is not server-authored here, stays absent/empty
    assert "commands" not in device
    assert "custom_commands" not in device


class _FakeClient:
    def __init__(self) -> None:
        self.published: list[tuple[str, str]] = []

    def publish(self, topic, payload, *args, **kw):
        self.published.append((topic, payload))

    def tls_set(self, *a, **kw): pass
    def tls_insecure_set(self, *a, **kw): pass


def test_send_command_signs_with_per_device_secret_and_binds_topic(reg: DeviceRegistry, tmp_path: Path) -> None:
    secret_raw = b"s" * 32
    reg.upsert_paired_device(device_id="laptop", hmac_secret_b64=base64.b64encode(secret_raw).decode())

    handler = MQTTHandler(reg, "127.0.0.1", 8883)
    # Replace the paho client with a stub so we can inspect the publish.
    handler._client = _FakeClient()
    handler.send_command("laptop", "reboot", params={}, request_id="r1")

    assert handler._client.published, "command was not published"
    topic, payload = handler._client.published[0]
    assert topic == "network_monitor/laptop/command"

    msg = json.loads(payload)
    assert msg["command"] == "reboot"
    assert "nonce" in msg and isinstance(msg["nonce"], int)
    assert "_hmac" in msg

    # Verify signature independently — must match the canonicalised form with _topic.
    check = {k: v for k, v in msg.items() if k != "_hmac"}
    check["_topic"] = topic
    canonical = json.dumps(check, sort_keys=True, separators=(",", ":"))
    expected = hmac_mod.new(secret_raw, canonical.encode(), hashlib.sha256).hexdigest()
    assert hmac_mod.compare_digest(msg["_hmac"], expected)


def test_send_command_fails_closed_for_unpaired(reg: DeviceRegistry, tmp_path: Path) -> None:
    handler = MQTTHandler(reg, "127.0.0.1", 8883)
    handler._client = _FakeClient()
    with pytest.raises(RuntimeError, match="no HMAC secret"):
        handler.send_command("ghost", "reboot")


def test_push_config_signs_with_topic_binding(reg: DeviceRegistry) -> None:
    secret_raw = b"k" * 32
    reg.upsert_paired_device(device_id="x", hmac_secret_b64=base64.b64encode(secret_raw).decode())
    handler = MQTTHandler(reg, "127.0.0.1", 8883)
    handler._client = _FakeClient()
    handler.push_config("x", {"interval": 30})
    topic, payload = handler._client.published[0]
    assert topic == "network_monitor/x/config"
    msg = json.loads(payload)
    assert msg["type"] == "config_update"
    assert msg["interval"] == 30
    check = {k: v for k, v in msg.items() if k != "_hmac"}
    check["_topic"] = topic
    canonical = json.dumps(check, sort_keys=True, separators=(",", ":"))
    expected = hmac_mod.new(secret_raw, canonical.encode(), hashlib.sha256).hexdigest()
    assert hmac_mod.compare_digest(msg["_hmac"], expected)


def test_nonce_is_monotonic_across_calls(reg: DeviceRegistry) -> None:
    reg.upsert_paired_device(device_id="x", hmac_secret_b64=base64.b64encode(b"k" * 32).decode())
    handler = MQTTHandler(reg, "127.0.0.1", 8883)
    handler._client = _FakeClient()
    handler.send_command("x", "reboot")
    handler.send_command("x", "reboot")
    handler.send_command("x", "reboot")
    nonces = [json.loads(p)["nonce"] for _, p in handler._client.published]
    assert nonces == sorted(nonces) and len(set(nonces)) == 3
