"""Regression tests for server-pushed commands (string shell -> argv).

The server stores/pushes ``server_commands`` as shell *strings* (e.g.
``"echo hello"``), but the secure CommandHandler is argv-list only. The
client push handler must convert the string into an argv list before
registering the template — otherwise ``list("echo hello")`` explodes the
string into single characters and argv[0] becomes ``"e"`` (which fails with
"binary not found").
"""
from __future__ import annotations

import json
from pathlib import Path

import pytest

from mqtt_monitor.client import MQTTMonitorClient


@pytest.fixture
def client(default_config, tmp_path: Path) -> MQTTMonitorClient:
    return MQTTMonitorClient(default_config, config_dir=tmp_path)


def test_pushed_string_command_becomes_argv_list(client: MQTTMonitorClient) -> None:
    client._apply_config_update({"commands": {"echo_test": "echo hello world"}})

    templates = client._command_handler.get_commands()
    # NOT ['e','c','h','o',...] — must be tokenised into an argv list.
    assert templates["echo_test"] == ["echo", "hello", "world"]


def test_pushed_command_is_enabled_and_runs(client: MQTTMonitorClient) -> None:
    client._apply_config_update({"commands": {"echo_test": "echo hello"}})

    # A server-pushed command must be immediately runnable (no client restart).
    result = client._command_handler.handle(
        json.dumps({"command": "echo_test", "params": {}, "request_id": "r1"})
    )
    assert result["status"] == "success", result
    assert result["output"] == "hello"


def test_pushed_argv_list_still_accepted(client: MQTTMonitorClient) -> None:
    # If a value already arrives as a list, it must pass through unchanged.
    client._apply_config_update({"commands": {"echo_list": ["echo", "hi"]}})
    assert client._command_handler.get_commands()["echo_list"] == ["echo", "hi"]
