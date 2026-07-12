"""Tests for the secure-build installer's CLI + core install pipeline."""
from __future__ import annotations

import sys
from pathlib import Path
from unittest.mock import MagicMock, patch

import pytest

from mqtt_monitor import installer_gui as installer


def test_parse_args_silent_token() -> None:
    args = installer._parse_args(["--ha-host", "10.0.0.8", "--token", "MQTT-ABCD-EFGH"])
    assert args.ha_host == "10.0.0.8"
    assert args.token == "MQTT-ABCD-EFGH"
    assert args.ha_port == 8100


def test_parse_args_silent_fleet_key() -> None:
    args = installer._parse_args(["--ha-host", "ha.local", "--fleet-key", "FLEET-A-B-C"])
    assert args.fleet_key == "FLEET-A-B-C"


def test_parse_args_uninstall() -> None:
    assert installer._parse_args(["--uninstall"]).uninstall is True


def test_sanitize_device_id_strips_illegal_chars() -> None:
    assert installer._sanitize_device_id("My Laptop!  ") == "my_laptop"
    assert installer._sanitize_device_id("Alice's Workstation") == "alices_workstation"
    assert installer._sanitize_device_id("") == "windows-host"


def test_run_install_requires_ha_host() -> None:
    with pytest.raises(installer.InstallError, match="HA host"):
        installer.run_install(ha_host="", token="MQTT-A-B")


def test_run_install_requires_credential() -> None:
    with pytest.raises(installer.InstallError, match="token"):
        installer.run_install(ha_host="10.0.0.8")


def test_run_install_happy_path_dev_mode(tmp_path: Path) -> None:
    """On non-Windows, run_install exits cleanly after pairing (no service)."""
    # Use the real pair_with_addon against a stubbed HTTP layer.
    import sys as _sys
    _ADDON = Path(__file__).resolve().parents[3] / "mqtt-network-monitor-addon"
    _sys.path.insert(0, str(_ADDON))
    from server import ca as server_ca

    server_data = tmp_path / "server"
    server_data.mkdir()
    server_ca.init_ca(server_data)

    import base64
    def fake_post(url, body, timeout=15.0):
        cert = server_ca.sign_csr(body["csr_pem"].encode(), server_data, device_id=body["device_id"])
        return {
            "certificate_pem": cert.decode(),
            "ca_certificate_pem": server_ca.get_ca_cert_pem(server_data).decode(),
            "hmac_secret_b64": base64.b64encode(b"\x00" * 32).decode(),
            "broker_host": "10.0.0.8",
            "broker_port": 9883,
            "device_id": body["device_id"],
        }

    install_dir = tmp_path / "installdir"
    import mqtt_monitor.pairing as _p
    with patch.object(_p, "_post_json", fake_post), \
         patch("mqtt_monitor.installer_gui._check_ha_reachable", return_value=None):
        installer.run_install(
            ha_host="10.0.0.8",
            token="MQTT-FAKE-FAKE",
            device_id="windows-host",
            install_dir=install_dir,
            register_service=False,
        )

    assert (install_dir / "config.yaml").exists()
    assert (install_dir / "client.crt").exists()
    assert (install_dir / "client.key").exists()
    assert (install_dir / "ca.crt").exists()


def test_run_install_surfaces_pairing_error(tmp_path: Path) -> None:
    from mqtt_monitor.pairing import PairingError
    def fail(*a, **kw):
        raise PairingError("HTTP 401: bad token")
    with patch("mqtt_monitor.pairing._post_json", fail), \
         patch("mqtt_monitor.installer_gui._check_ha_reachable", return_value=None):
        with pytest.raises(installer.InstallError, match="Pairing failed"):
            installer.run_install(
                ha_host="10.0.0.8",
                token="MQTT-BAD-BAD",
                install_dir=tmp_path / "d",
                register_service=False,
            )


def test_main_with_missing_args_and_no_gui_returns_nonzero() -> None:
    # --no-gui forces silent mode; missing --ha-host/--token must fail
    rc = installer.main(["--no-gui"])
    assert rc == 2
