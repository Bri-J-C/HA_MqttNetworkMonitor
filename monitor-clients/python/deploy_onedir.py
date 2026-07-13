"""Build ONLY the Stage-1 monitor onedir for a manual in-place laptop deploy.

Reuses MONITOR_HIDDEN_IMPORTS from build_windows.py so it never drifts from the
canonical build. Produces dist/mqtt-network-monitor/ (exe + _support/).
"""
import subprocess
import sys
from pathlib import Path

import build_windows as bw

dist = Path("dist") / "mqtt-network-monitor"
args = [
    sys.executable, "-m", "PyInstaller",
    "--onedir", "--noconsole", "--clean", "-y",
    "--name", "mqtt-network-monitor",
    "--contents-directory", "_support",
]
for mod in bw.MONITOR_HIDDEN_IMPORTS:
    args += ["--hidden-import", mod]
args.append("monitor_entry.py")

print("  >", " ".join(args))
subprocess.run(args, check=True)

exe = dist / "mqtt-network-monitor.exe"
if not exe.exists():
    sys.exit(f"ERROR: onedir build failed — {exe} not found")
print(f"ONEDIR BUILD OK: {dist} ({len(list(dist.rglob('*')))} files)")
