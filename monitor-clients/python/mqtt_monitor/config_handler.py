"""Handles remote config updates received via MQTT.

Secure-build invariants:

* HMAC verification is mandatory. If the message does not carry a valid
  signature computed with the device's per-device ``hmac_secret_b64``, it
  is rejected outright. There is no "no secret" fallback.
* The list of keys that a remote push is allowed to touch is an *allowlist*
  (previously a denylist). Only ``interval``, ``plugins``, ``commands``
  are accepted; everything else is dropped with a warning.
* The signed payload must include a ``nonce`` (monotonic) — the handler
  rejects messages whose nonce is not strictly greater than the previous
  accepted nonce for the same topic. That kills cross-topic + cross-time
  replays.
"""
from __future__ import annotations

import base64
import hashlib
import hmac as hmac_mod
import json
import logging
from pathlib import Path
from typing import Any, Callable

import yaml

logger = logging.getLogger(__name__)

REMOTE_CONFIG_FILE = "config.remote.yaml"
NONCE_STATE_FILE = "nonce.state.json"

_ALLOWED_KEYS = {"interval", "plugins", "commands"}


class ConfigHandler:
    def __init__(
        self,
        config_dir: Path,
        on_config_applied: Callable | None = None,
        *,
        shared_secret: str,
    ) -> None:
        if not shared_secret:
            raise ValueError("shared_secret is required for ConfigHandler")
        self._config_dir = Path(config_dir)
        self._remote_config_path = self._config_dir / REMOTE_CONFIG_FILE
        self._nonce_state_path = self._config_dir / NONCE_STATE_FILE
        self._on_config_applied = on_config_applied
        self._shared_secret_bytes = self._decode_secret(shared_secret)
        self._remote_config: dict[str, Any] = {}
        self._last_nonce: dict[str, int] = {}
        self._load_remote()
        self._load_nonce_state()

    @staticmethod
    def _decode_secret(s: str) -> bytes:
        try:
            return base64.b64decode(s)
        except Exception as exc:
            raise ValueError(f"shared_secret must be base64: {exc}") from exc

    # --- HMAC ---

    def verify_hmac(self, data: dict, *, topic: str) -> bool:
        """Verify HMAC over payload including topic + nonce, fail-closed."""
        sig = data.get("_hmac")
        nonce = data.get("nonce")
        if not sig:
            logger.warning("Config message missing HMAC — rejected")
            return False
        if not isinstance(nonce, int):
            logger.warning("Config message missing integer nonce — rejected")
            return False
        # Canonicalise excluding the signature field.
        check = {k: v for k, v in data.items() if k != "_hmac"}
        check["_topic"] = topic  # binding the topic into the signed data kills cross-topic replay
        payload = json.dumps(check, sort_keys=True, separators=(",", ":"))
        expected = hmac_mod.new(self._shared_secret_bytes, payload.encode(), hashlib.sha256).hexdigest()
        if not hmac_mod.compare_digest(sig, expected):
            logger.warning("Invalid HMAC — rejected")
            return False
        # Replay protection: nonce must be strictly greater than previously accepted.
        last = self._last_nonce.get(topic, 0)
        if nonce <= last:
            logger.warning("Stale nonce (%d <= %d) on %s — rejected", nonce, last, topic)
            return False
        self._last_nonce[topic] = nonce
        self._save_nonce_state()
        data.pop("_hmac", None)
        return True

    # --- persistence ---

    def _load_remote(self) -> None:
        if self._remote_config_path.exists():
            try:
                self._remote_config = yaml.safe_load(self._remote_config_path.read_text()) or {}
            except Exception as exc:
                logger.error("Failed to load remote config: %s", exc)

    def _save_remote(self) -> None:
        try:
            tmp = self._remote_config_path.with_suffix(".tmp")
            tmp.write_text(yaml.dump(self._remote_config, default_flow_style=False))
            tmp.replace(self._remote_config_path)
        except Exception as exc:
            logger.error("Failed to save remote config: %s", exc)

    def _load_nonce_state(self) -> None:
        if self._nonce_state_path.exists():
            try:
                self._last_nonce = json.loads(self._nonce_state_path.read_text())
            except Exception:
                self._last_nonce = {}

    def _save_nonce_state(self) -> None:
        try:
            tmp = self._nonce_state_path.with_suffix(".tmp")
            tmp.write_text(json.dumps(self._last_nonce))
            tmp.replace(self._nonce_state_path)
        except Exception as exc:
            logger.error("Failed to save nonce state: %s", exc)

    # --- handling ---

    def handle_config_message(self, payload: str, *, topic: str) -> dict:
        try:
            data = json.loads(payload)
        except json.JSONDecodeError:
            return {"status": "rejected", "reason": "Invalid JSON"}
        if data.get("type") != "config_update":
            return {"status": "rejected", "reason": "Unknown config type"}
        if not self.verify_hmac(data, topic=topic):
            return {"status": "rejected", "reason": "Authentication failed"}
        try:
            self._apply(data)
            self._save_remote()
            return {"status": "applied", "active_config": dict(self._remote_config)}
        except Exception as exc:
            logger.error("Config apply failed: %s", exc)
            return {"status": "rejected", "reason": str(exc)}

    def _apply(self, data: dict) -> None:
        filtered = {}
        for k, v in data.items():
            if k in ("type", "nonce"):
                continue
            if k not in _ALLOWED_KEYS:
                logger.warning("Config push tried to set disallowed key '%s' — ignored", k)
                continue
            filtered[k] = v
        self._remote_config.update(filtered)
        if self._on_config_applied:
            self._on_config_applied(self._remote_config)

    def get_remote_config(self) -> dict:
        return dict(self._remote_config)

    @staticmethod
    def merge_configs(local: dict, remote: dict) -> dict:
        merged = dict(local)
        if "interval" in remote and "plugins" in merged:
            for pcfg in merged["plugins"].values():
                if isinstance(pcfg, dict):
                    pcfg["interval"] = remote["interval"]
        if "plugins" in remote:
            merged.setdefault("plugins", {})
            for name, cfg in remote["plugins"].items():
                if name in merged["plugins"] and isinstance(merged["plugins"][name], dict) and isinstance(cfg, dict):
                    merged["plugins"][name].update(cfg)
                else:
                    merged["plugins"][name] = cfg
        if "commands" in remote:
            existing = set(merged.get("allowed_commands", []))
            existing.update(remote["commands"].keys())
            merged["allowed_commands"] = sorted(existing)
            merged["commands"] = dict(remote["commands"])
        return merged
