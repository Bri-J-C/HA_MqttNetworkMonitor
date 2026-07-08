"""Two-stage Windows build for the secure-build monitor.

Stage 1: monitor (onedir) — headless, wraps into a native Windows service.
         We MUST use --onedir here: PyInstaller --onefile is incompatible
         with Windows services. The onefile bootloader extracts to %TEMP%
         and re-execs as a child Python process, and SCM's service-control
         dispatcher cookie doesn't cross that boundary — so
         StartServiceCtrlDispatcher fails with error 1063 ("service process
         could not connect to the service controller"). --onedir keeps the
         exe and its support files in one folder that SCM can launch
         directly without re-exec.

Stage 2: setup.exe (onefile) — bundles the whole monitor folder and the
         installer GUI. Supports both interactive GUI pairing and silent
         install via --ha-host + --token / --fleet-key.

Run on Windows with Python 3.10+ after installing the client deps:
    pip install pyinstaller paho-mqtt psutil pyyaml cryptography pywin32
    python build_windows.py

Produces: dist/mqtt-network-monitor-<ver>-setup.exe (single file).
"""
from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path


MONITOR_HIDDEN_IMPORTS = [
    "mqtt_monitor.plugins.system_resources",
    "mqtt_monitor.plugins.network_info",
    "mqtt_monitor.plugins.windows_system",
    "mqtt_monitor.plugins.linux_system",
    "mqtt_monitor.plugins.custom_command",
    "mqtt_monitor.plugins.registry",
    "mqtt_monitor.plugins.utils",
    "mqtt_monitor.plugins.base",
    "mqtt_monitor.config_handler",
    "mqtt_monitor.command_handler",
    "mqtt_monitor.message",
    "mqtt_monitor.win_service",
    "mqtt_monitor.pairing",
    "cryptography",
    "cryptography.hazmat.primitives",
    "cryptography.hazmat.primitives.asymmetric.ec",
    "cryptography.hazmat.primitives.serialization",
    "cryptography.hazmat.primitives.hashes",
    "cryptography.x509",
    "cryptography.x509.oid",
    "win32serviceutil",
    "win32service",
    "win32event",
    "win32api",
    "servicemanager",
]

SETUP_HIDDEN_IMPORTS = [
    "mqtt_monitor.installer_gui",
    "mqtt_monitor.pairing",
    "cryptography",
    "cryptography.hazmat.primitives",
    "cryptography.hazmat.primitives.asymmetric.ec",
    "cryptography.hazmat.primitives.serialization",
    "cryptography.hazmat.primitives.hashes",
    "cryptography.x509",
    "cryptography.x509.oid",
]


def run(cmd: list[str]) -> None:
    print(f"  > {' '.join(cmd)}")
    subprocess.run(cmd, check=True)


def _clean(*paths: Path) -> None:
    for p in paths:
        if p.is_dir():
            shutil.rmtree(p)
        elif p.is_file():
            p.unlink()


def _version() -> str:
    try:
        text = Path("mqtt_monitor/version.py").read_text()
        m = re.search(r'__version__\s*=\s*["\'](.+?)["\']', text)
        if m:
            return m.group(1)
    except Exception:
        pass
    return "0.0.0"


def main() -> None:
    dist = Path("dist")
    build = Path("build")
    _clean(dist, build)

    # --- Stage 1: monitor onedir (NOT onefile — required for services) ---
    print("Stage 1: Building monitor (onedir)...")
    monitor_args = [
        sys.executable, "-m", "PyInstaller",
        "--onedir",       # <-- critical; see module docstring
        "--noconsole",
        "--name", "mqtt-network-monitor",
        "--contents-directory", "_support",
    ]
    for mod in MONITOR_HIDDEN_IMPORTS:
        monitor_args += ["--hidden-import", mod]
    monitor_args.append("monitor_entry.py")
    run(monitor_args)

    monitor_dir = dist / "mqtt-network-monitor"
    monitor_exe = monitor_dir / "mqtt-network-monitor.exe"
    if not monitor_exe.exists():
        sys.exit(f"ERROR: Monitor build failed — {monitor_exe} not found")
    print(f"  Built: {monitor_dir}/ ({len(list(monitor_dir.rglob('*')))} files)")

    _clean(build)
    for spec in Path(".").glob("*.spec"):
        spec.unlink()

    # --- Stage 2: setup.exe (onefile, bundles entire monitor folder) ---
    version = _version()
    setup_name = f"mqtt-network-monitor-{version}-setup"
    print(f"Stage 2: Building {setup_name}.exe (bundling monitor folder)...")
    setup_args = [
        sys.executable, "-m", "PyInstaller",
        "--onefile",
        "--noconsole",
        "--uac-admin",
        "--name", setup_name,
        # Bundle the ENTIRE monitor folder (onedir layout) — installer extracts
        # it to install_dir at install time. The trailing path segment matters:
        # `--add-data SRC;DST` copies SRC's *contents* into DST (stripping SRC's
        # own name), so we must name the destination folder explicitly to keep
        # the onedir stub co-located with its _support/ sibling.
        "--add-data", f"{monitor_dir};bundled/mqtt-network-monitor",
    ]
    for mod in SETUP_HIDDEN_IMPORTS:
        setup_args += ["--hidden-import", mod]
    setup_args.append("setup_entry.py")
    run(setup_args)

    setup_exe = dist / f"{setup_name}.exe"
    if not setup_exe.exists():
        sys.exit(f"ERROR: Setup build failed — {setup_exe} not found")

    # Clean up the unbundled monitor dir so only setup_exe remains
    shutil.rmtree(monitor_dir)

    print()
    print("Build complete!")
    print(f"  {setup_exe}")
    print()
    print("Usage examples:")
    print(f"  GUI:     {setup_exe.name}")
    print(f"  Silent:  {setup_exe.name} --ha-host 10.0.0.8 --token MQTT-XXXX-XXXX")
    print(f"  Fleet:   {setup_exe.name} --ha-host 10.0.0.8 --fleet-key FLEET-... --device-id hostname")


if __name__ == "__main__":
    main()
