"""
HCP Pydantic Schemas
Request/Response models for HCP endpoints
"""
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class HCPBase(BaseModel):
    """Shared HCP fields."""
    doctor_name: str
    specialization: Optional[str] = None
    hospital: Optional[str] = None
    city: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None


class HCPCreate(HCPBase):
    """Schema for creating a new HCP."""
    pass


class HCPUpdate(BaseModel):
    """Schema for updating an HCP - all fields optional."""
    doctor_name: Optional[str] = None
    specialization: Optional[str] = None
    hospital: Optional[str] = None
    city: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None


class HCPResponse(HCPBase):
    """Schema for HCP API responses."""
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class HCPListResponse(BaseModel):
    """Paginated HCP list response."""
    total: int
    items: list[HCPResponse]
