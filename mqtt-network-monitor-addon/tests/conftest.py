import pytest
import tempfile
import shutil
from pathlib import Path
from server.storage.store import Storage
from server.device_registry import DeviceRegistry
from server.settings_manager import SettingsManager


@pytest.fixture
def tmp_data_dir(tmp_path):
    """Provides a temporary data directory for storage."""
    return tmp_path


@pytest.fixture
def storage(tmp_data_dir):
    """Provides a Storage instance backed by a temp directory."""
    return Storage(tmp_data_dir)


@pytest.fixture
def registry(storage):
    """Provides a DeviceRegistry whose existing helpers auto-pair test devices.

    The secure-build update_device() refuses telemetry from unpaired
    devices. Production traffic always goes through the pairing flow
    first, but registry unit tests only care about the post-pairing
    behaviour, so we monkeypatch update_device() to lazily mark new
    devices as paired.
    """
    reg = DeviceRegistry(storage)
    original_update = reg.update_device

    def _auto_pair_update(device_id, payload, plugin_name=None):
        if device_id not in reg._devices or not reg._devices[device_id].get("paired"):
            reg.upsert_paired_device(
                device_id=device_id,
                hmac_secret_b64="dGVzdC1zZWNyZXQtMzItYnl0ZXMtMDEyMzQ1Njc4OQ==",
            )
        return original_update(device_id, payload, plugin_name)

    reg.update_device = _auto_pair_update
    return reg


@pytest.fixture
def settings_manager(storage):
    """Provides a SettingsManager with clean storage."""
    return SettingsManager(storage)
