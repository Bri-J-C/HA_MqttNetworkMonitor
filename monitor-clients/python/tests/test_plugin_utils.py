"""Tests for shared plugin utilities."""
from __future__ import annotations

from mqtt_monitor.plugins.utils import RefreshThrottle


def test_throttle_recomputes_only_after_ttl():
    calls = []

    def fn():
        calls.append(1)
        return f"val{len(calls)}"

    thr = RefreshThrottle()
    # First call computes.
    assert thr.get("k", fn, ttl=60, now=1000.0) == "val1"
    # Within TTL -> cached, fn NOT called again.
    assert thr.get("k", fn, ttl=60, now=1030.0) == "val1"
    assert thr.get("k", fn, ttl=60, now=1059.9) == "val1"
    assert len(calls) == 1
    # After TTL -> recompute.
    assert thr.get("k", fn, ttl=60, now=1061.0) == "val2"
    assert len(calls) == 2


def test_throttle_keys_are_independent():
    calls = {"a": 0, "b": 0}
    thr = RefreshThrottle()
    thr.get("a", lambda: calls.__setitem__("a", calls["a"] + 1), ttl=60, now=1000.0)
    thr.get("b", lambda: calls.__setitem__("b", calls["b"] + 1), ttl=60, now=1000.0)
    assert calls == {"a": 1, "b": 1}


def test_throttle_caches_none():
    calls = []

    def fn():
        calls.append(1)
        return None

    thr = RefreshThrottle()
    assert thr.get("k", fn, ttl=60, now=1000.0) is None
    assert thr.get("k", fn, ttl=60, now=1030.0) is None
    assert len(calls) == 1  # None is a real cached value, not a cache miss
