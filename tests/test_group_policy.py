"""End-to-end tests for group policy functions.

Tests the full data path: API save → persistence → cascade to devices.
Run against a live addon instance.

Usage:
    python tests/test_group_policy.py [addon_url]

Default addon_url: http://172.30.33.6:8100 (via HA SSH)
"""

import sys
import json
import time
import subprocess

ADDON_URL = "http://172.30.33.6:8100"
SSH_HOST = "root@10.0.0.8"

# Test group and device
TEST_GROUP = "test_group_e2e"
TEST_DEVICE = None  # Will be auto-detected from existing devices


def ssh_curl(method, path, data=None):
    """Execute a curl command on the HA machine via SSH."""
    url = f"{ADDON_URL}{path}"
    cmd = f'curl -s -X {method} -H "Content-Type: application/json"'
    if data:
        cmd += f" -d '{json.dumps(data)}'"
    cmd += f" {url}"
    result = subprocess.run(
        ["ssh", SSH_HOST, cmd],
        capture_output=True, text=True, timeout=15
    )
    if result.returncode != 0:
        raise Exception(f"SSH failed: {result.stderr}")
    try:
        return json.loads(result.stdout)
    except json.JSONDecodeError:
        return result.stdout.strip()


def api(method, path, data=None):
    return ssh_curl(method, path, data)


class TestResult:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.errors = []

    def ok(self, name):
        self.passed += 1
        print(f"  ✓ {name}")

    def fail(self, name, expected, got):
        self.failed += 1
        self.errors.append((name, expected, got))
        print(f"  ✗ {name}")
        print(f"    Expected: {expected}")
        print(f"    Got:      {got}")

    def check(self, name, expected, got):
        if expected == got:
            self.ok(name)
        else:
            self.fail(name, expected, got)

    def check_in(self, name, value, collection):
        if value in collection:
            self.ok(name)
        else:
            self.fail(name, f"{value} in {collection}", f"{value} not found")

    def check_not_in(self, name, value, collection):
        if value not in collection:
            self.ok(name)
        else:
            self.fail(name, f"{value} not in collection", f"{value} found")

    def check_true(self, name, value):
        if value:
            self.ok(name)
        else:
            self.fail(name, "truthy", value)

    def summary(self):
        total = self.passed + self.failed
        print(f"\n{'='*50}")
        print(f"Results: {self.passed}/{total} passed, {self.failed} failed")
        if self.errors:
            print(f"\nFailed tests:")
            for name, expected, got in self.errors:
                print(f"  - {name}")
        print(f"{'='*50}")
        return self.failed == 0


def setup(r):
    """Create test group with a real device."""
    global TEST_DEVICE
    print("\n--- Setup ---")

    # Find an existing device
    devices = api("GET", "/api/devices")
    if not devices:
        print("ERROR: No devices found. Need at least one device to test.")
        sys.exit(1)
    TEST_DEVICE = list(devices.keys())[0]
    print(f"  Using device: {TEST_DEVICE}")

    # Delete test group if exists
    try:
        api("DELETE", f"/api/groups/{TEST_GROUP}")
    except Exception:
        pass

    # Create fresh test group
    result = api("POST", "/api/groups", {
        "id": TEST_GROUP,
        "name": "E2E Test Group",
        "device_ids": [TEST_DEVICE],
    })
    r.check_true("Create test group", result and result.get("id") == TEST_GROUP)


def test_thresholds(r):
    """Test warning threshold save and cascade."""
    print("\n--- Thresholds ---")

    # Set threshold on group
    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "thresholds": {"cpu_usage": {"op": ">", "value": 85}}
    })
    r.check("Save threshold to group",
            {"op": ">", "value": 85},
            result.get("thresholds", {}).get("cpu_usage"))

    # Verify group persists
    groups = api("GET", "/api/groups")
    r.check("Threshold persisted in group",
            {"op": ">", "value": 85},
            groups[TEST_GROUP]["thresholds"].get("cpu_usage"))

    # Verify cascade to device effective settings
    effective = api("GET", f"/api/devices/{TEST_DEVICE}/effective-settings")
    r.check("Threshold cascades to effective settings",
            {"op": ">", "value": 85},
            effective.get("thresholds", {}).get("cpu_usage"))

    # Clear threshold and verify
    result = api("PUT", f"/api/groups/{TEST_GROUP}", {"thresholds": {}})
    r.check("Clear threshold", {}, result.get("thresholds"))
    time.sleep(1)


