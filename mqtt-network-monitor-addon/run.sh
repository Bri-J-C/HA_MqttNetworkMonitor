#!/usr/bin/with-contenv bashio
set -e

export LOG_LEVEL=$(bashio::config 'log_level')
# Development bypass: if DEV_MODE=1 the ingress auth middleware lets any
# request through. Toggled via the addon option (default false). Useful for
# ad-hoc testing of the admin pairing endpoints from a LAN host; production
# deployments should leave this off and mint tokens from the addon UI.
export DEV_MODE=$(bashio::config 'dev_mode' 'false')
if [ "$DEV_MODE" = "true" ]; then export DEV_MODE=1; else export DEV_MODE=0; fi
export BROKER_PUBLIC_HOST=$(bashio::config 'broker_public_host')
# External port as exposed by HA's docker-proxy (maps to 8883 inside the container).
# Must stay in sync with the ports: mapping in config.yaml.
export BROKER_PUBLIC_PORT=9883
export DATA_DIR="/data"
export PORT=8100

bashio::log.info "Starting MQTT Network Monitor (secure)..."
bashio::log.info "Public broker host (for clients): ${BROKER_PUBLIC_HOST}:${BROKER_PUBLIC_PORT}"

cd /app

# --- Bootstrap CA + server cert + ACL/config, INCLUDING existing paired
# devices (registry is loaded here so ACL contains every paired device
# from the start — otherwise Mosquitto starts with an empty ACL and kicks
# every reconnecting client until SIGHUP lands).
python3 -u -c "
from pathlib import Path
from server.broker_manager import BrokerManager
from server.device_registry import DeviceRegistry
from server.storage.store import Storage
data = Path('/data')
storage = Storage(data)
registry = DeviceRegistry(storage)
b = BrokerManager(data, broker_hostnames=['localhost', '127.0.0.1', '${BROKER_PUBLIC_HOST}', 'mqtt-monitor-server'])
b.attach_registry(registry)
b.bootstrap()
print(f'[run.sh] CA + broker config ready ({len(registry.get_all_devices())} paired device(s) in ACL)')
"

# --- Launch Mosquitto in the background (writes pidfile so SIGHUP works
# when we regenerate ACL on new pairings).
mosquitto -c /data/mosquitto/mosquitto.conf -d -v
# Record the pid for BrokerManager.reload()
sleep 0.3
pgrep -f "mosquitto -c /data/mosquitto/mosquitto.conf" | head -1 > /data/mosquitto/mosquitto.pid || true
bashio::log.info "Mosquitto started (pid $(cat /data/mosquitto/mosquitto.pid 2>/dev/null || echo '?'))"

# --- Hand off to FastAPI. When FastAPI exits the container exits (the
# HA Supervisor restarts us on failure), so Mosquitto dying alongside
# is fine.
exec python3 -u -m server.main
