"""System resources plugin — CPU, memory, disk, temperature, uptime."""

import sys
import time

import psutil

from mqtt_monitor.plugins.base import BasePlugin
from mqtt_monitor.plugins.utils import make_collector

COLLECTORS = {}
collector = make_collector(COLLECTORS)


class SystemResourcesPlugin(BasePlugin):
    name = "system_resources"
    default_interval = 30

    def __init__(self, config):
        super().__init__(config)
        self.requested_attributes = config.get("attributes", list(COLLECTORS.keys()))
        # Blocking warm-up so subsequent interval=0 calls return meaningful values
        psutil.cpu_percent(interval=0.1)

    def collect(self) -> dict:
        result = {}
        for attr in self.requested_attributes:
            func = COLLECTORS.get(attr)
            if func:
                result[attr] = func()
        return result

    @staticmethod
    @collector("cpu_usage")
    def _cpu_usage():
        # psutil.cpu_percent(interval=0) is in-process and instant (deltas since
        # the previous call — warmed up in __init__). Never shell out here: a
        # per-cycle PowerShell/wmic subprocess adds ~1.5s and, since collection
        # runs synchronously in the timer thread, floors the collection interval.
        return {"value": psutil.cpu_percent(interval=0), "unit": "%"}

    @staticmethod
    @collector("memory_usage")
    def _memory_usage():
        return {"value": psutil.virtual_memory().percent, "unit": "%"}

    @staticmethod
    @collector("disk_usage")
    def _disk_usage():
        path = "C:\\" if sys.platform == "win32" else "/"
        return {"value": psutil.disk_usage(path).percent, "unit": "%"}

    @staticmethod
    @collector("uptime")
    def _uptime():
        return {"value": int(time.time() - psutil.boot_time()), "unit": "s"}

    @staticmethod
    @collector("cpu_temp")
    def _cpu_temp():
        try:
            temps = psutil.sensors_temperatures()
            for sensor_readings in temps.values():
                if sensor_readings:
                    return {"value": sensor_readings[0].current, "unit": "°C"}
            return {"value": None, "unit": "°C"}
        except (AttributeError, OSError):
            return {"value": None, "unit": "°C"}