def test_crit_thresholds(r):
    """Test critical threshold save and cascade."""
    print("\n--- Critical Thresholds ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "crit_thresholds": {"memory_usage": {"op": ">", "value": 95}}
    })
    r.check("Save crit threshold to group",
            {"op": ">", "value": 95},
            result.get("crit_thresholds", {}).get("memory_usage"))

    effective = api("GET", f"/api/devices/{TEST_DEVICE}/effective-settings")
    r.check("Crit threshold cascades to effective settings",
            {"op": ">", "value": 95},
            effective.get("crit_thresholds", {}).get("memory_usage"))

    api("PUT", f"/api/groups/{TEST_GROUP}", {"crit_thresholds": {}})


def test_transforms(r):
    """Test attribute transform save and cascade."""
    print("\n--- Transforms ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "attribute_transforms": {"uptime": "duration"}
    })
    r.check("Save transform to group", "duration",
            result.get("attribute_transforms", {}).get("uptime"))

    # Check device API returns merged transform
    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    r.check("Transform cascades to device API", "duration",
            device.get("attribute_transforms", {}).get("uptime"))

    api("PUT", f"/api/groups/{TEST_GROUP}", {"attribute_transforms": {}})


def test_hidden_attributes(r):
    """Test hiding attributes at group level."""
    print("\n--- Hidden Attributes ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "hidden_attributes": ["test_attr_1", "test_attr_2"]
    })
    r.check("Save hidden_attributes to group",
            ["test_attr_1", "test_attr_2"],
            result.get("hidden_attributes"))

    # Check device API returns merged hidden list
    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    hidden = device.get("hidden_attributes", [])
    r.check_in("Hidden attr cascades to device (1)", "test_attr_1", hidden)
    r.check_in("Hidden attr cascades to device (2)", "test_attr_2", hidden)

    api("PUT", f"/api/groups/{TEST_GROUP}", {"hidden_attributes": []})

    # Verify cleared
    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    hidden = device.get("hidden_attributes", [])
    r.check_not_in("Hidden attr cleared from device", "test_attr_1", hidden)


def test_card_attributes(r):
    """Test pinning attributes at group level."""
    print("\n--- Card Attributes (Pinning) ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "card_attributes": ["cpu_usage", "memory_usage"]
    })
    r.check("Save card_attributes to group",
            ["cpu_usage", "memory_usage"],
            result.get("card_attributes"))

    # Check device API — should show group pins if device has no own pins
    # First clear device-level pins
    api("PUT", f"/api/devices/{TEST_DEVICE}/settings", {"card_attributes": []})
    time.sleep(1)

    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    r.check("Card attributes cascade to device",
            ["cpu_usage", "memory_usage"],
            device.get("card_attributes"))

    api("PUT", f"/api/groups/{TEST_GROUP}", {"card_attributes": []})


def test_hidden_commands(r):
    """Test hiding commands at group level."""
    print("\n--- Hidden Commands ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "hidden_commands": ["reboot", "shutdown"]
    })
    r.check("Save hidden_commands to group",
            ["reboot", "shutdown"],
            result.get("hidden_commands"))

    # Verify persisted
    groups = api("GET", "/api/groups")
    r.check("Hidden commands persisted",
            ["reboot", "shutdown"],
            groups[TEST_GROUP].get("hidden_commands"))

    api("PUT", f"/api/groups/{TEST_GROUP}", {"hidden_commands": []})


def test_custom_sensors(r):
    """Test custom sensor save and config push."""
    print("\n--- Custom Sensors ---")

    sensor_data = {
        "custom_sensors": {
            "test_sensor": {
                "command": "echo 42",
                "interval": 30,
                "unit": "count"
            }
        }
    }
    result = api("PUT", f"/api/groups/{TEST_GROUP}", sensor_data)
    saved = result.get("custom_sensors", {}).get("test_sensor", {})
    r.check("Save custom sensor command", "echo 42", saved.get("command"))
    r.check("Save custom sensor interval", 30, saved.get("interval"))
    r.check("Save custom sensor unit", "count", saved.get("unit"))

    # Verify no wrapper objects
    r.check_true("No 'sensor' wrapper in saved data", "sensor" not in saved)
    r.check_true("No 'oldKey' in saved data", "oldKey" not in saved)

    api("PUT", f"/api/groups/{TEST_GROUP}", {"custom_sensors": {}})


def test_custom_commands(r):
    """Test custom command save."""
    print("\n--- Custom Commands ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "custom_commands": {"test_cmd": "echo hello"}
    })
    r.check("Save custom command", "echo hello",
            result.get("custom_commands", {}).get("test_cmd"))

    api("PUT", f"/api/groups/{TEST_GROUP}", {"custom_commands": {}})


def test_interval(r):
    """Test collection interval save."""
    print("\n--- Collection Interval ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {"interval": 15})
    r.check("Save interval to group", 15, result.get("interval"))

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {"interval": None})
    r.check("Clear interval", None, result.get("interval"))


