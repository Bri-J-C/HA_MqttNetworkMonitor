"""Pairing REST endpoints.

Two audiences:

* **Admin** endpoints (``POST /api/pair/token``, ``.../enrollment-key``,
  ``GET /api/pair/credentials``, ``DELETE /api/pair/credentials/{id}``)
  run behind HA Ingress like the rest of the UI.

* **Client** endpoint (``POST /api/pair/complete``) is the bootstrap call
  issued by monitor clients during install. It's the only endpoint that
  skips the ingress-path check (see ``server/auth.py``) because the caller
  is not an HA user — the pairing token itself is the bearer credential.
"""
from __future__ import annotations

import base64
import logging
import secrets
from typing import Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from server import ca
from server.api import state
from server.pairing import (
    PairingError,
    TokenConsumed,
    TokenExpired,
    TokenNotFound,
)

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/pair", tags=["pairing"])


# --- request/response shapes ---


class MintTokenRequest(BaseModel):
    ttl_minutes: int = Field(default=30, ge=1, le=1440)


class MintTokenResponse(BaseModel):
    token: str
    expires_in_seconds: int


class MintEnrollmentKeyRequest(BaseModel):
    window_minutes: int = Field(default=60, ge=1, le=1440)
    max_uses: int = Field(default=25, ge=1, le=10_000)


class MintEnrollmentKeyResponse(BaseModel):
    key: str
    expires_in_seconds: int
    max_uses: int


class CompletePairingRequest(BaseModel):
    credential: str = Field(..., description="One-shot token or fleet enrollment key")
    device_id: str = Field(..., min_length=1, max_length=64)
    csr_pem: str = Field(..., description="PEM-encoded CSR")
    device_name: str | None = None
    device_type: str | None = None


class CompletePairingResponse(BaseModel):
    certificate_pem: str
    ca_certificate_pem: str
    hmac_secret_b64: str
    broker_host: str
    broker_port: int
    device_id: str


# --- admin endpoints ---


@router.post("/token", response_model=MintTokenResponse)
def mint_one_shot_token(body: MintTokenRequest) -> MintTokenResponse:
    store = state.pairing_store
    if store is None:
        raise HTTPException(status_code=503, detail="pairing store not initialised")
    token = store.mint_one_shot(ttl_seconds=body.ttl_minutes * 60)
    return MintTokenResponse(token=token, expires_in_seconds=body.ttl_minutes * 60)


@router.post("/enrollment-key", response_model=MintEnrollmentKeyResponse)
def mint_enrollment_key(body: MintEnrollmentKeyRequest) -> MintEnrollmentKeyResponse:
    store = state.pairing_store
    if store is None:
        raise HTTPException(status_code=503, detail="pairing store not initialised")
    key = store.mint_enrollment_key(window_minutes=body.window_minutes, max_uses=body.max_uses)
    return MintEnrollmentKeyResponse(
        key=key,
        expires_in_seconds=body.window_minutes * 60,
        max_uses=body.max_uses,
    )


@router.get("/credentials")
def list_credentials() -> list[dict[str, Any]]:
    store = state.pairing_store
    if store is None:
        return []
    return store.list_active()


@router.delete("/credentials/{cred_id}")
def revoke_credential(cred_id: str) -> dict[str, str]:
    store = state.pairing_store
    if store is None:
        raise HTTPException(status_code=503, detail="pairing store not initialised")
    try:
        store.revoke(cred_id)
    except TokenNotFound:
        raise HTTPException(status_code=404, detail="credential not found")
    return {"status": "revoked"}


# --- client bootstrap endpoint (unauthenticated — token IS the auth) ---


@router.post("/complete", response_model=CompletePairingResponse)
def complete_pairing(body: CompletePairingRequest) -> CompletePairingResponse:
    store = state.pairing_store
    registry = state.registry
    broker = state.broker_manager
    if store is None or registry is None or broker is None:
        raise HTTPException(status_code=503, detail="pairing service not initialised")

    credential = body.credential.strip().upper()
    try:
        if credential.startswith("MQTT-"):
            store.consume_one_shot(credential)
        elif credential.startswith("FLEET-"):
            store.consume_enrollment_key(credential)
        else:
            raise HTTPException(status_code=400, detail="unrecognised credential format")
    except TokenNotFound:
        raise HTTPException(status_code=401, detail="unknown credential")
    except TokenConsumed:
        raise HTTPException(status_code=401, detail="credential already used")
    except TokenExpired:
        raise HTTPException(status_code=401, detail="credential expired")
    except PairingError as exc:
        raise HTTPException(status_code=401, detail=str(exc))

    # Don't let a client pair a device_id that's already in use with a
    # different cert — that would silently hijack the existing device's ACL.
    existing = registry.get_device(body.device_id)
    if existing is not None and existing.get("paired"):
        raise HTTPException(status_code=409, detail="device_id already paired — revoke first")

    try:
        cert_pem = ca.sign_csr(body.csr_pem.encode(), broker.data_dir, device_id=body.device_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    hmac_secret = secrets.token_bytes(32)
    hmac_secret_b64 = base64.b64encode(hmac_secret).decode()

    # Persist device + secret + paired flag so we can later reject re-pairing.
    registry.upsert_paired_device(
        device_id=body.device_id,
        hmac_secret_b64=hmac_secret_b64,
        device_name=body.device_name,
        device_type=body.device_type,
    )

    # Rebuild Mosquitto ACL so the new device's CN is allowed.
    broker.on_device_added(body.device_id)

    logger.info("Paired device %s (credential=%s)", body.device_id, credential)

    return CompletePairingResponse(
        certificate_pem=cert_pem.decode(),
        ca_certificate_pem=ca.get_ca_cert_pem(broker.data_dir).decode(),
        hmac_secret_b64=hmac_secret_b64,
        broker_host=state.broker_public_host or "localhost",
        broker_port=state.broker_public_port or 8883,
        device_id=body.device_id,
    )
