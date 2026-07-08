"""Tests for the internal CA module."""
from __future__ import annotations

from pathlib import Path

import pytest
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from server import ca


@pytest.fixture
def data_dir(tmp_path: Path) -> Path:
    return tmp_path


def _make_csr(common_name: str) -> tuple[bytes, ec.EllipticCurvePrivateKey]:
    key = ec.generate_private_key(ec.SECP256R1())
    csr = (
        x509.CertificateSigningRequestBuilder()
        .subject_name(x509.Name([x509.NameAttribute(x509.NameOID.COMMON_NAME, common_name)]))
        .sign(key, hashes.SHA256())
    )
    return csr.public_bytes(serialization.Encoding.PEM), key


def test_init_ca_creates_root_cert_and_key(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    assert (data_dir / "ca" / "ca.key").exists()
    assert (data_dir / "ca" / "ca.crt").exists()
    # Key file should be readable only by owner
    mode = (data_dir / "ca" / "ca.key").stat().st_mode & 0o777
    assert mode == 0o600


def test_init_ca_is_idempotent(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    first_cert = (data_dir / "ca" / "ca.crt").read_bytes()
    ca.init_ca(data_dir)
    second_cert = (data_dir / "ca" / "ca.crt").read_bytes()
    assert first_cert == second_cert, "init_ca should not regenerate an existing CA"


def test_ca_cert_is_self_signed_and_long_lived(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    cert = x509.load_pem_x509_certificate((data_dir / "ca" / "ca.crt").read_bytes())
    assert cert.issuer == cert.subject, "CA must be self-signed"
    validity_years = (cert.not_valid_after_utc - cert.not_valid_before_utc).days / 365
    assert validity_years >= 9, "CA should be valid for ~10 years"
    # Basic constraints must flag this as a CA
    bc = cert.extensions.get_extension_for_class(x509.BasicConstraints).value
    assert bc.ca is True


def test_sign_csr_produces_valid_client_cert(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    csr_pem, _ = _make_csr("laptop-alice")
    cert_pem = ca.sign_csr(csr_pem, data_dir, device_id="laptop-alice")

    cert = x509.load_pem_x509_certificate(cert_pem)
    assert cert.subject.get_attributes_for_oid(x509.NameOID.COMMON_NAME)[0].value == "laptop-alice"
    # Issued by our CA
    ca_cert = x509.load_pem_x509_certificate((data_dir / "ca" / "ca.crt").read_bytes())
    assert cert.issuer == ca_cert.subject
    # Extended key usage must include clientAuth
    eku = cert.extensions.get_extension_for_class(x509.ExtendedKeyUsage).value
    assert x509.ExtendedKeyUsageOID.CLIENT_AUTH in eku


def test_sign_csr_rejects_cn_mismatch(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    csr_pem, _ = _make_csr("laptop-alice")
    with pytest.raises(ValueError, match="CN mismatch"):
        ca.sign_csr(csr_pem, data_dir, device_id="laptop-bob")


def test_sign_csr_rejects_invalid_device_id(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    csr_pem, _ = _make_csr("bad id; rm -rf /")
    with pytest.raises(ValueError, match="device_id"):
        ca.sign_csr(csr_pem, data_dir, device_id="bad id; rm -rf /")


def test_issue_server_cert_has_correct_san(data_dir: Path) -> None:
    import ipaddress
    ca.init_ca(data_dir)
    cert_pem, _ = ca.issue_server_cert(data_dir, hostnames=["localhost", "127.0.0.1", "core-mosquitto"])
    cert = x509.load_pem_x509_certificate(cert_pem)
    sans = cert.extensions.get_extension_for_class(x509.SubjectAlternativeName).value
    dns_names = [gn.value for gn in sans if isinstance(gn, x509.DNSName)]
    ip_names = [str(gn.value) for gn in sans if isinstance(gn, x509.IPAddress)]
    assert "localhost" in dns_names
    assert "core-mosquitto" in dns_names
    # IPs must be encoded as IPAddress SAN entries (Python ssl requires this).
    assert "127.0.0.1" in ip_names
    eku = cert.extensions.get_extension_for_class(x509.ExtendedKeyUsage).value
    assert x509.ExtendedKeyUsageOID.SERVER_AUTH in eku


def test_get_ca_cert_pem_returns_bytes(data_dir: Path) -> None:
    ca.init_ca(data_dir)
    pem = ca.get_ca_cert_pem(data_dir)
    assert pem.startswith(b"-----BEGIN CERTIFICATE-----")


def test_sign_csr_without_init_raises(data_dir: Path) -> None:
    csr_pem, _ = _make_csr("laptop-alice")
    with pytest.raises(FileNotFoundError):
        ca.sign_csr(csr_pem, data_dir, device_id="laptop-alice")
