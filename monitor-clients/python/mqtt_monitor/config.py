"""Configuration loader for the MQTT Network Monitor client (secure build).

The secure build dispenses with MQTT username/password. Authentication is
mutual-TLS using certificates issued by the add-on's CA during pairing.
Required top-level fields in ``config.yaml``:

    broker:
      host: 10.0.0.8
      port: 8883
      ca_cert:     /etc/mqtt-monitor/ca.crt
      client_cert: /etc/mqtt-monitor/client.crt
      client_key:  /etc/mqtt-monitor/client.key

    device:
      id: laptop-alice
      name: Alice's Laptop
      type: laptop
      tags: []

    hmac_secret_b64: "<base64 of 32 random bytes>"

    plugins:
      system_resources:
        enabled: true

The ``pair`` subcommand writes all of these fields from the pairing response.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml

MIN_INTERVAL = 1  # seconds — floor only guards against 0/negative; 1s is honored


class ConfigError(Exception):
    """Raised when configuration is invalid or cannot be loaded."""


@dataclass
class BrokerConfig:
    host: str
    port: int
    ca_cert: Path
    client_cert: Path
    client_key: Path


@dataclass
class DeviceConfig:
    id: str
    name: str
    type: str
    tags: list[str] = field(default_factory=list)


@dataclass
class Config:
    broker: BrokerConfig
    device: DeviceConfig
    hmac_secret_b64: str
    plugins: dict[str, dict[str, Any]] = field(default_factory=dict)
    allowed_commands: list[str] = field(default_factory=list)


def _require(mapping: dict, key: str, path: Path) -> Any:
    if key not in mapping:
        raise ConfigError(f"Missing required field {key!r} in {path}")
    return mapping[key]


class ConfigLoader:
    @staticmethod
    def load(path: Path) -> Config:
        if not path.exists():
            raise ConfigError(f"Config file not found: {path}")
        try:
            raw = yaml.safe_load(path.read_text())
        except yaml.YAMLError as exc:
            raise ConfigError(f"Failed to parse {path}: {exc}") from exc
        if not isinstance(raw, dict):
            raise ConfigError(f"{path}: top-level must be a YAML mapping")

        broker_raw = _require(raw, "broker", path)
        broker = BrokerConfig(
            host=_require(broker_raw, "host", path),
            port=int(broker_raw.get("port", 8883)),
            ca_cert=Path(_require(broker_raw, "ca_cert", path)),
            client_cert=Path(_require(broker_raw, "client_cert", path)),
            client_key=Path(_require(broker_raw, "client_key", path)),
        )

        device_raw = _require(raw, "device", path)
        device = DeviceConfig(
            id=_require(device_raw, "id", path),
            name=device_raw.get("name", device_raw["id"]),
            type=device_raw.get("type", "unknown"),
            tags=device_raw.get("tags", []),
        )

        hmac_secret = _require(raw, "hmac_secret_b64", path)
        if not isinstance(hmac_secret, str) or not hmac_secret:
            raise ConfigError(f"{path}: hmac_secret_b64 must be a non-empty string")

        return Config(
            broker=broker,
            device=device,
            hmac_secret_b64=hmac_secret,
            plugins=raw.get("plugins", {}),
            allowed_commands=raw.get("allowed_commands", []),
        )

    @staticmethod
    def load_with_remote(path: Path, remote_path: Path) -> Config:
        """Load config.yaml then layer config.remote.yaml on top.

        Remote config may only affect ``plugins`` and ``allowed_commands`` —
        the broker/device/HMAC are pinned at pairing time and must not be
        mutable from the server.
        """
        config = ConfigLoader.load(path)
        if not remote_path.exists():
            return config
        try:
            remote = yaml.safe_load(remote_path.read_text()) or {}
        except yaml.YAMLError:
            return config
        plugins = dict(config.plugins)
        for k, v in (remote.get("plugins") or {}).items():
            if k in plugins and isinstance(plugins[k], dict) and isinstance(v, dict):
                plugins[k] = {**plugins[k], **v}
            else:
                plugins[k] = v
        # A pushed config carries the collection interval as a single top-level
        # ``interval`` (see server config_assembler / client _apply_config_update),
        # NOT as per-plugin entries. Distribute it onto every plugin so a restarted
        # client resumes the configured interval instead of reverting to defaults.
        if "interval" in remote:
            try:
                interval = max(int(remote["interval"]), MIN_INTERVAL)
            except (ValueError, TypeError):
                interval = None
            if interval is not None:
                for name, pcfg in plugins.items():
                    if isinstance(pcfg, dict):
                        plugins[name] = {**pcfg, "interval": interval}
        return Config(
            broker=config.broker,
            device=config.device,
            hmac_secret_b64=config.hmac_secret_b64,
            plugins=plugins,
            allowed_commands=config.allowed_commands,
        )
