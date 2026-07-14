"""Corporate Intelligence API — standalone product.

Extracted from the Rasad platform: keeps the shared intelligence engine
(facebook analysis, reputation / risk / emotion / network engines, entity
resolution, news, X, AI) that Corporate Intelligence is built on, but exposes
ONLY the corporate + auth/tenancy endpoints.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import CORS_ORIGINS

app = FastAPI(title="Corporate Intelligence API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# corporate features (both routers share the /api/corporate prefix)
from app.routers import corporate as corporate_router  # noqa: E402
app.include_router(corporate_router.router)
from app.routers import corporate_intel as corporate_intel_router  # noqa: E402
app.include_router(corporate_intel_router.router)

# auth · tenancy · packages (login gating + per-client isolation + billing)
from app.routers import entitlements as entitlements_router  # noqa: E402
app.include_router(entitlements_router.router)
from app.routers import orgs as orgs_router  # noqa: E402
app.include_router(orgs_router.router)
from app.routers import workspace as workspace_router  # noqa: E402
app.include_router(workspace_router.router)


@app.get("/")
def root():
    return {"service": "corporate-intel-api", "status": "ok"}


@app.get("/health")
def health():
    return {"status": "ok"}
