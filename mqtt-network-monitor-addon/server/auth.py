import os
import logging
from fastapi import Request
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)

PUBLIC_PATHS = ("/health",)

# Pairing complete is reachable without the HA Ingress header — the pairing
# token IS the bearer credential. Monitor clients hit this endpoint directly
# during install, before they have any other credential to present.
# The admin-facing pairing endpoints (/api/pair/token, enrollment-key, etc.)
# remain behind ingress so only HA users can mint credentials.
UNAUTHENTICATED_PATHS = ("/api/pair/complete",)


async def require_ingress(request: Request, call_next):
    """Middleware ensuring requests come through HA Ingress proxy.

    In dev mode (DEV_MODE=1), all requests are allowed.
    Health and non-API paths are always allowed.
    /api/pair/complete is explicitly exempt (pairing token is the auth).
    Other API paths require the X-Ingress-Path header.
    """
    path = request.url.path

    if any(path.startswith(p) for p in PUBLIC_PATHS):
        return await call_next(request)

    if os.environ.get("DEV_MODE") == "1":
        return await call_next(request)

    if not path.startswith("/api"):
        return await call_next(request)

    if any(path == p or path.startswith(p + "/") for p in UNAUTHENTICATED_PATHS):
        return await call_next(request)

    if not request.headers.get("X-Ingress-Path"):
        logger.warning(f"Blocked direct API access to {path}")
        return JSONResponse(
            status_code=403,
            content={"detail": "Direct API access not allowed. Use Home Assistant Ingress."},
        )

    return await call_next(request)
