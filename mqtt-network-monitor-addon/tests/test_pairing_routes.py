"""Integration tests for the pairing REST endpoints."""
from __future__ import annotations

import base64
from pathlib import Path
from unittest.mock import MagicMock

import pytest
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import NameOID
from fastapi.testclient import TestClient

from server.api import state
from server.api.routes import app, init_app
from server.broker_manager import BrokerManager
from server.device_registry import DeviceRegistry
from server.pairing import PairingStore
from server.storage.store import Storage


INGRESS_HEADERS = {"X-Ingress-Path": "/"}


@pytest.fixture
def wired_app(tmp_path: Path, monkeypatch):
    """FastAPI app wired to a fresh temp /data dir."""
    storage = Storage(tmp_path)
    registry = DeviceRegistry(storage)
    pairing = PairingStore(tmp_path)
    broker = BrokerManager(tmp_path)
    broker.attach_registry(registry)
    broker.bootstrap()

    # Replace the mosquitto reload with a no-op so tests don't try to signal a broker.
    monkeypatch.setattr(broker, "reload", lambda: None)

    init_app(
        reg=registry,
        topo=None,
        cmd_sender=MagicMock(),
        mqtt_hdlr=MagicMock(),
        tag_reg=None,
        settings_mgr=None,
        ha_mgr=None,
        pairing_store=pairing,
        broker_manager=broker,
        broker_public_host="10.0.0.8",
        broker_public_port=8883,
    )
    yield app
    # Reset state to avoid leakage between tests
    state.pairing_store = None
    state.broker_manager = None
    state.registry = None


def _make_csr(cn: str) -> str:
    key = ec.generate_private_key(ec.SECP256R1())
    csr = (
        x509.CertificateSigningRequestBuilder()
        .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, cn)]))
        .sign(key, hashes.SHA256())
    )
    return csr.public_bytes(serialization.Encoding.PEM).decode()


def test_mint_token_then_complete_pairing_round_trip(wired_app):
    client = TestClient(wired_app)

    # Admin mints a one-shot token
    resp = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS)
    assert resp.status_code == 200
    token = resp.json()["token"]
    assert token.startswith("MQTT-")

    # Client completes pairing using that token
    csr_pem = _make_csr("laptop-alice")
    resp = client.post(
        "/api/pair/complete",
        json={
            "credential": token,
            "device_id": "laptop-alice",
            "csr_pem": csr_pem,
            "device_name": "Alice's Laptop",
        },
    )
    assert resp.status_code == 200, resp.text
    body = resp.json()

    assert body["device_id"] == "laptop-alice"
    assert body["broker_host"] == "10.0.0.8"
    assert body["broker_port"] == 8883

    # Returned cert is signed by our CA
    cert = x509.load_pem_x509_certificate(body["certificate_pem"].encode())
    ca_cert = x509.load_pem_x509_certificate(body["ca_certificate_pem"].encode())
    assert cert.issuer == ca_cert.subject

    # HMAC secret is base64-decodable and 32 bytes
    secret = base64.b64decode(body["hmac_secret_b64"])
    assert len(secret) == 32


def test_pairing_endpoint_is_reachable_without_ingress_header(wired_app):
    client = TestClient(wired_app)
    # First mint a token (ingress-required)
    resp = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS)
    token = resp.json()["token"]

    # Now complete pairing WITHOUT the ingress header — should succeed
    resp = client.post(
        "/api/pair/complete",
        json={
            "credential": token,
            "device_id": "linux-box",
            "csr_pem": _make_csr("linux-box"),
        },
    )
    assert resp.status_code == 200


def test_admin_endpoints_require_ingress_header(wired_app):
    client = TestClient(wired_app)
    resp = client.post("/api/pair/token", json={"ttl_minutes": 30})
    assert resp.status_code == 403


def test_complete_pairing_rejects_bad_token(wired_app):
    client = TestClient(wired_app)
    resp = client.post(
        "/api/pair/complete",
        json={
            "credential": "MQTT-XXXX-XXXX",
            "device_id": "laptop-alice",
            "csr_pem": _make_csr("laptop-alice"),
        },
    )
    assert resp.status_code == 401


