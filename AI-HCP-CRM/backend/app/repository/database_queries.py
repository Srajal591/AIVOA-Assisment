"""
Database Query Repository
Centralizes all database operations following Repository Pattern
"""
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func, desc
from typing import List, Optional
from datetime import date

from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.schemas.interaction import InteractionCreate, InteractionUpdate
from app.schemas.hcp import HCPCreate, HCPUpdate


# ─── HCP Queries ────────────────────────────────────────────────────

class HCPRepository:
    """Repository for HCP database operations."""

    @staticmethod
    def get_all(db: Session, skip: int = 0, limit: int = 100) -> tuple[List[HCP], int]:
        """Get all HCPs with pagination."""
        total = db.query(func.count(HCP.id)).scalar()
        items = db.query(HCP).offset(skip).limit(limit).all()
        return items, total

    @staticmethod
    def get_by_id(db: Session, hcp_id: int) -> Optional[HCP]:
        """Get HCP by primary key."""
        return db.query(HCP).filter(HCP.id == hcp_id).first()

    @staticmethod
    def search(db: Session, query: str) -> List[HCP]:
        """Search HCPs by name, hospital, or specialization."""
        return db.query(HCP).filter(
            HCP.doctor_name.ilike(f"%{query}%") |
            HCP.hospital.ilike(f"%{query}%") |
            HCP.specialization.ilike(f"%{query}%")
        ).limit(20).all()

    @staticmethod
    def create(db: Session, hcp_data: HCPCreate) -> HCP:
        """Create a new HCP record."""
        hcp = HCP(**hcp_data.model_dump())
        db.add(hcp)
        db.commit()
        db.refresh(hcp)
        return hcp

    @staticmethod
    def update(db: Session, hcp_id: int, hcp_data: HCPUpdate) -> Optional[HCP]:
        """Update an HCP record."""
        hcp = db.query(HCP).filter(HCP.id == hcp_id).first()
        if not hcp:
            return None
        for field, value in hcp_data.model_dump(exclude_none=True).items():
            setattr(hcp, field, value)
        db.commit()
        db.refresh(hcp)
        return hcp

    @staticmethod
    def delete(db: Session, hcp_id: int) -> bool:
        """Delete an HCP record."""
        hcp = db.query(HCP).filter(HCP.id == hcp_id).first()
        if not hcp:
            return False
        db.delete(hcp)
        db.commit()
        return True


# ─── Interaction Queries ─────────────────────────────────────────────

class InteractionRepository:
    """Repository for Interaction database operations."""

    @staticmethod
    def get_all(
        db: Session,
        skip: int = 0,
        limit: int = 50,
        hcp_id: Optional[int] = None,
    ) -> tuple[List[Interaction], int]:
        """Get all interactions with optional HCP filter."""
        query = db.query(Interaction).options(joinedload(Interaction.hcp))

        if hcp_id:
            query = query.filter(Interaction.hcp_id == hcp_id)

        total = query.count()
        items = query.order_by(desc(Interaction.created_at)).offset(skip).limit(limit).all()
        return items, total

    @staticmethod
    def get_by_id(db: Session, interaction_id: int) -> Optional[Interaction]:
        """Get interaction by ID with HCP details."""
        return (
            db.query(Interaction)
            .options(joinedload(Interaction.hcp))
            .filter(Interaction.id == interaction_id)
            .first()
        )

    @staticmethod
    def create(db: Session, data: InteractionCreate) -> Interaction:
        """Create a new interaction."""
        interaction = Interaction(**data.model_dump())
        db.add(interaction)
        db.commit()
        db.refresh(interaction)
        return interaction

    @staticmethod
    def update(
        db: Session,
        interaction_id: int,
        data: InteractionUpdate,
    ) -> Optional[Interaction]:
        """Update an existing interaction."""
        interaction = db.query(Interaction).filter(
            Interaction.id == interaction_id
        ).first()

        if not interaction:
            return None

        for field, value in data.model_dump(exclude_none=True).items():
            setattr(interaction, field, value)

        db.commit()
        db.refresh(interaction)
        return interaction

    @staticmethod
    def delete(db: Session, interaction_id: int) -> bool:
        """Delete an interaction."""
        interaction = db.query(Interaction).filter(
            Interaction.id == interaction_id
        ).first()
        if not interaction:
            return False
        db.delete(interaction)
        db.commit()
        return True

    @staticmethod
    def get_dashboard_stats(db: Session) -> dict:
        """Get aggregated stats for dashboard."""
        total_interactions = db.query(func.count(Interaction.id)).scalar()
        total_hcps = db.query(func.count(HCP.id)).scalar()

        # Sentiment breakdown
        positive = db.query(func.count(Interaction.id)).filter(
            Interaction.sentiment == "positive"
        ).scalar()
        negative = db.query(func.count(Interaction.id)).filter(
            Interaction.sentiment == "negative"
        ).scalar()

        # Upcoming follow-ups
        today = date.today()
        upcoming_followups = db.query(func.count(Interaction.id)).filter(
            Interaction.follow_up_date >= today
        ).scalar()

        # Recent interactions
        recent = (
            db.query(Interaction)
            .options(joinedload(Interaction.hcp))
            .order_by(desc(Interaction.created_at))
            .limit(5)
            .all()
        )

        return {
            "total_interactions": total_interactions or 0,
            "total_hcps": total_hcps or 0,
            "positive_sentiment": positive or 0,
            "negative_sentiment": negative or 0,
            "upcoming_followups": upcoming_followups or 0,
            "recent_interactions": recent,
        }
