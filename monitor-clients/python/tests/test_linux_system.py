"""linux_system plugin efficiency tests."""
from __future__ import annotations

import mqtt_monitor.plugins.linux_system as ls


def _count_collector(monkeypatch, attr, value):
    calls = []
    monkeypatch.setitem(ls.COLLECTORS, attr, lambda: calls.append(1) or {"value": value, "unit": ""})
    return calls


def test_apt_pending_updates_is_throttled(monkeypatch):
    """`apt list --upgradable` is slow (seconds) and changes hourly at most — it
    must not run every collection cycle."""
    calls = _count_collector(monkeypatch, "pending_updates", 3)
    p = ls.LinuxSystemPlugin({"attributes": ["pending_updates"]})
    for _ in range(5):
        p.collect()
    assert len(calls) == 1, f"apt ran {len(calls)}x — not throttled"


def test_docker_count_is_throttled(monkeypatch):
    calls = _count_collector(monkeypatch, "docker_running", 2)
    p = ls.LinuxSystemPlugin({"attributes": ["docker_running"]})
    for _ in range(5):
        p.collect()
    assert len(calls) == 1


def test_kernel_version_is_cached(monkeypatch):
    """Kernel version can't change without a reboot (which restarts the client),
    so it's collected once and cached."""
    calls = _count_collector(monkeypatch, "kernel_version", "6.17.0")
    p = ls.LinuxSystemPlugin({"attributes": ["kernel_version"]})
    for _ in range(5):
        p.collect()
    assert len(calls) == 1


def test_load_average_not_throttled(monkeypatch):
    """Load average is an in-process /proc read — it must stay fresh every cycle."""
    calls = _count_collector(monkeypatch, "load_1m", 0.5)
    p = ls.LinuxSystemPlugin({"attributes": ["load_1m"]})
    for _ in range(5):
        p.collect()
    assert len(calls) == 5
