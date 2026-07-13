"""system_resources plugin tests."""
from __future__ import annotations

import subprocess
import sys

from mqtt_monitor.plugins.system_resources import SystemResourcesPlugin


def test_cpu_usage_never_spawns_subprocess(monkeypatch):
    """CPU% must come from psutil (in-process, instant), never a per-cycle
    PowerShell/wmic subprocess. Spawning one adds ~1.5s per collect and, because
    collection is synchronous in the timer thread, floors the achievable
    collection interval well above 1s. Guard the Windows path explicitly.
    """
    monkeypatch.setattr(sys, "platform", "win32")

    calls = []

    def _spy(*args, **kwargs):
        calls.append(args)
        raise FileNotFoundError("no subprocess allowed in cpu sampling")

    monkeypatch.setattr(subprocess, "run", _spy)

    result = SystemResourcesPlugin._cpu_usage()

    assert calls == [], "cpu_usage spawned a subprocess instead of using psutil"
    assert result["unit"] == "%"
    assert isinstance(result["value"], (int, float))
