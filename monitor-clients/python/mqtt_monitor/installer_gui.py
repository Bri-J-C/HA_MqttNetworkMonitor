"""Secure-build install wizard for Windows.

GUI mode (no args):
    python -m mqtt_monitor.installer_gui

CLI mode (silent install — GPO/SCCM/Ansible-friendly):
    mqtt-network-monitor-setup.exe --ha-host 10.0.0.8 --token MQTT-XXXX-XXXX
    mqtt-network-monitor-setup.exe --ha-host ha.local --fleet-key FLEET-XXXX-XXXX-XXXX
    mqtt-network-monitor-setup.exe --uninstall

The user supplies an HA host + a pairing credential; the installer:
  1. generates a keypair, sends a CSR to /api/pair/complete,
  2. writes config.yaml + cert files into C:\\Program Files\\MQTTNetworkMonitor,
  3. tightens the ACL on the install dir to SYSTEM + Administrators,
  4. installs and starts the MQTTNetworkMonitor service.

There is no MQTT host / username / password field anywhere — the bundled
broker and all credentials come from the pairing response.
"""
from __future__ import annotations

import argparse
import logging
import os
import re
import shutil
import socket
import subprocess
import sys
import threading
import traceback
from pathlib import Path

# ---------------------------------------------------------------------------
# Constants shared by GUI and CLI
# ---------------------------------------------------------------------------

SERVICE_NAME = "MQTTNetworkMonitor"
SERVICE_DISPLAY = "MQTT Network Monitor"
INSTALL_DIR = Path(os.environ.get("PROGRAMFILES", r"C:\Program Files")) / "MQTTNetworkMonitor"

# Records which client version currently occupies an install dir, so the
# installer can show "1.5.1 -> 1.5.3" and offer an in-place upgrade.
VERSION_MARKER = "installed_version.txt"

BG = "#1a1a2e"
BG_LIGHT = "#22223a"
BG_INPUT = "#2a2a44"
FG = "#ffffff"
FG_DIM = "#aaaacc"
ACCENT = "#00D4FF"
ERROR_FG = "#ff5555"
SUCCESS_FG = "#55ff99"
FONT_FAMILY = "Segoe UI"
FONT = (FONT_FAMILY, 10)
FONT_BOLD = (FONT_FAMILY, 10, "bold")
FONT_TITLE = (FONT_FAMILY, 18, "bold")
FONT_SMALL = (FONT_FAMILY, 9)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _sanitize_device_id(name: str) -> str:
    s = (name or "").strip().lower().replace(" ", "_")
    return re.sub(r"[^a-z0-9_\-]", "", s) or "windows-host"


def _default_device_id() -> str:
    return _sanitize_device_id(socket.gethostname())


def _discover_ha_host(install_dir: Path = INSTALL_DIR) -> str:
    """Best-effort auto-populate the HA host field.

    Looks for a previous install's ``config.yaml`` — secure-build
    (``broker.host``) or legacy (``mqtt.broker``). Returns empty string
    rather than a mDNS name like ``homeassistant.local`` because on
    Windows that name can resolve to the laptop's own IPv6 link-local
    address (Windows answers for itself on .local queries) and the
    installer would try to pair with the laptop itself.
    """
    cfg_path = install_dir / "config.yaml"
    if cfg_path.exists():
        try:
            import yaml
            raw = yaml.safe_load(cfg_path.read_text()) or {}
            secure = (raw.get("broker") or {}).get("host")
            if isinstance(secure, str) and secure:
                return secure
            legacy = (raw.get("mqtt") or {}).get("broker")
            if isinstance(legacy, str) and legacy:
                return legacy
        except Exception:
            pass
    return ""


def _check_ha_reachable(ha_host: str, ha_port: int, *, timeout: float = 4.0) -> str | None:
    """Return None if ``ha_host:ha_port`` looks like the pairing endpoint, else an error string."""
    import socket
    try:
        infos = socket.getaddrinfo(ha_host, ha_port, proto=socket.IPPROTO_TCP)
    except socket.gaierror as exc:
        return f"Could not resolve {ha_host!r}: {exc}"
    # Try IPv4 first (mDNS often returns bogus IPv6 link-local on Windows).
    sorted_infos = sorted(infos, key=lambda i: 0 if i[0] == socket.AF_INET else 1)
    last_err = None
    for family, socktype, proto, _canon, sockaddr in sorted_infos:
        s = socket.socket(family, socktype, proto)
        s.settimeout(timeout)
        try:
            s.connect(sockaddr)
            s.close()
            return None  # reachable on at least one address family
        except OSError as exc:
            last_err = f"{sockaddr} — {exc}"
        finally:
            try:
                s.close()
            except Exception:
                pass
    return f"Could not reach {ha_host}:{ha_port} ({last_err})"


