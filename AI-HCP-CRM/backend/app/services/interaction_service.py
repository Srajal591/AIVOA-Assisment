"""
Interaction Service
Business logic layer for HCP interactions
"""
from sqlalchemy.orm import Session
from typing import List, Optional
from fastapi import HTTPException, status

from app.repository.database_queries import InteractionRepository, HCPRepository
from app.schemas.interaction import (
    InteractionCreate,
    InteractionUpdate,
    InteractionResponse,
    InteractionListResponse,
)
from app.models.interaction import Interaction


class InteractionService:
    """Service layer handling business logic for interactions."""

    @staticmethod
    def get_all_interactions(
        db: Session,
        skip: int = 0,
        limit: int = 50,
        hcp_id: Optional[int] = None,
    ) -> InteractionListResponse:
        """Retrieve paginated list of interactions."""
        interactions, total = InteractionRepository.get_all(db, skip, limit, hcp_id)

        items = []
        for interaction in interactions:
            item = InteractionResponse(
                id=interaction.id,
                hcp_id=interaction.hcp_id,
                meeting_type=interaction.meeting_type,
                meeting_date=interaction.meeting_date,
                notes=interaction.notes,
                summary=interaction.summary,
                products_discussed=interaction.products_discussed,
                follow_up_date=interaction.follow_up_date,
                sentiment=interaction.sentiment,
                created_at=interaction.created_at,
                hcp_name=interaction.hcp.doctor_name if interaction.hcp else None,
                hospital=interaction.hcp.hospital if interaction.hcp else None,
            )
            items.append(item)

        return InteractionListResponse(total=total, items=items)

    @staticmethod
    def get_interaction_by_id(db: Session, interaction_id: int) -> InteractionResponse:
        """Retrieve a single interaction by ID."""
        interaction = InteractionRepository.get_by_id(db, interaction_id)

        if not interaction:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Interaction with ID {interaction_id} not found",
            )

        return InteractionResponse(
            id=interaction.id,
            hcp_id=interaction.hcp_id,
            meeting_type=interaction.meeting_type,
            meeting_date=interaction.meeting_date,
            notes=interaction.notes,
            summary=interaction.summary,
            products_discussed=interaction.products_discussed,
            follow_up_date=interaction.follow_up_date,
            sentiment=interaction.sentiment,
            created_at=interaction.created_at,
            hcp_name=interaction.hcp.doctor_name if interaction.hcp else None,
            hospital=interaction.hcp.hospital if interaction.hcp else None,
        )

    @staticmethod
    def create_interaction(db: Session, data: InteractionCreate) -> InteractionResponse:
        """Create a new interaction, validate HCP exists."""
        # Validate HCP exists
        hcp = HCPRepository.get_by_id(db, data.hcp_id)
        if not hcp:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"HCP with ID {data.hcp_id} not found",
            )

        interaction = InteractionRepository.create(db, data)

        return InteractionResponse(
            id=interaction.id,
            hcp_id=interaction.hcp_id,
            meeting_type=interaction.meeting_type,
            meeting_date=interaction.meeting_date,
            notes=interaction.notes,
            summary=interaction.summary,
            products_discussed=interaction.products_discussed,
            follow_up_date=interaction.follow_up_date,
            sentiment=interaction.sentiment,
            created_at=interaction.created_at,
            hcp_name=hcp.doctor_name,
            hospital=hcp.hospital,
        )

    @staticmethod
    def update_interaction(
        db: Session,
        interaction_id: int,
        data: InteractionUpdate,
    ) -> InteractionResponse:
        """Update an existing interaction."""
        interaction = InteractionRepository.update(db, interaction_id, data)

        if not interaction:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Interaction {interaction_id} not found",
            )

        return InteractionResponse(
            id=interaction.id,
            hcp_id=interaction.hcp_id,
            meeting_type=interaction.meeting_type,
            meeting_date=interaction.meeting_date,
            notes=interaction.notes,
            summary=interaction.summary,
            products_discussed=interaction.products_discussed,
            follow_up_date=interaction.follow_up_date,
            sentiment=interaction.sentiment,
            created_at=interaction.created_at,
            hcp_name=interaction.hcp.doctor_name if interaction.hcp else None,
            hospital=interaction.hcp.hospital if interaction.hcp else None,
        )

    @staticmethod
    def delete_interaction(db: Session, interaction_id: int) -> dict:
        """Delete an interaction."""
        deleted = InteractionRepository.delete(db, interaction_id)
        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Interaction {interaction_id} not found",
            )
        return {"message": f"Interaction {interaction_id} deleted successfully"}

    @staticmethod
    def get_dashboard_stats(db: Session) -> dict:
        """Get aggregated dashboard statistics."""
        stats = InteractionRepository.get_dashboard_stats(db)

        # Format recent interactions for dashboard
        recent = []
        for interaction in stats["recent_interactions"]:
            recent.append({
                "id": interaction.id,
                "doctor_name": interaction.hcp.doctor_name if interaction.hcp else "Unknown",
                "hospital": interaction.hcp.hospital if interaction.hcp else "Unknown",
                "meeting_date": str(interaction.meeting_date) if interaction.meeting_date else None,
                "meeting_type": interaction.meeting_type,
                "sentiment": interaction.sentiment,
                "products_discussed": interaction.products_discussed,
            })

        stats["recent_interactions"] = recent
        return stats
