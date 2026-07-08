"""Orchestrates the bundled Mosquitto broker.

The manager owns:
  * CA bootstrap (on first add-on start)
  * Server cert issuance (for Mosquitto itself)
  * Add-on's own client cert (the FastAPI backend connects to its own broker
    with CN=mqtt-monitor-server — see ACL rules)
  * Mosquitto config + ACL regeneration when devices are added/removed
  * Sending SIGHUP to Mosquitto so ACL changes take effect without restart

The add-on runs Mosquitto under s6-overlay (see run.sh). The manager writes
config to ``/data/mosquitto/`` which is mounted into the broker.
"""
from __future__ import annotations

import logging
import os
import signal
from pathlib import Path

from server import ca
from server.mosquitto_config import write_broker_config

logger = logging.getLogger(__name__)

SERVER_CN = "mqtt-monitor-server"
BROKER_PORT = 8883


class BrokerManager:
    def __init__(self, data_dir: Path, *, broker_hostnames: list[str] | None = None) -> None:
        self.data_dir = Path(data_dir)
        self.config_dir = self.data_dir / "mosquitto"
        self.broker_hostnames = broker_hostnames or ["localhost", "mqtt-monitor-server"]
        self._registry = None
        self._pidfile = self.config_dir / "mosquitto.pid"

    def attach_registry(self, registry) -> None:
        self._registry = registry

    # --- bootstrap ---

    def bootstrap(self) -> None:
        """Initialise CA, server cert, addon client cert, and write Mosquitto config."""
        ca.init_ca(self.data_dir)
        ca.ensure_server_cert(self.data_dir, hostnames=self.broker_hostnames)
        self._ensure_addon_client_cert()
        self.regenerate_config()

    def _ensure_addon_client_cert(self) -> None:
        """Mint a client cert for the add-on's own FastAPI backend."""
        client_cert = self.data_dir / "ca" / "addon-client.crt"
        client_key = self.data_dir / "ca" / "addon-client.key"
        if client_cert.exists() and client_key.exists():
            return
        from cryptography import x509
        from cryptography.hazmat.primitives import hashes, serialization
        from cryptography.hazmat.primitives.asymmetric import ec
        from cryptography.x509.oid import NameOID

        key = ec.generate_private_key(ec.SECP256R1())
        csr = (
            x509.CertificateSigningRequestBuilder()
            .subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, SERVER_CN)]))
            .sign(key, hashes.SHA256())
        )
        csr_pem = csr.public_bytes(serialization.Encoding.PEM)
        cert_pem = ca.sign_csr(csr_pem, self.data_dir, device_id=SERVER_CN, validity_days=365 * 10)

        client_cert.write_bytes(cert_pem)
        client_key.write_bytes(
            key.private_bytes(
                encoding=serialization.Encoding.PEM,
                format=serialization.PrivateFormat.PKCS8,
                encryption_algorithm=serialization.NoEncryption(),
            )
        )
        try:
            os.chmod(client_key, 0o600)
            os.chmod(client_cert, 0o644)
        except PermissionError:
            pass

    # --- config/ACL regeneration ---

    def regenerate_config(self) -> None:
        """Rewrite mosquitto.conf + ACL. Does NOT reload the broker — call reload()."""
        device_ids = self._device_ids()
        cafile = str(self.data_dir / "ca" / "ca.crt")
        certfile = str(self.data_dir / "ca" / "server.crt")
        keyfile = str(self.data_dir / "ca" / "server.key")
        write_broker_config(
            config_dir=self.config_dir,
            device_ids=device_ids,
            server_cn=SERVER_CN,
            cafile=cafile,
            certfile=certfile,
            keyfile=keyfile,
            port=BROKER_PORT,
        )

    def _device_ids(self) -> list[str]:
        if self._registry is None:
            return []
        return sorted(self._registry.get_all_devices().keys())

    # --- runtime control ---

    def reload(self) -> None:
        """SIGHUP the bundled Mosquitto so it re-reads the ACL file.

        We resolve the PID dynamically (via /proc) rather than a cached
        pidfile, because the cached file goes stale when Mosquitto restarts
        and a stale pid means SIGHUP lands on the wrong process — or
        nothing — and the ACL change silently doesn't take effect.
        """
        pid = self._find_mosquitto_pid()
        if pid is None:
            logger.warning("Could not find running mosquitto to SIGHUP")
            return
        try:
            os.kill(pid, signal.SIGHUP)
            logger.info("SIGHUP sent to mosquitto pid=%d", pid)
        except (ProcessLookupError, PermissionError) as exc:
            logger.warning("Could not SIGHUP Mosquitto (pid=%d): %s", pid, exc)

    @staticmethod
    def _find_mosquitto_pid() -> int | None:
        """Scan /proc for the running mosquitto process."""
        try:
            for pid_dir in Path("/proc").iterdir():
                if not pid_dir.name.isdigit():
                    continue
                try:
                    comm = (pid_dir / "comm").read_text().strip()
                except (FileNotFoundError, PermissionError):
                    continue
                if comm == "mosquitto":
                    return int(pid_dir.name)
        except FileNotFoundError:
            pass
        return None

    def on_device_added(self, _device_id: str) -> None:
        self.regenerate_config()
        self.reload()

    def on_device_removed(self, _device_id: str) -> None:
        self.regenerate_config()
        self.reload()

    # --- file paths for other modules ---

    @property
    def ca_cert_path(self) -> Path:
        return self.data_dir / "ca" / "ca.crt"

    @property
    def addon_client_cert_path(self) -> Path:
        return self.data_dir / "ca" / "addon-client.crt"

    @property
    def addon_client_key_path(self) -> Path:
        return self.data_dir / "ca" / "addon-client.key"