def _is_admin() -> bool:
    if sys.platform != "win32":
        return os.geteuid() == 0 if hasattr(os, "geteuid") else False
    try:
        import ctypes
        return bool(ctypes.windll.shell32.IsUserAnAdmin())
    except Exception:
        return False


# ---------------------------------------------------------------------------
# Core install pipeline (no UI — both GUI and CLI call this)
# ---------------------------------------------------------------------------

class InstallError(Exception):
    pass


def run_install(
    *,
    ha_host: str,
    ha_port: int = 8100,
    token: str | None = None,
    fleet_key: str | None = None,
    device_id: str | None = None,
    device_name: str | None = None,
    device_type: str = "windows",
    install_dir: Path = INSTALL_DIR,
    register_service: bool = True,
    log=print,
) -> None:
    """End-to-end install.

    Raises InstallError on any failure, with a user-facing message.
    """
    if not ha_host:
        raise InstallError("HA host is required")
    credential = token or fleet_key
    if not credential:
        raise InstallError("Either --token or --fleet-key is required")

    if sys.platform == "win32" and not _is_admin():
        raise InstallError("Installer must be run as Administrator")

    install_dir = Path(install_dir)
    device_id = _sanitize_device_id(device_id or _default_device_id())

    log(f"Install dir: {install_dir}")
    log(f"Checking {ha_host}:{ha_port} is reachable...")
    reach_err = _check_ha_reachable(ha_host, ha_port)
    if reach_err:
        raise InstallError(
            f"Cannot reach the pairing endpoint: {reach_err}. "
            f"Double-check the HA host — try the LAN IP (e.g. 10.0.0.8) "
            f"rather than a .local hostname; Windows mDNS sometimes "
            f"returns its own link-local address."
        )
    log(f"Pairing with {ha_host}:{ha_port} as device_id={device_id!r}")

    # 1. Stop + uninstall any existing service BEFORE pairing/copying, so
    #    the legacy mqtt-network-monitor.exe isn't held open when we try to
    #    overwrite it.
    if register_service and sys.platform == "win32":
        _stop_and_remove_existing_service(log=log)

    # 2. Pair (writes certs + config.yaml to install_dir)
    install_dir.mkdir(parents=True, exist_ok=True)
    from mqtt_monitor.pairing import PairingError, pair_with_addon
    try:
        result = pair_with_addon(
            ha_host=ha_host,
            ha_port=ha_port,
            token=credential,
            device_id=device_id,
            device_name=device_name or device_id,
            device_type=device_type,
            config_dir=install_dir,
        )
    except PairingError as exc:
        raise InstallError(f"Pairing failed: {exc}") from exc
    log(f"Paired — certs written to {result.config_path.parent}")

    # 3. Copy the monitor binary — do this BEFORE tightening ACLs so the
    #    installer process (which started with default perms) can still
    #    write the file. Also avoids contention with the stopped-but-
    #    briefly-lingering service process.
    _copy_monitor_binary(install_dir, log=log)

    # 4. Tighten ACL on install_dir so client.key isn't readable by Users.
    if sys.platform == "win32":
        try:
            _restrict_acls(install_dir)
            log("Restricted ACLs on install dir")
        except Exception as exc:  # noqa: BLE001
            log(f"WARNING: could not tighten ACLs ({exc}) — install continues")

    # 5. Install + start service
    if register_service and sys.platform == "win32":
        _install_and_start_service(install_dir, log=log)

    # 6. Record the installed version so a later run can offer an upgrade.
    _write_version_marker(install_dir)


