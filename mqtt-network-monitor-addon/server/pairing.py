"""Pairing credentials: one-shot tokens and fleet enrollment keys.

A ``PairingStore`` holds issued credentials in a JSON file under ``/data/``
and provides atomic consume operations. Both kinds of credentials drive the
same downstream flow (CSR → signed cert + HMAC secret) but differ in how
many devices can be enrolled with them.

Credential format is a human-friendly code (``MQTT-XXXX-XXXX`` for one-shot,
``FLEET-XXXX-XXXX-XXXX`` for enrollment keys) so operators can read them
aloud or display on a QR code.
"""
from __future__ import annotations

import json
import secrets
import string
import threading
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Callable


class PairingError(Exception):
    """Base error for all pairing problems."""


class TokenNotFound(PairingError):
    """Supplied credential is not recognised."""


class TokenConsumed(PairingError):
    """One-shot token was already used."""


class TokenExpired(PairingError):
    """Credential is outside its validity window."""


@dataclass
class ConsumeResult:
    id: str
    kind: str  # "one_shot" | "enrollment"
    remaining_uses: int | None = None


_ALPHABET = string.ascii_uppercase + "23456789"  # no 0/1/I/O for readability


def _rand_group(n: int) -> str:
    return "".join(secrets.choice(_ALPHABET) for _ in range(n))


class PairingStore:
    """Persistent store of pairing credentials under ``<data_dir>/pairing.json``."""

    _now: Callable[[], float]

    def __init__(self, data_dir: Path) -> None:
        self._path = Path(data_dir) / "pairing.json"
        self._lock = threading.Lock()
        self._now = time.time
        self._load()

    # --- mint ---

    def mint_one_shot(self, ttl_seconds: int = 1800) -> str:
        code = f"MQTT-{_rand_group(4)}-{_rand_group(4)}"
        now = self._now()
        rec = {
            "id": code,
            "kind": "one_shot",
            "issued_at": now,
            "expires_at": now + ttl_seconds,
            "consumed": False,
        }
        with self._lock:
            self._state[code] = rec
            self._save()
        return code

    def mint_enrollment_key(self, *, window_minutes: int, max_uses: int) -> str:
        code = f"FLEET-{_rand_group(4)}-{_rand_group(4)}-{_rand_group(4)}"
        now = self._now()
        rec = {
            "id": code,
            "kind": "enrollment",
            "issued_at": now,
            "expires_at": now + window_minutes * 60,
            "max_uses": max_uses,
            "used": 0,
        }
        with self._lock:
            self._state[code] = rec
            self._save()
        return code

    # --- consume ---

    def consume_one_shot(self, code: str) -> ConsumeResult:
        with self._lock:
            rec = self._state.get(code)
            if rec is None or rec.get("kind") != "one_shot":
                raise TokenNotFound(code)
            if rec.get("consumed"):
                raise TokenConsumed(code)
            if self._now() > rec.get("expires_at", 0):
                raise TokenExpired(code)
            rec["consumed"] = True
            rec["consumed_at"] = self._now()
            self._save()
            return ConsumeResult(id=code, kind="one_shot")

    def consume_enrollment_key(self, code: str) -> ConsumeResult:
        with self._lock:
            rec = self._state.get(code)
            if rec is None or rec.get("kind") != "enrollment":
                raise TokenNotFound(code)
            if self._now() > rec.get("expires_at", 0):
                raise TokenExpired(code)
            used = rec.get("used", 0)
            max_uses = rec.get("max_uses", 0)
            if used >= max_uses:
                raise PairingError(f"{code}: max uses exceeded")
            rec["used"] = used + 1
            rec["last_used_at"] = self._now()
            self._save()
            return ConsumeResult(
                id=code,
                kind="enrollment",
                remaining_uses=max_uses - rec["used"],
            )

    def revoke(self, code: str) -> None:
        with self._lock:
            if code not in self._state:
                raise TokenNotFound(code)
            del self._state[code]
            self._save()

    def list_active(self) -> list[dict]:
        now = self._now()
        with self._lock:
            out = []
            for rec in self._state.values():
                if rec.get("expires_at", 0) < now:
                    continue
                if rec.get("kind") == "one_shot" and rec.get("consumed"):
                    continue
                if rec.get("kind") == "enrollment" and rec.get("used", 0) >= rec.get("max_uses", 0):
                    continue
                out.append(dict(rec))
            return out

    # --- persistence ---

    def _load(self) -> None:
        if self._path.exists():
            try:
                self._state = json.loads(self._path.read_text())
            except json.JSONDecodeError:
                self._state = {}
        else:
            self._state = {}

    def _save(self) -> None:
        tmp = self._path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self._state, indent=2))
        tmp.replace(self._path)
