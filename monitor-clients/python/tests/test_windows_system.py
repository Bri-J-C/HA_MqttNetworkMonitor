"""windows_system plugin tests (run cross-platform via mocks)."""
from __future__ import annotations

import mqtt_monitor.plugins.windows_system as ws


class _FakeSvc:
    def __init__(self, status):
        self._status = status

    def status(self):
        return self._status


def test_services_running_uses_psutil_not_subprocess(monkeypatch):
    """Running-service count must come from psutil.win_service_iter (in-process),
    not a per-cycle PowerShell Get-Service spawn."""
    monkeypatch.setattr(
        ws.psutil, "win_service_iter",
        lambda: [_FakeSvc("running"), _FakeSvc("running"), _FakeSvc("stopped")],
        raising=False,
    )

    def _boom(*a, **k):
        raise AssertionError("spawned a subprocess instead of using psutil")

    monkeypatch.setattr(ws, "run_command", _boom)

    assert ws._windows_services_running() == {"value": 2, "unit": "services"}


def test_check_service_uses_psutil_not_subprocess(monkeypatch):
    monkeypatch.setattr(
        ws.psutil, "win_service_get",
        lambda name: _FakeSvc("RUNNING"), raising=False,
    )

    def _boom(*a, **k):
        raise AssertionError("spawned a subprocess instead of using psutil")

    monkeypatch.setattr(ws, "run_command", _boom)

    assert ws.WindowsSystemPlugin._check_service("Spooler")["value"] == "running"


def test_firewall_status_is_throttled_not_per_cycle(monkeypatch):
    """firewall_status shells out (no psutil equivalent) but rarely changes, so it
    must be throttled rather than spawned every collection cycle."""
    calls = []
    monkeypatch.setitem(
        ws.COLLECTORS, "firewall_status",
        lambda: calls.append(1) or {"value": "on", "unit": ""},
    )

    p = ws.WindowsSystemPlugin({"attributes": ["firewall_status"]})
    for _ in range(4):
        p.collect()

    assert len(calls) == 1, f"firewall queried {len(calls)}x — not throttled"