def _stop_and_remove_existing_service(*, log=print) -> None:
    """Cleanly stop and uninstall any existing MQTTNetworkMonitor service.

    Required before copying the bundled monitor exe into the install dir —
    otherwise Windows returns ``WinError 32`` because the running service
    holds a handle on the on-disk file. Errors here are non-fatal; the
    service may simply not exist.
    """
    try:
        from mqtt_monitor.win_service import remove_service, stop_service
    except ImportError:
        return
    import time
    try:
        ok, msg = stop_service()
        if ok:
            log(f"Stopped existing service: {msg}")
            time.sleep(1.5)  # give Windows SCM a moment to release file handles
    except Exception as exc:  # noqa: BLE001
        log(f"Note: stop_service returned {exc} (service may not have been running)")
    try:
        ok, msg = remove_service()
        if ok:
            log(f"Removed existing service: {msg}")
            time.sleep(0.5)
    except Exception as exc:  # noqa: BLE001
        log(f"Note: remove_service returned {exc} (service may not have been installed)")
    # Last-resort: if a python.exe / mqtt-network-monitor.exe is still holding
    # the file (e.g. a debug run), taskkill it so the copy can proceed.
    try:
        subprocess.run(
            ["taskkill", "/F", "/IM", "mqtt-network-monitor.exe"],
            capture_output=True, check=False,
        )
    except FileNotFoundError:
        pass


def _restrict_acls(install_dir: Path) -> None:
    """icacls so only SYSTEM + Administrators can read. Called on Windows only."""
    # Inherit nothing, grant only SYSTEM + Administrators full control.
    subprocess.run(["icacls", str(install_dir), "/inheritance:r"], check=True, capture_output=True)
    subprocess.run(["icacls", str(install_dir), "/grant:r", "SYSTEM:(OI)(CI)F"], check=True, capture_output=True)
    subprocess.run(["icacls", str(install_dir), "/grant:r", "Administrators:(OI)(CI)F"], check=True, capture_output=True)


def _copy_monitor_binary(install_dir: Path, *, log=print) -> None:
    """Extract the bundled monitor *folder* (PyInstaller onedir layout) into install_dir.

    The monitor has to be built with ``--onedir`` (see ``build_windows.py``)
    because ``--onefile`` trips a known PyInstaller/Windows-services bug
    (``StartServiceCtrlDispatcher`` fails with error 1063). At install time
    we copy every file from the bundled folder into install_dir so the
    service exe and its support files all live under ``install_dir``.
    """
    if getattr(sys, "frozen", False):
        bundled_dir = Path(sys._MEIPASS) / "bundled" / "mqtt-network-monitor"  # type: ignore[attr-defined]
        if not bundled_dir.is_dir():
            # An older build used `--add-data SRC;bundled` which flattened the
            # onedir into bundled/ directly. Copying just the stub without its
            # _support/ sibling yielded a 2.6 MB exe that crashed instantly,
            # producing an SCM 1053 timeout with no diagnostics. Fail loud.
            raise InstallError(
                "Bundled monitor folder missing from setup.exe "
                f"(expected {bundled_dir}). Rebuild with the current "
                "build_windows.py so the onedir layout is preserved."
            )

        # Copy every file/folder from bundled_dir into install_dir.
        copied = 0
        for src in bundled_dir.rglob("*"):
            rel = src.relative_to(bundled_dir)
            dst = install_dir / rel
            if src.is_dir():
                dst.mkdir(parents=True, exist_ok=True)
            else:
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, dst)
                copied += 1
        log(f"Copied {copied} monitor files into {install_dir}")
    else:
        log("Dev mode — install_dir already contains config + certs; start daemon via python")


def _install_and_start_service(install_dir: Path, *, log=print) -> None:
    """Register the Windows service and start it. No-op if win32 missing."""
    try:
        from mqtt_monitor.win_service import (
            install_service,
            remove_service,
            start_service,
        )
    except ImportError as exc:
        raise InstallError(f"pywin32 missing: {exc}") from exc

    # Remove any existing service first so we always end up pointing at the
    # current exe path. Errors are non-fatal (service may not exist yet).
    try:
        remove_service()
    except Exception:
        pass

    monitor_exe = install_dir / "mqtt-network-monitor.exe"
    if not monitor_exe.exists():
        raise InstallError(
            f"Monitor exe not found at {monitor_exe} — "
            "binary copy step must run before service install."
        )

    ok, msg = install_service(monitor_exe)
    if not ok:
        raise InstallError(f"InstallService failed: {msg}")
    log(f"Service installed: {msg} (bound to {monitor_exe})")

    log("Starting service (may take up to 30s while SCM warms up)...")
    ok, msg = start_service()
    if not ok:
        log(f"StartService failed: {msg}")
        _log_service_diagnostics(install_dir, log=log)
        raise InstallError(f"StartService failed: {msg}")
    log(f"SCM reports: {msg}")

    # Verify the service actually entered RUNNING state (StartService can
    # return OK then the service falls over a moment later). Poll for 10s.
    log("Waiting for service to reach RUNNING state...")
    import time
    final_state = _poll_service_state(timeout=10)
    log(f"Service state after start: {final_state}")
    if final_state != "RUNNING":
        _log_service_diagnostics(install_dir, log=log)
        raise InstallError(f"Service failed to reach RUNNING state (last state: {final_state})")


