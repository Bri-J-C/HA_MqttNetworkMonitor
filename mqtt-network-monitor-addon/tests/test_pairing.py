"""Tests for the pairing store (one-shot tokens + enrollment keys)."""
from __future__ import annotations

import time
from pathlib import Path

import pytest

from server.pairing import (
    PairingError,
    PairingStore,
    TokenConsumed,
    TokenExpired,
    TokenNotFound,
)


@pytest.fixture
def store(tmp_path: Path) -> PairingStore:
    return PairingStore(tmp_path)


def test_mint_token_returns_human_readable_code(store: PairingStore) -> None:
    token = store.mint_one_shot(ttl_seconds=60)
    # Format: MQTT-XXXX-XXXX (4+4 uppercase alphanum)
    assert token.startswith("MQTT-")
    assert len(token) == 14
    parts = token.split("-")
    assert len(parts) == 3
    assert all(len(p) == 4 for p in parts[1:])


def test_consume_valid_one_shot_succeeds_once(store: PairingStore) -> None:
    token = store.mint_one_shot(ttl_seconds=60)
    record = store.consume_one_shot(token)
    assert record.kind == "one_shot"
    with pytest.raises(TokenConsumed):
        store.consume_one_shot(token)


def test_consume_unknown_token_raises(store: PairingStore) -> None:
    with pytest.raises(TokenNotFound):
        store.consume_one_shot("MQTT-XXXX-XXXX")


def test_consume_expired_token_raises(store: PairingStore) -> None:
    token = store.mint_one_shot(ttl_seconds=1)
    time.sleep(1.2)
    with pytest.raises(TokenExpired):
        store.consume_one_shot(token)


def test_enrollment_key_can_be_used_many_times(store: PairingStore) -> None:
    key = store.mint_enrollment_key(window_minutes=10, max_uses=5)
    assert key.startswith("FLEET-")
    for _ in range(5):
        record = store.consume_enrollment_key(key)
        assert record.kind == "enrollment"
    with pytest.raises(PairingError, match="max uses"):
        store.consume_enrollment_key(key)


def test_enrollment_key_respects_window(store: PairingStore) -> None:
    # Create a key with a zero-minute window → immediately expired
    store._now = lambda: 1_000_000  # deterministic clock
    key = store.mint_enrollment_key(window_minutes=10, max_uses=10)
    # Advance past the window
    store._now = lambda: 1_000_000 + 10 * 60 + 1
    with pytest.raises(TokenExpired):
        store.consume_enrollment_key(key)


def test_revoke_enrollment_key(store: PairingStore) -> None:
    key = store.mint_enrollment_key(window_minutes=60, max_uses=10)
    store.revoke(key)
    with pytest.raises(TokenNotFound):
        store.consume_enrollment_key(key)


def test_list_active_credentials(store: PairingStore) -> None:
    a = store.mint_one_shot(ttl_seconds=60)
    b = store.mint_enrollment_key(window_minutes=60, max_uses=3)
    active = {c["id"] for c in store.list_active()}
    assert a in active
    assert b in active


def test_persistence_across_instances(tmp_path: Path) -> None:
    store1 = PairingStore(tmp_path)
    token = store1.mint_one_shot(ttl_seconds=120)
    del store1
    store2 = PairingStore(tmp_path)
    record = store2.consume_one_shot(token)
    assert record.kind == "one_shot"


def test_enrollment_key_metadata_persists_across_uses(store: PairingStore) -> None:
    key = store.mint_enrollment_key(window_minutes=60, max_uses=3)
    r1 = store.consume_enrollment_key(key)
    assert r1.remaining_uses == 2
    r2 = store.consume_enrollment_key(key)
    assert r2.remaining_uses == 1
