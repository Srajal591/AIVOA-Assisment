"""
Edit Interaction Tool
Allows modification of existing interaction records
"""
from datetime import datetime, date
from typing import Optional
from langchain_core.tools import tool
from app.core.database import SessionLocal
from app.models.interaction import Interaction


@tool
def edit_interaction(
    interaction_id: int,
    notes: Optional[str] = None,
    summary: Optional[str] = None,
    follow_up_date: Optional[str] = None,
    products_discussed: Optional[str] = None,
    meeting_type: Optional[str] = None,
    sentiment: Optional[str] = None,
) -> str:
    """
    Edit an existing HCP interaction record.

    Args:
        interaction_id: The ID of the interaction to modify
        notes: Updated meeting notes
        summary: Updated professional summary
        follow_up_date: New follow-up date (YYYY-MM-DD format)
        products_discussed: Updated products list (comma-separated)
        meeting_type: Updated meeting type
        sentiment: Updated sentiment (positive/neutral/negative)

    Returns:
        Confirmation message or error description
    """
    db = SessionLocal()
    try:
        # Find existing interaction
        interaction = db.query(Interaction).filter(
            Interaction.id == interaction_id
        ).first()

        if not interaction:
            return f"Interaction with ID {interaction_id} not found."

        # Update only provided fields
        if notes is not None:
            interaction.notes = notes
        if summary is not None:
            interaction.summary = summary
        if products_discussed is not None:
            interaction.products_discussed = products_discussed
        if meeting_type is not None:
            interaction.meeting_type = meeting_type
        if sentiment is not None:
            interaction.sentiment = sentiment
        if follow_up_date is not None:
            try:
                interaction.follow_up_date = datetime.strptime(
                    follow_up_date, "%Y-%m-%d"
                ).date()
            except ValueError:
                return f"Invalid date format for follow_up_date: {follow_up_date}. Use YYYY-MM-DD."

        db.commit()
        db.refresh(interaction)

        return (
            f"✅ Interaction #{interaction_id} updated successfully!\n\n"
            f"**Updated Fields:**\n"
            f"- Notes: {'Updated' if notes else 'Unchanged'}\n"
            f"- Summary: {'Updated' if summary else 'Unchanged'}\n"
            f"- Follow-up: {interaction.follow_up_date or 'Not set'}\n"
            f"- Products: {interaction.products_discussed or 'N/A'}\n"
            f"- Meeting Type: {interaction.meeting_type or 'N/A'}\n"
            f"- Sentiment: {interaction.sentiment or 'N/A'}"
        )

    except Exception as e:
        db.rollback()
        return f"Error updating interaction: {str(e)}"
    finally:
        db.close()