def _poll_service_state(timeout: int = 10) -> str:
    """Poll ``sc query <SERVICE_NAME>`` until RUNNING or timeout. Returns last state."""
    import time
    from mqtt_monitor.win_service import SERVICE_NAME
    last = "UNKNOWN"
    deadline = time.time() + timeout
    while time.time() < deadline:
        proc = subprocess.run(
            ["sc", "query", SERVICE_NAME], capture_output=True, text=True, check=False,
        )
        for line in proc.stdout.splitlines():
            if "STATE" in line and ":" in line:
                parts = line.split(":", 1)[1].strip().split()
                if parts:
                    last = parts[-1]
        if last == "RUNNING":
            return last
        time.sleep(0.5)
    return last


def _log_service_diagnostics(install_dir: Path, *, log=print) -> None:
    """Dump as much diagnostic info as possible into the install log.

    Called when the service won't start. The usual suspects in a frozen-exe
    service are import errors (cryptography, pywin32) and config parse errors.
    """
    from mqtt_monitor.win_service import SERVICE_NAME
    log("--- Service diagnostics ---")

    # 1. sc query state + exit code
    proc = subprocess.run(
        ["sc", "query", SERVICE_NAME], capture_output=True, text=True, check=False,
    )
    log(proc.stdout.strip() or "(sc query returned nothing)")

    # 2. Check for the monitor's own rotating log
    monitor_log = install_dir / "monitor.log"
    if monitor_log.exists():
        try:
            tail = monitor_log.read_text(encoding="utf-8", errors="replace").splitlines()[-15:]
            log("Last 15 lines of monitor.log:")
            for line in tail:
                log(f"  {line}")
        except Exception as exc:  # noqa: BLE001
            log(f"Could not read monitor.log: {exc}")
    else:
        log(f"monitor.log not present at {monitor_log} — service likely died before logging init")

    # 3. pywin32 logs service-framework errors to %APPDATA%\PythonService.log
    pysvc_log = Path(os.environ.get("APPDATA", "")) / "PythonService.log"
    if pysvc_log.exists():
        try:
            tail = pysvc_log.read_text(encoding="utf-8", errors="replace").splitlines()[-10:]
            log("Last 10 lines of PythonService.log:")
            for line in tail:
                log(f"  {line}")
        except Exception:
            pass

    # 4. Windows Application event log — grab the last error for our service
    try:
        proc = subprocess.run(
            [
                "powershell", "-NoProfile", "-Command",
                "Get-EventLog -LogName Application -Newest 5 -EntryType Error "
                "-Source MQTTNetworkMonitor -ErrorAction SilentlyContinue "
                "| Select-Object -Property TimeGenerated,Message "
                "| Format-List",
            ],
            capture_output=True, text=True, check=False, timeout=10,
        )
        if proc.stdout.strip():
            log("Recent Windows Application event log entries:")
            for line in proc.stdout.splitlines()[:15]:
                log(f"  {line}")
    except Exception:
        pass

    log(f"Full logs are in: {install_dir} and {pysvc_log}")


def _is_installed(install_dir: Path = INSTALL_DIR) -> bool:
    """True if install_dir holds a paired install (config + client key)."""
    d = Path(install_dir)
    return (d / "config.yaml").exists() and (d / "client.key").exists()


def _installed_version(install_dir: Path = INSTALL_DIR) -> str | None:
    """Version currently installed in install_dir, or None if unknown/absent."""
    try:
        return (Path(install_dir) / VERSION_MARKER).read_text(encoding="utf-8").strip() or None
    except OSError:
        return None


