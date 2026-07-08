"""Config loader tests for the secure-build client."""
from __future__ import annotations

from pathlib import Path

import pytest
import yaml

from mqtt_monitor.config import Config, ConfigError, ConfigLoader


def _write_config(tmp_path: Path, **overrides) -> Path:
    base = {
        "broker": {
            "host": "10.0.0.8",
            "port": 8883,
            "ca_cert": str(tmp_path / "ca.crt"),
            "client_cert": str(tmp_path / "client.crt"),
            "client_key": str(tmp_path / "client.key"),
        },
        "device": {"id": "laptop-alice", "name": "Alice", "type": "laptop"},
        "hmac_secret_b64": "YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXowMTIzNDU=",
        "plugins": {"system_resources": {"enabled": True}},
    }
    for k, v in overrides.items():
        if v is None:
            base.pop(k, None)
        else:
            base[k] = v
    path = tmp_path / "config.yaml"
    path.write_text(yaml.safe_dump(base))
    return path


def test_load_happy_path(tmp_path: Path) -> None:
    cfg = ConfigLoader.load(_write_config(tmp_path))
    assert isinstance(cfg, Config)
    assert cfg.broker.host == "10.0.0.8"
    assert cfg.broker.port == 8883
    assert cfg.device.id == "laptop-alice"
    assert cfg.hmac_secret_b64.startswith("YWJj")
    assert cfg.plugins == {"system_resources": {"enabled": True}}


def test_missing_broker_raises(tmp_path: Path) -> None:
    path = _write_config(tmp_path, broker=None)
    with pytest.raises(ConfigError, match="broker"):
        ConfigLoader.load(path)


def test_missing_hmac_raises(tmp_path: Path) -> None:
    path = _write_config(tmp_path, hmac_secret_b64=None)
    with pytest.raises(ConfigError, match="hmac_secret_b64"):
        ConfigLoader.load(path)


def test_missing_device_id_raises(tmp_path: Path) -> None:
    path = _write_config(tmp_path, device={"name": "no-id"})
    with pytest.raises(ConfigError, match="id"):
        ConfigLoader.load(path)


def test_cert_paths_are_path_objects(tmp_path: Path) -> None:
    cfg = ConfigLoader.load(_write_config(tmp_path))
    assert isinstance(cfg.broker.ca_cert, Path)
    assert isinstance(cfg.broker.client_cert, Path)
    assert isinstance(cfg.broker.client_key, Path)


def test_load_with_remote_merges_plugins(tmp_path: Path) -> None:
    base_path = _write_config(tmp_path)
    remote_path = tmp_path / "config.remote.yaml"
    remote_path.write_text(yaml.safe_dump({"plugins": {"system_resources": {"interval": 30}}}))
    cfg = ConfigLoader.load_with_remote(base_path, remote_path)
    assert cfg.plugins["system_resources"] == {"enabled": True, "interval": 30}


def test_load_with_remote_cannot_override_broker(tmp_path: Path) -> None:
    """Remote config is untrusted-input-ish; it must not mutate broker/device/HMAC."""
    base_path = _write_config(tmp_path)
    remote_path = tmp_path / "config.remote.yaml"
    remote_path.write_text(
        yaml.safe_dump(
            {
                "broker": {"host": "evil.example.com"},
                "device": {"id": "pwned"},
                "hmac_secret_b64": "BAD==",
            }
        )
    )
    cfg = ConfigLoader.load_with_remote(base_path, remote_path)
    assert cfg.broker.host == "10.0.0.8"
    assert cfg.device.id == "laptop-alice"
    assert cfg.hmac_secret_b64.startswith("YWJj")


def test_load_nonexistent_file_raises(tmp_path: Path) -> None:
    with pytest.raises(ConfigError, match="not found"):
        ConfigLoader.load(tmp_path / "missing.yaml")
