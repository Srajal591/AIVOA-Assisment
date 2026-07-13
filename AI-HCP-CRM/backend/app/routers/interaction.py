"""
Interaction Router
REST API endpoints for HCP Interaction management

IMPORTANT: Route ordering matters in FastAPI.
Static routes (/stats) MUST be declared before dynamic routes (/{id})
to prevent FastAPI from matching "stats" as an integer parameter.
"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional

from app.core.database import get_db
from app.services.interaction_service import InteractionService
from app.schemas.interaction import (
    InteractionCreate,
    InteractionUpdate,
    InteractionResponse,
    InteractionListResponse,
)

# Single router with /interaction prefix — all endpoints live here
router = APIRouter(prefix="/interaction", tags=["Interaction"])


# ── Static routes first (must come before /{id}) ─────────────────────

@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(get_db)):
    """
    Get dashboard statistics: total interactions, HCPs, sentiment breakdown,
    upcoming follow-ups, and 5 most recent interactions.
    """
    return InteractionService.get_dashboard_stats(db)


@router.get("/list", response_model=InteractionListResponse)
def get_all_interactions(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    hcp_id: Optional[int] = Query(None, description="Filter by HCP ID"),
    db: Session = Depends(get_db),
):
    """Get all interactions with optional HCP filter and pagination."""
    return InteractionService.get_all_interactions(db, skip, limit, hcp_id)


# ── Dynamic routes after static routes ───────────────────────────────

@router.get("/{interaction_id}", response_model=InteractionResponse)
def get_interaction(interaction_id: int, db: Session = Depends(get_db)):
    """Get a single interaction by ID."""
    return InteractionService.get_interaction_by_id(db, interaction_id)


@router.post("", response_model=InteractionResponse, status_code=201)
def create_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    """Create a new HCP interaction."""
    return InteractionService.create_interaction(db, data)


@router.put("/{interaction_id}", response_model=InteractionResponse)
def update_interaction(
    interaction_id: int,
    data: InteractionUpdate,
    db: Session = Depends(get_db),
):
    """Update an existing interaction."""
    return InteractionService.update_interaction(db, interaction_id, data)


@router.delete("/{interaction_id}")
def delete_interaction(interaction_id: int, db: Session = Depends(get_db)):
    """Delete an interaction."""
    return InteractionService.delete_interaction(db, interaction_id)
