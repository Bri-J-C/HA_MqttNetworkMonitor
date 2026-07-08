"""Entry point for the headless monitor exe.

On Windows:
    mqtt-network-monitor.exe install   — install as Windows service
    mqtt-network-monitor.exe start/stop/remove/debug
    mqtt-network-monitor.exe (no args) — SCM-launched service mode

Without arguments on Linux/Mac: run the monitor in the foreground.

Startup path is instrumented via a small boot-log in the install dir so a
silent service failure (exit 0 with no monitor.log entries) can still be
diagnosed after the fact.
"""
import logging
import os
import sys
import traceback
from pathlib import Path

SERVICE_COMMANDS = {'install', 'remove', 'start', 'stop', 'restart', 'update', 'debug'}


def _boot_log_path() -> Path:
    """Return a writable-by-SYSTEM path for the earliest-possible diagnostics.

    ``%ProgramData%\\MQTTMonitorSecure`` is writable by SYSTEM + Administrators
    (default ACL), which is exactly who the service runs as. The monitor's
    normal ``monitor.log`` only opens once logging is initialised inside
    ``_create_and_run_monitor`` — if the service dies before that, THIS file
    is the only breadcrumb.
    """
    if sys.platform == "win32":
        base = Path(os.environ.get("PROGRAMDATA", r"C:\ProgramData")) / "MQTTMonitorSecure"
    else:
        base = Path("/tmp")
    try:
        base.mkdir(parents=True, exist_ok=True)
    except Exception:
        pass
    return base / "boot.log"


def _boot_log(msg: str) -> None:
    try:
        with open(_boot_log_path(), "a", encoding="utf-8") as f:
            import datetime
            f.write(f"{datetime.datetime.now().isoformat()} {msg}\n")
    except Exception:
        pass


def main():
    _boot_log(f"entry argv={sys.argv!r} frozen={getattr(sys, 'frozen', False)} exe={sys.executable}")

    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    )

    # Windows: service-control commands via pywin32's HandleCommandLine
    if sys.platform == "win32" and len(sys.argv) > 1 and sys.argv[1].lower() in SERVICE_COMMANDS:
        _boot_log(f"dispatching service control: {sys.argv[1]}")
        try:
            import win32serviceutil
            from mqtt_monitor.win_service import MQTTMonitorService
            win32serviceutil.HandleCommandLine(MQTTMonitorService)
            return
        except ImportError as exc:
            _boot_log(f"pywin32 import failed: {exc}")
            logging.error("pywin32 not installed — cannot manage Windows service")
            sys.exit(1)

    # Windows: SCM launches the exe with only argv[0]. Hand off to pywin32
    # service dispatcher. If that fails (e.g. we're actually running
    # foreground for debugging), fall through to foreground mode — but ONLY
    # if the failure is the expected "not a service" error, not a bug.
    if sys.platform == "win32" and len(sys.argv) == 1:
        _boot_log("attempting SCM dispatch")
        try:
            import servicemanager
            from mqtt_monitor.win_service import MQTTMonitorService
            servicemanager.PrepareToHostSingle(MQTTMonitorService)
            servicemanager.StartServiceCtrlDispatcher()
            _boot_log("StartServiceCtrlDispatcher returned (service stopping)")
            return
        except SystemExit:
            raise
        except Exception as exc:  # noqa: BLE001
            # Expected "not a service" error: error code 1063.
            # Anything else is a bug we want to see in the boot log.
            _boot_log(f"SCM dispatch failed: {exc!r}\n{traceback.format_exc()}")
            # Fall through to foreground mode only when running interactively
            # (i.e. a console is attached). When frozen --noconsole under SCM
            # this path means we've already crashed — bail rather than mask.
            if getattr(sys, 'frozen', False) and sys.stderr is None:
                sys.exit(1)

    # Foreground mode
    _boot_log("entering foreground mode")
    from mqtt_monitor.config import ConfigLoader

    if len(sys.argv) > 1:
        config_path = Path(sys.argv[1])
    elif getattr(sys, 'frozen', False):
        config_path = Path(sys.executable).parent / "config.yaml"
    else:
        config_path = Path("config.yaml")

    _boot_log(f"config_path={config_path}")
    if not config_path.exists():
        _boot_log("config.yaml not found — exiting")
        logging.error(f"Config not found: {config_path}")
        sys.exit(1)

    remote_path = config_path.parent / "config.remote.yaml"
    try:
        config = ConfigLoader.load_with_remote(config_path, remote_path)
    except Exception as exc:  # noqa: BLE001
        _boot_log(f"config load failed: {exc!r}\n{traceback.format_exc()}")
        raise
    _boot_log(f"loaded config for device_id={config.device.id}")
    logging.info(f"Starting monitor for device: {config.device.id}")

    try:
        from mqtt_monitor.client import MQTTMonitorClient
        client = MQTTMonitorClient(config, config_dir=config_path.parent)
        client.run()
    except Exception as exc:  # noqa: BLE001
        _boot_log(f"client crashed: {exc!r}\n{traceback.format_exc()}")
        raise


if __name__ == "__main__":
    main()
