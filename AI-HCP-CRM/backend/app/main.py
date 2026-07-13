"""
AI First CRM – HCP Interaction Module
FastAPI Application Entry Point
"""
from fastapi import FastAPI, Depends, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from typing import Optional
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db, create_tables, check_db_connection
from app.routers import hcp, interaction, chat
from app.services.interaction_service import InteractionService
from app.schemas.interaction import InteractionListResponse


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler - runs on startup and shutdown."""
    print(f"\n🚀 Starting {settings.APP_NAME} v{settings.VERSION}")
    print(f"🤖 AI Model: {settings.MODEL_NAME}")

    # Check DB connectivity
    db_ok = check_db_connection()
    if db_ok:
        print("✅ PostgreSQL connected")
        try:
            create_tables()
            print("✅ Database tables created/verified")
        except Exception as e:
            print(f"⚠️  Table creation warning: {e}")

        try:
            from app.utils.seed_data import seed_demo_data
            seed_demo_data()
            print("✅ Demo data ready")
        except Exception as e:
            print(f"ℹ️  Seed data: {e}")
    else:
        print("⚠️  PostgreSQL is NOT running on port 5432!")
        print("   → Start PostgreSQL, then restart uvicorn.")
        print("   → API will respond with 503 on database endpoints until DB is up.\n")

    yield

    print("👋 Shutting down CRM API...")


# ─── FastAPI App ─────────────────────────────────────────────────────

app = FastAPI(
    title=settings.APP_NAME,
    description="""
## AI First CRM – HCP Interaction Module

AI-powered CRM system for Medical Representatives.

### Features
- 🤖 **AI Chat** – LangGraph + Groq natural language interaction logging
- 👨‍⚕️ **HCP Management** – Doctor and hospital database
- 📊 **Interaction Tracking** – Complete meeting history
- 🎯 **Follow-up Intelligence** – AI-powered visit recommendations
    """,
    version=settings.VERSION,
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# ─── Middleware ──────────────────────────────────────────────────────

# CORS must be registered FIRST so even 500/503 responses carry CORS headers.
# allow_origins=["*"] with allow_credentials=False is correct for dev.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(GZipMiddleware, minimum_size=1000)


# ─── Global DB error handler ─────────────────────────────────────────

from sqlalchemy.exc import OperationalError as SAOperationalError

@app.exception_handler(SAOperationalError)
async def db_connection_error_handler(request, exc):
    """Return a clean 503 with CORS headers when PostgreSQL is unreachable."""
    return JSONResponse(
        status_code=503,
        content={
            "error": "Database unavailable",
            "detail": "PostgreSQL is not running. Start PostgreSQL on port 5432 and restart the API.",
            "docs": "See README.md → PostgreSQL Setup",
        },
    )


# ─── Routers ────────────────────────────────────────────────────────

app.include_router(chat.router)
app.include_router(interaction.router)
app.include_router(hcp.router)


# ─── Top-level /interactions route ───────────────────────────────────
# Separate from /interaction/{id} router to avoid route conflicts

@app.get("/interactions", response_model=InteractionListResponse, tags=["Interaction"])
def get_all_interactions_root(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    hcp_id: Optional[int] = Query(None),
    db: Session = Depends(get_db),
):
    """Get all interactions — top-level plural route, no conflict with /{id}."""
    return InteractionService.get_all_interactions(db, skip, limit, hcp_id)


# ─── Health endpoints ────────────────────────────────────────────────

@app.get("/", tags=["Health"])
def root():
    return {
        "app": settings.APP_NAME,
        "version": settings.VERSION,
        "status": "operational",
        "docs": "/docs",
        "ai_model": settings.MODEL_NAME,
    }


@app.get("/health", tags=["Health"])
def health_check():
    """Full health check including database status."""
    db_status = check_db_connection()
    return {
        "status": "healthy" if db_status else "degraded",
        "app": settings.APP_NAME,
        "version": settings.VERSION,
        "model": settings.MODEL_NAME,
        "database": "connected" if db_status else "DISCONNECTED — start PostgreSQL on port 5432",
    }
