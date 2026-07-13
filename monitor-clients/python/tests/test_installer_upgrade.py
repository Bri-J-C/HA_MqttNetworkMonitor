"""In-place upgrade path for the secure installer."""
from __future__ import annotations

from pathlib import Path

import pytest

from mqtt_monitor import installer_gui as ig
from mqtt_monitor.version import __version__


def _make_install(tmp_path: Path) -> Path:
    """A minimal paired install: config.yaml + client key/cert."""
    (tmp_path / "config.yaml").write_text("device:\n  id: x\n")
    (tmp_path / "client.key").write_text("KEY")
    (tmp_path / "client.crt").write_text("CRT")
    (tmp_path / "ca.crt").write_text("CA")
    return tmp_path


def test_is_installed_true_when_config_and_key_present(tmp_path):
    assert ig._is_installed(_make_install(tmp_path)) is True


def test_is_installed_false_on_empty_dir(tmp_path):
    assert ig._is_installed(tmp_path) is False


def test_is_installed_false_with_config_but_no_certs(tmp_path):
    (tmp_path / "config.yaml").write_text("device:\n  id: x\n")
    assert ig._is_installed(tmp_path) is False


def test_installed_version_roundtrip(tmp_path):
    assert ig._installed_version(tmp_path) is None
    ig._write_version_marker(tmp_path)
    assert ig._installed_version(tmp_path) == __version__


def test_upgrade_refuses_when_nothing_installed(tmp_path):
    with pytest.raises(ig.InstallError, match="[Nn]o existing install"):
        ig.run_upgrade(install_dir=tmp_path, register_service=False, log=lambda *_: None)


def test_upgrade_stamps_version_and_preserves_config(tmp_path):
    """Upgrade must not touch pairing artifacts, and should record the new version."""
    inst = _make_install(tmp_path)
    ig.run_upgrade(install_dir=inst, register_service=False, log=lambda *_: None)
    # Pairing artifacts untouched
    assert (inst / "config.yaml").read_text() == "device:\n  id: x\n"
    assert (inst / "client.key").read_text() == "KEY"
    # Version marker written
    assert ig._installed_version(inst) == __version__


def test_cli_accepts_upgrade_flag():
    args = ig._parse_args(["--upgrade"])
    assert args.upgrade is True