def test_complete_pairing_rejects_csr_cn_mismatch(wired_app):
    client = TestClient(wired_app)
    resp = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS)
    token = resp.json()["token"]
    # CSR CN says "alice" but device_id is "bob" — must reject
    resp = client.post(
        "/api/pair/complete",
        json={
            "credential": token,
            "device_id": "laptop-bob",
            "csr_pem": _make_csr("laptop-alice"),
        },
    )
    assert resp.status_code == 400


def test_complete_pairing_rejects_reuse_of_one_shot(wired_app):
    client = TestClient(wired_app)
    resp = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS)
    token = resp.json()["token"]
    payload = {
        "credential": token,
        "device_id": "laptop-alice",
        "csr_pem": _make_csr("laptop-alice"),
    }
    assert client.post("/api/pair/complete", json=payload).status_code == 200
    # Second use of the same token must fail
    payload["device_id"] = "laptop-bob"
    payload["csr_pem"] = _make_csr("laptop-bob")
    assert client.post("/api/pair/complete", json=payload).status_code == 401


def test_enrollment_key_allows_multiple_devices(wired_app):
    client = TestClient(wired_app)
    resp = client.post(
        "/api/pair/enrollment-key",
        json={"window_minutes": 30, "max_uses": 3},
        headers=INGRESS_HEADERS,
    )
    assert resp.status_code == 200
    key = resp.json()["key"]

    for i in range(3):
        resp = client.post(
            "/api/pair/complete",
            json={
                "credential": key,
                "device_id": f"fleet-host-{i}",
                "csr_pem": _make_csr(f"fleet-host-{i}"),
            },
        )
        assert resp.status_code == 200, resp.text

    # Fourth use exceeds max_uses
    resp = client.post(
        "/api/pair/complete",
        json={
            "credential": key,
            "device_id": "fleet-host-4",
            "csr_pem": _make_csr("fleet-host-4"),
        },
    )
    assert resp.status_code == 401


def test_repairing_same_device_id_is_blocked(wired_app):
    client = TestClient(wired_app)
    t1 = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS).json()["token"]
    t2 = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS).json()["token"]

    csr_pem = _make_csr("laptop-alice")
    r1 = client.post(
        "/api/pair/complete",
        json={"credential": t1, "device_id": "laptop-alice", "csr_pem": csr_pem},
    )
    assert r1.status_code == 200

    r2 = client.post(
        "/api/pair/complete",
        json={"credential": t2, "device_id": "laptop-alice", "csr_pem": csr_pem},
    )
    assert r2.status_code == 409


def test_revoke_credential(wired_app):
    client = TestClient(wired_app)
    key = client.post(
        "/api/pair/enrollment-key",
        json={"window_minutes": 30, "max_uses": 10},
        headers=INGRESS_HEADERS,
    ).json()["key"]

    resp = client.delete(f"/api/pair/credentials/{key}", headers=INGRESS_HEADERS)
    assert resp.status_code == 200

    # After revoke, using the key fails
    resp = client.post(
        "/api/pair/complete",
        json={"credential": key, "device_id": "x", "csr_pem": _make_csr("x")},
    )
    assert resp.status_code == 401


def test_paired_device_api_response_strips_hmac_secret(wired_app):
    """The HMAC secret is returned only once at pairing time; never on GET /api/devices."""
    client = TestClient(wired_app)
    token = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS).json()["token"]
    client.post(
        "/api/pair/complete",
        json={
            "credential": token,
            "device_id": "laptop-alice",
            "csr_pem": _make_csr("laptop-alice"),
        },
    )

    devices = client.get("/api/devices", headers=INGRESS_HEADERS).json()
    assert "laptop-alice" in devices
    assert "hmac_secret_b64" not in devices["laptop-alice"]
    assert "shared_secret" not in devices["laptop-alice"]

    device = client.get("/api/devices/laptop-alice", headers=INGRESS_HEADERS).json()
    assert "hmac_secret_b64" not in device
    assert "shared_secret" not in device


def test_list_active_credentials(wired_app):
    client = TestClient(wired_app)
    tok = client.post("/api/pair/token", json={"ttl_minutes": 30}, headers=INGRESS_HEADERS).json()["token"]
    key = client.post(
        "/api/pair/enrollment-key",
        json={"window_minutes": 30, "max_uses": 5},
        headers=INGRESS_HEADERS,
    ).json()["key"]
    resp = client.get("/api/pair/credentials", headers=INGRESS_HEADERS)
    assert resp.status_code == 200
    ids = {c["id"] for c in resp.json()}
    assert tok in ids
    assert key in ids
