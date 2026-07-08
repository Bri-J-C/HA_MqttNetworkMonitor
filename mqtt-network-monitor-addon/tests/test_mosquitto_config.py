"""Tests for the Mosquitto config + ACL generator."""
from __future__ import annotations

from pathlib import Path

from server.mosquitto_config import (
    ACL_HEADER,
    render_acl_file,
    render_mosquitto_conf,
    write_broker_config,
)


def test_acl_rejects_wildcard_by_default() -> None:
    acl = render_acl_file(device_ids=["laptop-alice", "esp32-kitchen"], server_cn="mqtt-monitor-server")
    assert ACL_HEADER in acl
    # Server gets full access
    assert "user mqtt-monitor-server" in acl
    assert "topic readwrite network_monitor/#" in acl
    # Each device gets its own namespace only
    assert "user laptop-alice" in acl
    assert "topic readwrite network_monitor/laptop-alice/#" in acl
    assert "user esp32-kitchen" in acl
    assert "topic readwrite network_monitor/esp32-kitchen/#" in acl
    # Devices MUST NOT have cross-device write access
    assert "topic readwrite network_monitor/#" not in acl.replace(
        "user mqtt-monitor-server\ntopic readwrite network_monitor/#", ""
    )


def test_acl_sanitises_device_ids() -> None:
    # A malicious device_id that tries to inject ACL directives should be
    # rejected at render time rather than silently producing broken ACLs.
    try:
        render_acl_file(device_ids=["alice\nuser evil"], server_cn="mqtt-monitor-server")
    except ValueError:
        return
    raise AssertionError("expected ValueError for malicious device_id")


def test_mosquitto_conf_requires_client_certs() -> None:
    conf = render_mosquitto_conf(
        port=8883,
        cafile="/data/ca/ca.crt",
        certfile="/data/ca/server.crt",
        keyfile="/data/ca/server.key",
        aclfile="/data/ca/acl",
    )
    assert "listener 8883" in conf
    assert "require_certificate true" in conf
    assert "use_identity_as_username true" in conf
    assert "allow_anonymous false" in conf
    assert "cafile /data/ca/ca.crt" in conf
    assert "acl_file /data/ca/acl" in conf
    # Default plaintext listener must not appear
    assert "listener 1883" not in conf


def test_write_broker_config_round_trip(tmp_path: Path) -> None:
    write_broker_config(
        config_dir=tmp_path,
        device_ids=["laptop-alice"],
        server_cn="mqtt-monitor-server",
        cafile=str(tmp_path / "ca.crt"),
        certfile=str(tmp_path / "server.crt"),
        keyfile=str(tmp_path / "server.key"),
    )
    assert (tmp_path / "mosquitto.conf").exists()
    assert (tmp_path / "acl").exists()
    # Regenerating is idempotent
    write_broker_config(
        config_dir=tmp_path,
        device_ids=["laptop-alice"],
        server_cn="mqtt-monitor-server",
        cafile=str(tmp_path / "ca.crt"),
        certfile=str(tmp_path / "server.crt"),
        keyfile=str(tmp_path / "server.key"),
    )


def test_empty_device_list_still_produces_server_acl() -> None:
    acl = render_acl_file(device_ids=[], server_cn="mqtt-monitor-server")
    assert "user mqtt-monitor-server" in acl
