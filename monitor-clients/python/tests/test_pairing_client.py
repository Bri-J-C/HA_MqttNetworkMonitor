"""Tests for the client-side pairing flow."""
from __future__ import annotations

import base64
import json
from pathlib import Path
from unittest.mock import MagicMock

import pytest
import yaml
from cryptography import x509

from mqtt_monitor import pairing as client_pairing


# The server-side modules live in a sibling directory (mqtt-network-monitor-addon/).
# Import them directly via path manipulation so these tests can do a full
# round-trip against the real server-side CA module.
import sys
from pathlib import Path as _P
_ADDON = _P(__file__).resolve().parents[3] / "mqtt-network-monitor-addon"
sys.path.insert(0, str(_ADDON))

from server import ca as server_ca  # noqa: E402


@pytest.fixture
def server_data_dir(tmp_path: Path) -> Path:
    server = tmp_path / "server_data"
    server.mkdir()
    server_ca.init_ca(server)
    return server


def _fake_sign(server_data_dir: Path, device_id: str):
    """A fake post_json that drives the request through the real server CA."""
    def handler(url, body, timeout=15.0):
        assert url.endswith("/api/pair/complete")
        assert body["device_id"] == device_id
        cert_pem = server_ca.sign_csr(
            body["csr_pem"].encode(), server_data_dir, device_id=device_id
        )
        return {
            "certificate_pem": cert_pem.decode(),
            "ca_certificate_pem": server_ca.get_ca_cert_pem(server_data_dir).decode(),
            "hmac_secret_b64": base64.b64encode(b"\x01" * 32).decode(),
            "broker_host": "10.0.0.8",
            "broker_port": 8883,
            "device_id": device_id,
        }
    return handler


def test_pair_with_addon_writes_all_files(tmp_path: Path, server_data_dir: Path) -> None:
    client_dir = tmp_path / "client"
    result = client_pairing.pair_with_addon(
        ha_host="10.0.0.8",
        ha_port=8100,
        token="MQTT-ABCD-EFGH",
        device_id="laptop-alice",
        device_name="Alice's Laptop",
        device_type="laptop",
        config_dir=client_dir,
        post_json=_fake_sign(server_data_dir, "laptop-alice"),
    )
    assert result.config_path.exists()
    assert result.client_key_path.exists()
    assert result.client_cert_path.exists()
    assert result.ca_cert_path.exists()

    # Client cert must be signed by the add-on's CA
    client_cert = x509.load_pem_x509_certificate(result.client_cert_path.read_bytes())
    ca_cert = x509.load_pem_x509_certificate(result.ca_cert_path.read_bytes())
    assert client_cert.issuer == ca_cert.subject
    # CN matches device_id
    assert client_cert.subject.get_attributes_for_oid(x509.NameOID.COMMON_NAME)[0].value == "laptop-alice"


def test_written_config_is_loadable_by_config_loader(tmp_path: Path, server_data_dir: Path) -> None:
    from mqtt_monitor.config import ConfigLoader

    client_dir = tmp_path / "client"
    result = client_pairing.pair_with_addon(
        ha_host="10.0.0.8",
        ha_port=8100,
        token="MQTT-ABCD-EFGH",
        device_id="laptop-alice",
        device_name=None,
        device_type=None,
        config_dir=client_dir,
        post_json=_fake_sign(server_data_dir, "laptop-alice"),
    )
    cfg = ConfigLoader.load(result.config_path)
    assert cfg.device.id == "laptop-alice"
    assert cfg.broker.host == "10.0.0.8"
    assert cfg.broker.port == 8883
    assert cfg.hmac_secret_b64


def test_pair_with_addon_raises_on_server_error(tmp_path: Path) -> None:
    def failing_post(url, body, timeout=15.0):
        raise client_pairing.PairingError("HTTP 401: unknown credential")
    with pytest.raises(client_pairing.PairingError, match="401"):
        client_pairing.pair_with_addon(
            ha_host="10.0.0.8",
            ha_port=8100,
            token="bad-token",
            device_id="x",
            device_name=None,
            device_type=None,
            config_dir=tmp_path,
            post_json=failing_post,
        )


def test_key_file_is_chmod_600(tmp_path: Path, server_data_dir: Path) -> None:
    import stat as _stat
    client_dir = tmp_path / "client"
    result = client_pairing.pair_with_addon(
        ha_host="10.0.0.8",
        ha_port=8100,
        token="MQTT-ABCD-EFGH",
        device_id="linux-box",
        device_name=None,
        device_type=None,
        config_dir=client_dir,
        post_json=_fake_sign(server_data_dir, "linux-box"),
    )
    mode = result.client_key_path.stat().st_mode & 0o777
    assert mode == 0o600