def _write_version_marker(install_dir: Path = INSTALL_DIR) -> None:
    from mqtt_monitor.version import __version__
    try:
        (Path(install_dir) / VERSION_MARKER).write_text(__version__, encoding="utf-8")
    except OSError as exc:  # noqa: BLE001
        logging.warning("Could not write version marker: %s", exc)


def run_upgrade(
    install_dir: Path = INSTALL_DIR,
    *,
    register_service: bool = True,
    log=print,
) -> None:
    """Upgrade an existing install in place: swap the monitor binary + support
    files and restart the service, KEEPING the existing pairing (config.yaml,
    certs, nonce state). No pairing token required.

    Raises InstallError if no existing install is present.
    """
    install_dir = Path(install_dir)
    if sys.platform == "win32" and not _is_admin():
        raise InstallError("Upgrade must be run as Administrator")

    if not _is_installed(install_dir):
        raise InstallError(
            f"No existing install found at {install_dir}. "
            "Run a first-time Install with a pairing token instead."
        )

    from mqtt_monitor.version import __version__
    prev = _installed_version(install_dir) or "unknown"
    log(f"Upgrading in place at {install_dir}")
    log(f"Version: {prev} -> {__version__} (pairing + config preserved)")

    # 1. Stop + remove the service so the exe isn't held open during the swap.
    if register_service and sys.platform == "win32":
        _stop_and_remove_existing_service(log=log)

    # 2. Overwrite exe + _support from the bundle. _copy_monitor_binary only
    #    writes bundled files, so config.yaml / certs / nonce.state.json are
    #    left exactly as they were.
    _copy_monitor_binary(install_dir, log=log)

    # 3. Re-tighten ACLs (freshly copied files inherit the dir ACL, but be safe).
    if sys.platform == "win32":
        try:
            _restrict_acls(install_dir)
            log("Re-applied ACLs")
        except Exception as exc:  # noqa: BLE001
            log(f"WARNING: could not tighten ACLs ({exc}) — upgrade continues")

    # 4. Reinstall + start the service (rebinds to the swapped exe path).
    if register_service and sys.platform == "win32":
        _install_and_start_service(install_dir, log=log)

    _write_version_marker(install_dir)
    log("Upgrade complete.")


def run_uninstall(install_dir: Path = INSTALL_DIR, *, log=print) -> None:
    if sys.platform == "win32":
        if not _is_admin():
            raise InstallError("Uninstaller must be run as Administrator")
        from mqtt_monitor.win_service import remove_service
        try:
            ok, msg = remove_service()
            log(f"Service removal: {msg}")
        except Exception as exc:  # noqa: BLE001
            log(f"WARNING: could not remove service cleanly: {exc}")
    if install_dir.exists():
        shutil.rmtree(install_dir, ignore_errors=False)
        log(f"Removed {install_dir}")


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def _parse_args(argv: list[str]) -> argparse.Namespace:
    p = argparse.ArgumentParser(
        prog="mqtt-network-monitor-setup",
        description="Install the MQTT Network Monitor client.",
    )
    p.add_argument("--ha-host", help="HA host/IP (e.g. 10.0.0.8)")
    p.add_argument("--ha-port", type=int, default=8100, help="Pairing port (default 8100)")
    p.add_argument("--token", help="One-shot pairing token (MQTT-XXXX-XXXX)")
    p.add_argument("--fleet-key", help="Fleet enrollment key (FLEET-XXXX-XXXX-XXXX)")
    p.add_argument("--device-id", help="Device ID (default: sanitised hostname)")
    p.add_argument("--device-name", help="Human-readable device name")
    p.add_argument("--device-type", default="windows", help="Device type tag")
    p.add_argument("--install-dir", type=Path, default=INSTALL_DIR)
    p.add_argument("--no-service", action="store_true", help="Skip service install (dev only)")
    p.add_argument("--uninstall", action="store_true", help="Uninstall and exit")
    p.add_argument("--upgrade", action="store_true",
                   help="Upgrade an existing install in place (keeps pairing; no token needed)")
    p.add_argument("--no-gui", action="store_true", help="Disable Tk prompt even if args missing")
    return p.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    # When PyInstaller bundled us with --noconsole, sys.stderr/stdout are
    # unavailable. Silent install users can't see prints in that case, so
    # route logging to %TEMP%\mqtt-network-monitor-setup.log.
    log_handlers: list[logging.Handler] = []
    if sys.stderr is not None:
        log_handlers.append(logging.StreamHandler(sys.stderr))
    import tempfile
    log_handlers.append(logging.FileHandler(
        Path(tempfile.gettempdir()) / "mqtt-network-monitor-setup.log",
        encoding="utf-8",
    ))
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(message)s",
        handlers=log_handlers,
        force=True,
    )
    args = _parse_args(argv if argv is not None else sys.argv[1:])

    if args.uninstall:
        try:
            run_uninstall(args.install_dir)
            return 0
        except InstallError as exc:
            print(f"Uninstall failed: {exc}", file=sys.stderr)
            return 1

    if args.upgrade:
        try:
            run_upgrade(
                install_dir=args.install_dir,
                register_service=not args.no_service,
                log=logging.info,
            )
            return 0
        except InstallError as exc:
            logging.error("Upgrade failed: %s", exc)
            return 2

    silent = bool(args.ha_host and (args.token or args.fleet_key)) or args.no_gui

    if silent:
        try:
            run_install(
                ha_host=args.ha_host,
                ha_port=args.ha_port,
                token=args.token,
                fleet_key=args.fleet_key,
                device_id=args.device_id,
                device_name=args.device_name,
                device_type=args.device_type,
                install_dir=args.install_dir,
                register_service=not args.no_service,
                log=logging.info,
            )
            logging.info("Install complete.")
            return 0
        except InstallError as exc:
            logging.error("Install failed: %s", exc)
            return 2

    # GUI path — import Tk lazily so the module imports fine on headless hosts.
    try:
        return _run_gui(args)
    except Exception as exc:  # noqa: BLE001
        print(f"GUI failed: {exc}", file=sys.stderr)
        traceback.print_exc()
        return 3


