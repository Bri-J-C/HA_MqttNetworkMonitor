"""Linux/Ubuntu system plugin — apt updates, systemd services, firewall, kernel, load, swap."""

import subprocess

from mqtt_monitor.plugins.base import BasePlugin
from mqtt_monitor.plugins.utils import (
    RefreshThrottle,
    make_collector,
    run_command,
    run_command_int,
    run_command_tolerant,
)

COLLECTORS = {}
collector = make_collector(COLLECTORS)

_load_avg_cache = {"values": (0.0, 0.0, 0.0), "time": 0}


def _read_load_avg():
    import time as _time
    now = _time.time()
    if now - _load_avg_cache["time"] > 1:  # Cache for 1 second
        try:
            with open("/proc/loadavg") as f:
                parts = f.read().split()
            _load_avg_cache["values"] = (float(parts[0]), float(parts[1]), float(parts[2]))
            _load_avg_cache["time"] = now
        except Exception:
            pass
    return _load_avg_cache["values"]


@collector("pending_updates")
def _pending_updates():
    count = run_command_int("apt list --upgradable 2>/dev/null | grep -c upgradable")
    return {"value": count, "unit": "packages"}


@collector("security_updates")
def _security_updates():
    count = run_command_int("apt list --upgradable 2>/dev/null | grep -i security | wc -l")
    return {"value": count, "unit": "packages"}


@collector("failed_services")
def _failed_services():
    count = run_command_int("systemctl --failed --no-legend --no-pager | wc -l")
    return {"value": count, "unit": "services"}


@collector("running_services")
def _running_services():
    count = run_command_int(
        "systemctl list-units --type=service --state=running --no-legend --no-pager | wc -l"
    )
    return {"value": count, "unit": "services"}


@collector("logged_in_users")
def _logged_in_users():
    count = run_command_int("who | wc -l")
    return {"value": count, "unit": "users"}


@collector("docker_running")
def _docker_running():
    count = run_command_int("docker ps -q 2>/dev/null | wc -l")
    return {"value": count, "unit": "containers"}


@collector("docker_total")
def _docker_total():
    count = run_command_int("docker ps -aq 2>/dev/null | wc -l")
    return {"value": count, "unit": "containers"}


@collector("ufw_status")
def _ufw_status():
    output = run_command_tolerant("ufw status 2>/dev/null | head -1")
    if output is None or output == "":
        return {"value": "not installed", "unit": ""}
    lower = output.lower()
    if "inactive" in lower:
        return {"value": "inactive", "unit": ""}
    if "active" in lower:
        return {"value": "active", "unit": ""}
    return {"value": "not installed", "unit": ""}


@collector("kernel_version")
def _kernel_version():
    try:
        proc = subprocess.run(
            ["uname", "-r"], capture_output=True, text=True, timeout=5
        )
        value = proc.stdout.strip() if proc.returncode == 0 else None
        return {"value": value, "unit": ""}
    except Exception:
        return {"value": None, "unit": ""}


@collector("last_boot")
def _last_boot():
    val = run_command("who -b | awk '{print $3, $4}'")
    return {"value": val, "unit": ""}


@collector("open_ports")
def _open_ports():
    count = run_command_int("ss -tuln | grep LISTEN | wc -l")
    return {"value": count, "unit": "ports"}


@collector("load_1m")
def _load_1m():
    return {"value": _read_load_avg()[0], "unit": ""}


@collector("load_5m")
def _load_5m():
    return {"value": _read_load_avg()[1], "unit": ""}


@collector("load_15m")
def _load_15m():
    return {"value": _read_load_avg()[2], "unit": ""}


@collector("swap_usage")
def _swap_usage():
    try:
        total = used = free = 0
        with open("/proc/meminfo") as f:
            for line in f:
                if line.startswith("SwapTotal:"):
                    total = int(line.split()[1])
                elif line.startswith("SwapFree:"):
                    free = int(line.split()[1])
        if total == 0:
            return {"value": 0.0, "unit": "%"}
        used = total - free
        return {"value": round(used / total * 100, 1), "unit": "%"}
    except Exception:
        return {"value": None, "unit": "%"}


class LinuxSystemPlugin(BasePlugin):
    name = "linux_system"
    default_interval = 300  # 5 minutes

    # Immutable at runtime (a change implies a reboot, which restarts the client)
    # — collect once and cache forever.
    _STATIC_ATTRIBUTES = frozenset(["kernel_version", "last_boot"])
    static_attributes = frozenset(_STATIC_ATTRIBUTES)

    # Shell out but change slowly — cap the subprocess to at most once per TTL
    # seconds so a fast collection interval can't hammer apt/systemctl/docker/ss.
    # (At intervals >= the TTL this is a no-op; it only bites sub-TTL intervals.)
    # Not listed here (load_*, swap_usage) are in-process /proc reads — always fresh.
    _THROTTLED_ATTRIBUTES = {
        "pending_updates": 3600,   # apt — slow, changes hourly at most
        "security_updates": 3600,  # apt
        "ufw_status": 300,         # firewall config — rare
        "failed_services": 30,
        "running_services": 30,
        "docker_running": 30,
        "docker_total": 30,
        "logged_in_users": 30,
        "open_ports": 60,
    }

    def __init__(self, config):
        super().__init__(config)
        self.requested_attributes = config.get("attributes", list(COLLECTORS.keys()))
        self.monitored_services = config.get("services", [])
        self._static_cache: dict = {}
        self._throttle = RefreshThrottle()

    def collect(self):
        result = {}
        for attr in self.requested_attributes:
            if attr in self._STATIC_ATTRIBUTES and attr in self._static_cache:
                result[attr] = self._static_cache[attr]
                continue
            func = COLLECTORS.get(attr)
            if func:
                try:
                    if attr in self._THROTTLED_ATTRIBUTES:
                        val = self._throttle.get(attr, func, self._THROTTLED_ATTRIBUTES[attr])
                    else:
                        val = func()
                    if attr in self._STATIC_ATTRIBUTES:
                        self._static_cache[attr] = val
                    result[attr] = val
                except Exception:
                    result[attr] = {"value": None, "unit": ""}

        # Add monitored service statuses
        for service in self.monitored_services:
            result[f"service_{service}"] = self._check_service(service)

        return result

    @staticmethod
    def _check_service(service_name):
        """Check if a systemd service is active."""
        try:
            proc = subprocess.run(
                ["systemctl", "is-active", service_name],
                capture_output=True, text=True, timeout=5
            )
            status = proc.stdout.strip()
            return {"value": status, "unit": ""}
        except Exception:
            return {"value": "unknown", "unit": ""}
