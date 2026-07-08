"""Internal Certificate Authority for the MQTT Network Monitor add-on.

The add-on mints its own CA on first start and signs client certificates for
every monitor-client that pairs with it. The CA private key never leaves
``/data/ca/`` and is chmod 0600.

Device certs are ECDSA P-256, 1 year default validity. The server (Mosquitto)
cert is also P-256, 10 year validity — same lifetime as the CA itself, since
the broker is bundled with the add-on and won't rotate independently.
"""
from __future__ import annotations

import datetime as _dt
import os
import re
import stat
from pathlib import Path

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import NameOID

_DEVICE_ID_RE = re.compile(r"^[A-Za-z0-9_.-]{1,64}$")
_CLIENT_CERT_DAYS = 365
_SERVER_CERT_DAYS = 365 * 10
_CA_CERT_DAYS = 365 * 10


def _ca_dir(data_dir: Path) -> Path:
    return Path(data_dir) / "ca"


def _ca_key_path(data_dir: Path) -> Path:
    return _ca_dir(data_dir) / "ca.key"


def _ca_cert_path(data_dir: Path) -> Path:
    return _ca_dir(data_dir) / "ca.crt"


def init_ca(data_dir: Path) -> None:
    """Generate a CA keypair + self-signed cert if one does not yet exist."""
    data_dir = Path(data_dir)
    ca_dir = _ca_dir(data_dir)
    ca_dir.mkdir(parents=True, exist_ok=True)
    try:
        os.chmod(ca_dir, 0o700)
    except PermissionError:
        pass

    key_path = _ca_key_path(data_dir)
    cert_path = _ca_cert_path(data_dir)
    if key_path.exists() and cert_path.exists():
        return

    key = ec.generate_private_key(ec.SECP256R1())
    now = _dt.datetime.now(tz=_dt.timezone.utc)
    subject = issuer = x509.Name([
        x509.NameAttribute(NameOID.ORGANIZATION_NAME, "MQTTMonitor"),
        x509.NameAttribute(NameOID.COMMON_NAME, "MQTTMonitor Root CA"),
    ])
    cert = (
        x509.CertificateBuilder()
        .subject_name(subject)
        .issuer_name(issuer)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - _dt.timedelta(minutes=1))
        .not_valid_after(now + _dt.timedelta(days=_CA_CERT_DAYS))
        .add_extension(x509.BasicConstraints(ca=True, path_length=0), critical=True)
        .add_extension(
            x509.KeyUsage(
                digital_signature=True,
                content_commitment=False,
                key_encipherment=False,
                data_encipherment=False,
                key_agreement=False,
                key_cert_sign=True,
                crl_sign=True,
                encipher_only=False,
                decipher_only=False,
            ),
            critical=True,
        )
        .add_extension(
            x509.SubjectKeyIdentifier.from_public_key(key.public_key()),
            critical=False,
        )
        .sign(key, hashes.SHA256())
    )

    key_path.write_bytes(
        key.private_bytes(
            encoding=serialization.Encoding.PEM,
            format=serialization.PrivateFormat.PKCS8,
            encryption_algorithm=serialization.NoEncryption(),
        )
    )
    cert_path.write_bytes(cert.public_bytes(serialization.Encoding.PEM))

    try:
        os.chmod(key_path, 0o600)
        os.chmod(cert_path, 0o644)
    except PermissionError:
        pass


def _load_ca(data_dir: Path):
    key_path = _ca_key_path(data_dir)
    cert_path = _ca_cert_path(data_dir)
    if not key_path.exists() or not cert_path.exists():
        raise FileNotFoundError(f"CA not initialized at {_ca_dir(data_dir)}")
    key = serialization.load_pem_private_key(key_path.read_bytes(), password=None)
    cert = x509.load_pem_x509_certificate(cert_path.read_bytes())
    return key, cert


def get_ca_cert_pem(data_dir: Path) -> bytes:
    """Return the CA certificate as PEM bytes (safe to distribute)."""
    return _ca_cert_path(Path(data_dir)).read_bytes()


