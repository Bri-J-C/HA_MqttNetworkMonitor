from __future__ import annotations

import pytest
from pathlib import Path

from mqtt_monitor.config import BrokerConfig, Config, DeviceConfig


@pytest.fixture
def tmp_config_dir(tmp_path: Path) -> Path:
    return tmp_path


@pytest.fixture
def default_broker_config(tmp_path: Path) -> BrokerConfig:
    return BrokerConfig(
        host="127.0.0.1",
        port=8883,
        ca_cert=tmp_path / "ca.crt",
        client_cert=tmp_path / "client.crt",
        client_key=tmp_path / "client.key",
    )


@pytest.fixture
def default_device_config() -> DeviceConfig:
    return DeviceConfig(id="test-device", name="Test Device", type="unknown")


@pytest.fixture
def default_config(default_broker_config, default_device_config) -> Config:
    return Config(
        broker=default_broker_config,
        device=default_device_config,
        hmac_secret_b64="YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXowMTIzNDU=",
        plugins={},
        allowed_commands=[],
    )
