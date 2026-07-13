"""
Interaction Pydantic Schemas
Request/Response models for Interaction endpoints
"""
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, date


class InteractionBase(BaseModel):
    """Shared interaction fields."""
    hcp_id: int
    meeting_type: Optional[str] = None
    meeting_date: Optional[date] = None
    notes: Optional[str] = None
    summary: Optional[str] = None
    products_discussed: Optional[str] = None
    follow_up_date: Optional[date] = None
    sentiment: Optional[str] = None


class InteractionCreate(InteractionBase):
    """Schema for creating a new interaction."""
    pass


class InteractionUpdate(BaseModel):
    """Schema for updating an interaction - all fields optional."""
    hcp_id: Optional[int] = None
    meeting_type: Optional[str] = None
    meeting_date: Optional[date] = None
    notes: Optional[str] = None
    summary: Optional[str] = None
    products_discussed: Optional[str] = None
    follow_up_date: Optional[date] = None
    sentiment: Optional[str] = None


class InteractionResponse(InteractionBase):
    """Schema for Interaction API responses."""
    id: int
    created_at: datetime
    hcp_name: Optional[str] = None
    hospital: Optional[str] = None

    class Config:
        from_attributes = True


class InteractionListResponse(BaseModel):
    """Paginated interaction list response."""
    total: int
    items: List[InteractionResponse]


class InteractionWithHCP(InteractionResponse):
    """Interaction with full HCP details."""
    doctor_name: Optional[str] = None
    specialization: Optional[str] = None
    city: Optional[str] = None
