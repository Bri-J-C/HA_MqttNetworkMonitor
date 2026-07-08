"""Shared application state for API route modules.

These globals are set once at startup via init_app() in routes.py and then
accessed by the individual route sub-modules.
"""

registry = None
topology = None
command_sender = None
mqtt_handler = None
tag_registry = None
settings_manager = None
ha_entity_manager = None

# Pairing flow globals (Phase 1 secure rewrite).
pairing_store = None
broker_manager = None
broker_public_host: str | None = None
broker_public_port: int | None = None