def sign_csr(csr_pem: bytes, data_dir: Path, *, device_id: str, validity_days: int = _CLIENT_CERT_DAYS) -> bytes:
    """Sign a client CSR. The CSR's CN must match the expected ``device_id``."""
    if not _DEVICE_ID_RE.match(device_id):
        raise ValueError(f"Invalid device_id: {device_id!r}")

    csr = x509.load_pem_x509_csr(csr_pem)
    if not csr.is_signature_valid:
        raise ValueError("CSR signature is invalid")

    cns = csr.subject.get_attributes_for_oid(NameOID.COMMON_NAME)
    if not cns or cns[0].value != device_id:
        raise ValueError(f"CN mismatch: CSR does not match device_id {device_id!r}")

    ca_key, ca_cert = _load_ca(Path(data_dir))
    now = _dt.datetime.now(tz=_dt.timezone.utc)
    cert = (
        x509.CertificateBuilder()
        .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, device_id)]))
        .issuer_name(ca_cert.subject)
        .public_key(csr.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - _dt.timedelta(minutes=1))
        .not_valid_after(now + _dt.timedelta(days=validity_days))
        .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
        .add_extension(
            x509.KeyUsage(
                digital_signature=True,
                content_commitment=False,
                key_encipherment=True,
                data_encipherment=False,
                key_agreement=False,
                key_cert_sign=False,
                crl_sign=False,
                encipher_only=False,
                decipher_only=False,
            ),
            critical=True,
        )
        .add_extension(
            x509.ExtendedKeyUsage([x509.ExtendedKeyUsageOID.CLIENT_AUTH]),
            critical=False,
        )
        .add_extension(
            x509.SubjectKeyIdentifier.from_public_key(csr.public_key()),
            critical=False,
        )
        .add_extension(
            x509.AuthorityKeyIdentifier.from_issuer_public_key(ca_key.public_key()),
            critical=False,
        )
        .sign(ca_key, hashes.SHA256())
    )
    return cert.public_bytes(serialization.Encoding.PEM)


def issue_server_cert(data_dir: Path, *, hostnames: list[str], validity_days: int = _SERVER_CERT_DAYS) -> tuple[bytes, bytes]:
    """Mint a new server cert + keypair signed by the CA. Returns (cert_pem, key_pem)."""
    if not hostnames:
        raise ValueError("at least one hostname is required")

    ca_key, ca_cert = _load_ca(Path(data_dir))
    key = ec.generate_private_key(ec.SECP256R1())
    now = _dt.datetime.now(tz=_dt.timezone.utc)

    # Python's ssl module matches certificate SANs by type: an IPAddress
    # connection (e.g. 127.0.0.1) requires an IPAddress SAN entry — a DNSName
    # entry for "127.0.0.1" is silently ignored.
    import ipaddress as _ip
    general_names: list[x509.GeneralName] = []
    for h in hostnames:
        try:
            general_names.append(x509.IPAddress(_ip.ip_address(h)))
        except ValueError:
            general_names.append(x509.DNSName(h))
    sans = x509.SubjectAlternativeName(general_names)
    cert = (
        x509.CertificateBuilder()
        .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, hostnames[0])]))
        .issuer_name(ca_cert.subject)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - _dt.timedelta(minutes=1))
        .not_valid_after(now + _dt.timedelta(days=validity_days))
        .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
        .add_extension(
            x509.KeyUsage(
                digital_signature=True,
                content_commitment=False,
                key_encipherment=True,
                data_encipherment=False,
                key_agreement=False,
                key_cert_sign=False,
                crl_sign=False,
                encipher_only=False,
                decipher_only=False,
            ),
            critical=True,
        )
        .add_extension(
            x509.ExtendedKeyUsage([x509.ExtendedKeyUsageOID.SERVER_AUTH]),
            critical=False,
        )
        .add_extension(sans, critical=False)
        .sign(ca_key, hashes.SHA256())
    )
    cert_pem = cert.public_bytes(serialization.Encoding.PEM)
    key_pem = key.private_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PrivateFormat.PKCS8,
        encryption_algorithm=serialization.NoEncryption(),
    )
    return cert_pem, key_pem


def _cert_covers_all_hostnames(cert_path: Path, hostnames: list[str]) -> bool:
    """Return True if the cert's SAN already covers every requested hostname/IP."""
    import ipaddress as _ip
    try:
        cert = x509.load_pem_x509_certificate(cert_path.read_bytes())
    except Exception:
        return False
    try:
        sans = cert.extensions.get_extension_for_class(x509.SubjectAlternativeName).value
    except x509.ExtensionNotFound:
        return False
    dns = {gn.value for gn in sans if isinstance(gn, x509.DNSName)}
    ips = {str(gn.value) for gn in sans if isinstance(gn, x509.IPAddress)}
    for h in hostnames:
        try:
            _ip.ip_address(h)
            if h not in ips:
                return False
        except ValueError:
            if h not in dns:
                return False
    return True


def ensure_server_cert(data_dir: Path, *, hostnames: list[str]) -> tuple[Path, Path]:
    """Create broker server cert+key. Regenerates if SAN is stale.

    Idempotent for matching hostnames; forced regen when we notice the cert
    is missing a hostname that's in the request list (e.g. after changing
    ``broker_public_host`` in options, or after upgrading from a build that
    used DNSName-only SANs for IP addresses).
    """
    server_cert = _ca_dir(Path(data_dir)) / "server.crt"
    server_key = _ca_dir(Path(data_dir)) / "server.key"
    needs_regen = (
        not (server_cert.exists() and server_key.exists())
        or not _cert_covers_all_hostnames(server_cert, hostnames)
    )
    if needs_regen:
        cert_pem, key_pem = issue_server_cert(Path(data_dir), hostnames=hostnames)
        server_cert.write_bytes(cert_pem)
        server_key.write_bytes(key_pem)
        try:
            os.chmod(server_key, 0o600)
            os.chmod(server_cert, 0o644)
        except PermissionError:
            pass
    return server_cert, server_key
