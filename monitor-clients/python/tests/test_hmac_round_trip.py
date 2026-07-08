"""End-to-end HMAC round trip: server signs, client verifies."""
from __future__ import annotations

import base64
import json
import sys
from pathlib import Path
from unittest.mock import MagicMock

import pytest

# Reach into the server module for the sign+publish logic.
_ADDON = Path(__file__).resolve().parents[3] / "mqtt-network-monitor-addon"
sys.path.insert(0, str(_ADDON))

from server.device_registry import DeviceRegistry  # noqa: E402
from server.mqtt_handler import MQTTHandler         # noqa: E402
from server.storage.store import Storage            # noqa: E402

from mqtt_monitor.config_handler import ConfigHandler


class _Fake:
    def __init__(self):
        self.published = []
    def publish(self, topic, payload, *a, **kw):
        self.published.append((topic, payload))
    def tls_set(self, *a, **kw): pass
    def tls_insecure_set(self, *a, **kw): pass


@pytest.fixture
def paired(tmp_path: Path):
    storage = Storage(tmp_path / "server_data")
    reg = DeviceRegistry(storage)
    secret_raw = b"K" * 32
    secret_b64 = base64.b64encode(secret_raw).decode()
    reg.upsert_paired_device(device_id="laptop-alice", hmac_secret_b64=secret_b64)

    handler = MQTTHandler(reg, "127.0.0.1", 8883)
    handler._client = _Fake()
    return handler, secret_b64


def test_client_accepts_server_signed_command(tmp_path: Path, paired) -> None:
    handler, secret_b64 = paired
    handler.push_config("laptop-alice", {"interval": 30})

    topic, payload = handler._client.published[0]
    message = json.loads(payload)

    # Client-side handler with the same per-device secret.
    client_dir = tmp_path / "client"
    client_dir.mkdir()
    cfg = ConfigHandler(client_dir, shared_secret=secret_b64)

    assert cfg.verify_hmac(message, topic=topic) is True


def test_client_rejects_replay_of_same_message(tmp_path: Path, paired) -> None:
    handler, secret_b64 = paired
    handler.push_config("laptop-alice", {"interval": 30})
    topic, payload = handler._client.published[0]

    client_dir = tmp_path / "client"; client_dir.mkdir()
    cfg = ConfigHandler(client_dir, shared_secret=secret_b64)

    msg1 = json.loads(payload)
    msg2 = json.loads(payload)  # fresh copy — same nonce
    assert cfg.verify_hmac(msg1, topic=topic) is True
    assert cfg.verify_hmac(msg2, topic=topic) is False  # replay rejected


def test_client_rejects_cross_topic_replay(tmp_path: Path, paired) -> None:
    handler, secret_b64 = paired
    handler.push_config("laptop-alice", {"interval": 30})
    topic, payload = handler._client.published[0]

    client_dir = tmp_path / "client"; client_dir.mkdir()
    cfg = ConfigHandler(client_dir, shared_secret=secret_b64)
    msg = json.loads(payload)
    # Replay against a DIFFERENT topic — the sig covers the topic, so it fails.
    assert cfg.verify_hmac(msg, topic="network_monitor/other-device/config") is False


def test_client_rejects_tampered_payload(tmp_path: Path, paired) -> None:
    handler, secret_b64 = paired
    handler.push_config("laptop-alice", {"interval": 30})
    topic, payload = handler._client.published[0]

    client_dir = tmp_path / "client"; client_dir.mkdir()
    cfg = ConfigHandler(client_dir, shared_secret=secret_b64)
    msg = json.loads(payload)
    msg["interval"] = 99999  # tamper
    assert cfg.verify_hmac(msg, topic=topic) is False


def test_client_rejects_wrong_secret(tmp_path: Path, paired) -> None:
    handler, _secret_b64 = paired
    handler.push_config("laptop-alice", {"interval": 30})
    topic, payload = handler._client.published[0]

    wrong_secret = base64.b64encode(b"W" * 32).decode()
    client_dir = tmp_path / "client"; client_dir.mkdir()
    cfg = ConfigHandler(client_dir, shared_secret=wrong_secret)
    assert cfg.verify_hmac(json.loads(payload), topic=topic) is False


def test_client_rejects_unsigned_message(tmp_path: Path) -> None:
    client_dir = tmp_path / "client"; client_dir.mkdir()
    cfg = ConfigHandler(client_dir, shared_secret=base64.b64encode(b"K" * 32).decode())
    assert cfg.verify_hmac({"type": "config_update", "interval": 30}, topic="t") is False