def test_name_rename(r):
    """Test group rename."""
    print("\n--- Group Rename ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {"name": "Renamed Test"})
    r.check("Rename group", "Renamed Test", result.get("name"))

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {"name": "E2E Test Group"})
    r.check("Rename back", "E2E Test Group", result.get("name"))


def test_device_membership(r):
    """Test adding/removing devices from group."""
    print("\n--- Device Membership ---")

    # Verify device is in group
    groups = api("GET", "/api/groups")
    r.check_in("Device in group", TEST_DEVICE,
               groups[TEST_GROUP].get("device_ids", []))

    # Verify device has group_policy set
    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    r.check("Device group_policy set", TEST_GROUP, device.get("group_policy"))

    # Remove device from group
    result = api("PUT", f"/api/groups/{TEST_GROUP}", {"device_ids": []})
    r.check("Remove device from group", [], result.get("device_ids"))

    # Verify device group_policy cleared
    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    r.check("Device group_policy cleared", None, device.get("group_policy"))

    # Add back
    api("PUT", f"/api/groups/{TEST_GROUP}", {"device_ids": [TEST_DEVICE]})


def test_allowlist_rejects_unknown(r):
    """Test that unknown fields are silently ignored."""
    print("\n--- Allowlist ---")

    result = api("PUT", f"/api/groups/{TEST_GROUP}", {
        "name": "E2E Test Group",
        "bogus_field": "should_be_ignored",
        "another_fake": 123,
    })
    r.check_true("Unknown fields rejected (bogus_field)", "bogus_field" not in result)
    r.check_true("Unknown fields rejected (another_fake)", "another_fake" not in result)


def test_full_cascade(r):
    """Test multiple settings together cascade correctly."""
    print("\n--- Full Cascade ---")

    # Set everything at once — use memory_usage for threshold test
    # (cpu_usage has a device-level override that would mask the group value)
    api("PUT", f"/api/groups/{TEST_GROUP}", {
        "thresholds": {"memory_usage": {"op": ">", "value": 50}},
        "crit_thresholds": {"cpu_usage": {"op": ">", "value": 95}},
        "attribute_transforms": {"uptime": "duration"},
        "hidden_attributes": ["test_hidden"],
        "card_attributes": ["cpu_usage"],
        "hidden_commands": ["dangerous_cmd"],
    })

    # Clear device-level overrides
    api("PUT", f"/api/devices/{TEST_DEVICE}/settings", {
        "card_attributes": [],
        "hidden_attributes": [],
        "attribute_transforms": {},
    })
    time.sleep(1)

    # Check device gets everything
    device = api("GET", f"/api/devices/{TEST_DEVICE}")
    r.check_in("Cascade: hidden_attributes", "test_hidden",
               device.get("hidden_attributes", []))
    r.check("Cascade: card_attributes", ["cpu_usage"],
            device.get("card_attributes"))
    r.check("Cascade: transform", "duration",
            device.get("attribute_transforms", {}).get("uptime"))

    effective = api("GET", f"/api/devices/{TEST_DEVICE}/effective-settings")
    # cpu_usage may be overridden by device-level threshold_overrides
    # Check memory_usage which was set in this test and has no device override
    r.check("Cascade: threshold (memory_usage via group)",
            {"op": ">", "value": 50},
            effective.get("thresholds", {}).get("memory_usage"))
    r.check("Cascade: crit_threshold",
            {"op": ">", "value": 95},
            effective.get("crit_thresholds", {}).get("cpu_usage"))

    # Clean up
    api("PUT", f"/api/groups/{TEST_GROUP}", {
        "thresholds": {},
        "crit_thresholds": {},
        "attribute_transforms": {},
        "hidden_attributes": [],
        "card_attributes": [],
        "hidden_commands": [],
    })


def cleanup(r):
    """Remove test group."""
    print("\n--- Cleanup ---")
    try:
        api("DELETE", f"/api/groups/{TEST_GROUP}")
        r.ok("Deleted test group")
    except Exception as e:
        r.fail("Delete test group", "success", str(e))


def main():
    if len(sys.argv) > 1:
        global ADDON_URL
        ADDON_URL = sys.argv[1]

    print("Group Policy E2E Test Suite")
    print(f"Addon: {ADDON_URL} via {SSH_HOST}")

    r = TestResult()

    setup(r)
    test_thresholds(r)
    test_crit_thresholds(r)
    test_transforms(r)
    test_hidden_attributes(r)
    test_card_attributes(r)
    test_hidden_commands(r)
    test_custom_sensors(r)
    test_custom_commands(r)
    test_interval(r)
    test_name_rename(r)
    test_device_membership(r)
    test_allowlist_rejects_unknown(r)
    test_full_cascade(r)
    cleanup(r)

    success = r.summary()
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
