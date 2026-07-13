"""network_info plugin tests."""
from __future__ import annotations

import socket
import types

import mqtt_monitor.plugins.network_info as ni


def _fake_env(monkeypatch):
    """Make collect() reach the SSID/gateway section deterministically."""
    monkeypatch.setattr(ni.NetworkInfoPlugin, "_detect_active_interfaces",
                        staticmethod(lambda addrs: ["eth0"]))
    fake_addr = types.SimpleNamespace(
        family=socket.AF_INET, address="10.0.0.5", netmask="255.255.255.0")
    monkeypatch.setattr(ni.psutil, "net_if_addrs", lambda: {"eth0": [fake_addr]})
    monkeypatch.setattr(ni.psutil, "net_io_counters", lambda pernic=True: {})


def test_ssid_and_gateway_are_throttled_not_per_cycle(monkeypatch):
    """SSID/gateway change only on reconnect; they must not spawn a subprocess
    every collect. Across several rapid collects the detectors run once."""
    _fake_env(monkeypatch)
    ssid_calls, gw_calls = [], []
    monkeypatch.setattr(ni.NetworkInfoPlugin, "_detect_ssid",
                        staticmethod(lambda: ssid_calls.append(1) or "wifi"))
    monkeypatch.setattr(ni.NetworkInfoPlugin, "_detect_gateway",
                        staticmethod(lambda: gw_calls.append(1) or "10.0.0.1"))

    p = ni.NetworkInfoPlugin({"interfaces": ["eth0"]})
    for _ in range(4):
        p.collect()

    assert len(ssid_calls) == 1, f"SSID detected {len(ssid_calls)}x — not throttled"
    assert len(gw_calls) == 1, f"gateway detected {len(gw_calls)}x — not throttled"
    # And the value still surfaces in the output.
    assert p.collect()["wifi_ssid"]["value"] == "wifi"