# ---------------------------------------------------------------------------
# GUI
# ---------------------------------------------------------------------------

def _run_gui(args: argparse.Namespace) -> int:
    import tkinter as tk
    from tkinter import ttk, messagebox

    root = tk.Tk()
    root.title("MQTT Network Monitor — Install")
    root.configure(bg=BG)
    # Taller window + minsize so the Install/Cancel row never gets clipped
    # even when the log box grows.
    W, H = 560, 640
    root.geometry(f"{W}x{H}")
    root.minsize(W, H)
    sw, sh = root.winfo_screenwidth(), root.winfo_screenheight()
    root.geometry(f"{W}x{H}+{(sw-W)//2}+{(sh-H)//2}")

    # ---------- form ----------
    frame = tk.Frame(root, bg=BG)
    frame.pack(fill="both", expand=True, padx=24, pady=20)

    from mqtt_monitor.version import __version__ as bundled_ver
    existing_install = _is_installed(args.install_dir)
    installed_ver = _installed_version(args.install_dir)

    tk.Label(frame, text="MQTT Network Monitor", bg=BG, fg=FG, font=FONT_TITLE).pack(anchor="w")
    if existing_install:
        subtitle = (
            f"Existing install detected (v{installed_ver or '?'} → v{bundled_ver}). "
            "Upgrade keeps your pairing and config — no token needed. "
            "To re-pair from scratch, fill in the fields and click Install."
        )
    else:
        subtitle = "Pair this PC with the add-on. Get a token from the add-on UI first."
    tk.Label(
        frame,
        text=subtitle,
        bg=BG, fg=FG_DIM, font=FONT_SMALL, wraplength=480, justify="left",
    ).pack(anchor="w", pady=(6, 18))

    # Right-click context menu for Entry widgets — Cut / Copy / Paste / Select All.
    def _attach_entry_context_menu(widget: tk.Entry) -> None:
        menu = tk.Menu(widget, tearoff=0, bg=BG_LIGHT, fg=FG, activebackground=ACCENT, activeforeground=BG)
        menu.add_command(label="Cut", command=lambda: widget.event_generate("<<Cut>>"))
        menu.add_command(label="Copy", command=lambda: widget.event_generate("<<Copy>>"))
        menu.add_command(label="Paste", command=lambda: widget.event_generate("<<Paste>>"))
        menu.add_separator()
        menu.add_command(label="Select All", command=lambda: (widget.select_range(0, "end"), widget.icursor("end")))
        def _popup(event):
            widget.focus_set()
            try:
                menu.tk_popup(event.x_root, event.y_root)
            finally:
                menu.grab_release()
        widget.bind("<Button-3>", _popup)
        widget.bind("<Control-Button-1>", _popup)

    def _entry(label: str, default: str = "", show: str = "") -> tk.Entry:
        tk.Label(frame, text=label, bg=BG, fg=FG, font=FONT_BOLD).pack(anchor="w")
        e = tk.Entry(frame, bg=BG_INPUT, fg=FG, insertbackground=FG, font=FONT, relief="flat", show=show)
        e.insert(0, default)
        e.pack(fill="x", ipady=4, pady=(4, 10))
        _attach_entry_context_menu(e)
        return e

    ha_host_entry = _entry(
        "Home Assistant host (IP address, e.g. 10.0.0.8):",
        args.ha_host or _discover_ha_host(args.install_dir),
    )
    token_entry = _entry("Pairing token  (MQTT-XXXX-XXXX  or  FLEET-XXXX-XXXX-XXXX):", args.token or args.fleet_key or "")
    device_id_entry = _entry("Device ID:", args.device_id or _default_device_id())
    device_name_entry = _entry("Device name:", args.device_name or socket.gethostname())

    status_lbl = tk.Label(frame, text="", bg=BG, fg=FG_DIM, font=FONT_SMALL, wraplength=480, justify="left")
    status_lbl.pack(anchor="w", pady=(4, 0))

    log_box = tk.Text(frame, bg=BG_LIGHT, fg=FG_DIM, font=FONT_SMALL, height=8, relief="flat",
                      wrap="word", insertontime=0, cursor="arrow")
    log_box.pack(fill="both", expand=True, pady=(8, 12))
    # Keep state="normal" so mouse selection + copy works, but suppress
    # keystrokes so the user can't edit the log.
    def _logbox_readonly_key(e):
        # Allow Ctrl+A and Ctrl+C (selection ops); swallow everything else.
        if (e.state & 0x4) and e.keysym.lower() in ("a", "c"):
            return None
        return "break"
    log_box.bind("<Key>", _logbox_readonly_key)
    # Ctrl+A: select all
    def _select_all_log(e):
        log_box.tag_add("sel", "1.0", "end-1c")
        return "break"
    log_box.bind("<Control-a>", _select_all_log)
    log_box.bind("<Control-A>", _select_all_log)
    # Right-click menu for log box — Copy / Select All (no editing)
    log_menu = tk.Menu(log_box, tearoff=0, bg=BG_LIGHT, fg=FG, activebackground=ACCENT, activeforeground=BG)
    log_menu.add_command(label="Copy", command=lambda: log_box.event_generate("<<Copy>>"))
    log_menu.add_command(label="Select All", command=lambda: log_box.tag_add("sel", "1.0", "end-1c"))
    def _log_popup(e):
        log_box.focus_set()
        try:
            log_menu.tk_popup(e.x_root, e.y_root)
        finally:
            log_menu.grab_release()
    log_box.bind("<Button-3>", _log_popup)

    btn_row = tk.Frame(frame, bg=BG)
    btn_row.pack(fill="x")
    cancel_btn = tk.Button(btn_row, text="Cancel", command=root.destroy,
                           bg=BG_LIGHT, fg=FG, relief="flat", font=FONT, padx=16, pady=6)
    cancel_btn.pack(side="right", padx=(8, 0))
    # When an install already exists, Upgrade is the primary (accent) action and
    # Install (re-pair) is demoted to secondary; otherwise Install is primary.
    if existing_install:
        install_btn = tk.Button(btn_row, text="Install (re-pair)",
                                bg=BG_LIGHT, fg=FG, relief="flat", font=FONT, padx=16, pady=6)
        install_btn.pack(side="right", padx=(8, 0))
        upgrade_btn = tk.Button(btn_row, text="Upgrade",
                                bg=ACCENT, fg=BG, relief="flat", font=FONT_BOLD, padx=16, pady=6)
        upgrade_btn.pack(side="right")
    else:
        install_btn = tk.Button(btn_row, text="Install",
                                bg=ACCENT, fg=BG, relief="flat", font=FONT_BOLD, padx=16, pady=6)
        install_btn.pack(side="right")
        upgrade_btn = None

    def _log(msg: str) -> None:
        log_box.insert("end", f"{msg}\n")
        log_box.see("end")
        root.update_idletasks()

    def _kick_install() -> None:
        install_btn.configure(state="disabled")
        cancel_btn.configure(state="disabled")
        status_lbl.configure(text="Installing…", fg=FG_DIM)
        # Clear previous log output on each Install click so retries don't
        # mix with earlier errors.
        log_box.delete("1.0", "end")

        ha_host = ha_host_entry.get().strip()
        tok = token_entry.get().strip().upper()
        device_id = device_id_entry.get().strip()
        device_name = device_name_entry.get().strip()
        token = tok if tok.startswith("MQTT-") else None
        fleet_key = tok if tok.startswith("FLEET-") else None

        def _worker() -> None:
            try:
                run_install(
                    ha_host=ha_host,
                    ha_port=args.ha_port,
                    token=token,
                    fleet_key=fleet_key,
                    device_id=device_id,
                    device_name=device_name,
                    device_type=args.device_type,
                    install_dir=args.install_dir,
                    register_service=not args.no_service,
                    log=_log,
                )
                root.after(0, lambda: status_lbl.configure(text="Install complete — service running.", fg=SUCCESS_FG))
                root.after(0, lambda: install_btn.configure(text="Finish", state="normal", command=root.destroy))
                root.after(0, lambda: cancel_btn.configure(state="normal"))
            except InstallError as exc:
                root.after(0, lambda e=exc: status_lbl.configure(text=f"Install failed: {e}", fg=ERROR_FG))
                root.after(0, lambda: install_btn.configure(state="normal"))
                root.after(0, lambda: cancel_btn.configure(state="normal"))
            except Exception:  # noqa: BLE001
                tb = traceback.format_exc()
                root.after(0, lambda: _log(tb))
                root.after(0, lambda: status_lbl.configure(text="Install failed — see log.", fg=ERROR_FG))
                root.after(0, lambda: install_btn.configure(state="normal"))
                root.after(0, lambda: cancel_btn.configure(state="normal"))

        threading.Thread(target=_worker, daemon=True).start()

    install_btn.configure(command=_kick_install)

    def _kick_upgrade() -> None:
        install_btn.configure(state="disabled")
        if upgrade_btn is not None:
            upgrade_btn.configure(state="disabled")
        cancel_btn.configure(state="disabled")
        status_lbl.configure(text="Upgrading…", fg=FG_DIM)
        log_box.delete("1.0", "end")

        def _worker() -> None:
            try:
                run_upgrade(
                    install_dir=args.install_dir,
                    register_service=not args.no_service,
                    log=_log,
                )
                root.after(0, lambda: status_lbl.configure(text="Upgrade complete — service running.", fg=SUCCESS_FG))
                if upgrade_btn is not None:
                    root.after(0, lambda: upgrade_btn.configure(text="Finish", state="normal", command=root.destroy))
                root.after(0, lambda: cancel_btn.configure(state="normal"))
            except InstallError as exc:
                root.after(0, lambda e=exc: status_lbl.configure(text=f"Upgrade failed: {e}", fg=ERROR_FG))
                root.after(0, lambda: install_btn.configure(state="normal"))
                if upgrade_btn is not None:
                    root.after(0, lambda: upgrade_btn.configure(state="normal"))
                root.after(0, lambda: cancel_btn.configure(state="normal"))
            except Exception:  # noqa: BLE001
                tb = traceback.format_exc()
                root.after(0, lambda: _log(tb))
                root.after(0, lambda: status_lbl.configure(text="Upgrade failed — see log.", fg=ERROR_FG))
                root.after(0, lambda: install_btn.configure(state="normal"))
                if upgrade_btn is not None:
                    root.after(0, lambda: upgrade_btn.configure(state="normal"))
                root.after(0, lambda: cancel_btn.configure(state="normal"))

        threading.Thread(target=_worker, daemon=True).start()

    if upgrade_btn is not None:
        upgrade_btn.configure(command=_kick_upgrade)

    # If all required args were passed on the CLI, start installing immediately
    # (useful for a GUI invoked by a scripted launcher).
    if args.ha_host and (args.token or args.fleet_key):
        root.after(200, _kick_install)

    root.mainloop()
    return 0


if __name__ == "__main__":
    sys.exit(main())
