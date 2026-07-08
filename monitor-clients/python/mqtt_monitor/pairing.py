"""Client-side pairing flow: generate keypair + CSR, exchange with add-on.

Called during install (from the installer GUI or CLI). On success, writes:

* ``<config_dir>/client.key``  (ECDSA P-256, PKCS#8, mode 0600)
* ``<config_dir>/client.crt``  (signed by add-on CA, CN=<device_id>)
* ``<config_dir>/ca.crt``      (the add-on's root CA)
* ``<config_dir>/config.yaml`` (full client config, referencing the above)

The HTTP call goes to ``POST http://<ha_host>:8100/api/pair/complete``
without TLS verification for now — Phase 4 adds TOFU against the broker
cert fingerprint. The token is one-shot and short-TTL, so the window for
a LAN MITM is small.
"""
from __future__ import annotations

import base64
import json
import os
import urllib.error
import urllib.request
from dataclasses import dataclass
from pathlib import Path

import yaml
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import NameOID


class PairingError(Exception):
    """Pairing against the add-on failed."""


def _default_plugins_for(device_type: str | None) -> dict:
    """Sensible plugin defaults for the generated config.yaml.

    Matches the plugin set from ``config.example.yaml`` so a freshly-paired
    device publishes the same attribute set as the pre-secure-build
    deployments by default. Users can still edit ``config.yaml`` afterwards
    to tune intervals, add ``linux_system`` services, enable
    ``custom_command``, etc.
    """
    plugins: dict = {
        "system_resources": {
            "interval": 30,
            "attributes": [
                "cpu_usage",
                "memory_usage",
                "disk_usage",
                "cpu_temp",
                "uptime",
            ],
        },
        "network_info": {
            "interval": 60,
            # Empty list → network_info auto-detects active interfaces.
            "interfaces": [],
        },
    }
    dt = (device_type or "").lower()
    if dt in ("linux", "raspberry_pi", "server"):
        plugins["linux_system"] = {
            "interval": 300,
            "attributes": [
                "pending_updates",
                "failed_services",
                "logged_in_users",
                "kernel_version",
                "load_1m",
                "swap_usage",
            ],
            "services": [],
        }
    elif dt in ("laptop", "desktop"):
        # Desktop/laptop could be either — default Linux; Windows callers
        # should pass --device-type windows explicitly.
        plugins["linux_system"] = {
            "interval": 300,
            "attributes": [
                "pending_updates",
                "failed_services",
                "logged_in_users",
                "kernel_version",
                "load_1m",
                "swap_usage",
            ],
            "services": [],
        }
    elif dt == "windows":
        plugins["windows_system"] = {
            "interval": 300,
            "attributes": [
                "os_version",
                "cpu_model",
                "total_ram",
                "firewall_status",
            ],
        }
    return plugins


@dataclass
class PairingResult:
    config_path: Path
    ca_cert_path: Path
    client_cert_path: Path
    client_key_path: Path
    broker_host: str
    broker_port: int
    device_id: str


def _generate_keypair() -> ec.EllipticCurvePrivateKey:
    return ec.generate_private_key(ec.SECP256R1())


def _build_csr(key: ec.EllipticCurvePrivateKey, device_id: str) -> bytes:
    csr = (
        x509.CertificateSigningRequestBuilder()
        .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, device_id)]))
        .sign(key, hashes.SHA256())
    )
    return csr.public_bytes(serialization.Encoding.PEM)


def _key_to_pem(key: ec.EllipticCurvePrivateKey) -> bytes:
    return key.private_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PrivateFormat.PKCS8,
        encryption_algorithm=serialization.NoEncryption(),
    )


def _post_json(url: str, body: dict, timeout: float = 15.0) -> dict:
    data = json.dumps(body).encode()
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as exc:
        body = exc.read().decode(errors="replace")
        raise PairingError(f"HTTP {exc.code}: {body}") from exc
    except urllib.error.URLError as exc:
        raise PairingError(f"could not reach add-on: {exc}") from exc


def pair_with_addon(
    *,
    ha_host: str,
    ha_port: int,
    token: str,
    device_id: str,
    device_name: str | None,
    device_type: str | None,
    config_dir: Path,
    post_json=None,
) -> PairingResult:
    # Resolve lazily so tests can monkeypatch ``mqtt_monitor.pairing._post_json``.
    if post_json is None:
        post_json = _post_json
    """End-to-end pairing: generate key, build CSR, call add-on, write files."""
    config_dir = Path(config_dir)
    config_dir.mkdir(parents=True, exist_ok=True)

    key = _generate_keypair()
    csr_pem = _build_csr(key, device_id)

    url = f"http://{ha_host}:{ha_port}/api/pair/complete"
    resp = post_json(
        url,
        {
            "credential": token,
            "device_id": device_id,
            "device_name": device_name,
            "device_type": device_type,
            "csr_pem": csr_pem.decode(),
        },
    )

    for key_name in ("certificate_pem", "ca_certificate_pem", "hmac_secret_b64", "broker_host", "broker_port"):
        if key_name not in resp:
            raise PairingError(f"response missing field: {key_name}")

    # Validate the HMAC secret is legit base64 of 32 bytes.
    hmac_raw = base64.b64decode(resp["hmac_secret_b64"])
    if len(hmac_raw) != 32:
        raise PairingError("returned HMAC secret is not 32 bytes")

    client_key_path = config_dir / "client.key"
    client_cert_path = config_dir / "client.crt"
    ca_cert_path = config_dir / "ca.crt"
    config_path = config_dir / "config.yaml"

    client_key_path.write_bytes(_key_to_pem(key))
    client_cert_path.write_text(resp["certificate_pem"])
    ca_cert_path.write_text(resp["ca_certificate_pem"])
    try:
        os.chmod(client_key_path, 0o600)
        os.chmod(client_cert_path, 0o644)
        os.chmod(ca_cert_path, 0o644)
    except (PermissionError, OSError):
        pass  # Windows or read-only FS — installer handles ACLs separately.

    config_payload = {
        "broker": {
            "host": resp["broker_host"],
            "port": resp["broker_port"],
            "ca_cert": str(ca_cert_path),
            "client_cert": str(client_cert_path),
            "client_key": str(client_key_path),
        },
        "device": {
            "id": device_id,
            "name": device_name or device_id,
            "type": device_type or "unknown",
            "tags": [],
        },
        "hmac_secret_b64": resp["hmac_secret_b64"],
        "plugins": _default_plugins_for(device_type),
        "allowed_commands": [],
    }
    config_path.write_text(yaml.safe_dump(config_payload, sort_keys=False))
    try:
        os.chmod(config_path, 0o600)
    except (PermissionError, OSError):
        pass

    return PairingResult(
        config_path=config_path,
        ca_cert_path=ca_cert_path,
        client_cert_path=client_cert_path,
        client_key_path=client_key_path,
        broker_host=resp["broker_host"],
        broker_port=int(resp["broker_port"]),
        device_id=device_id,
    )
