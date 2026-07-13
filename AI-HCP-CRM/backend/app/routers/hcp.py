"""
HCP Router
REST API endpoints for Healthcare Professional management
"""
from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import Optional

from app.core.database import get_db
from app.repository.database_queries import HCPRepository
from app.schemas.hcp import HCPCreate, HCPUpdate, HCPResponse, HCPListResponse

router = APIRouter(prefix="/hcp", tags=["HCP"])


@router.get("", response_model=HCPListResponse)
def get_all_hcps(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    search: Optional[str] = Query(None, description="Search by name, hospital, or specialization"),
    db: Session = Depends(get_db),
):
    """Get all HCPs with optional search and pagination."""
    if search:
        items = HCPRepository.search(db, search)
        return HCPListResponse(total=len(items), items=items)

    items, total = HCPRepository.get_all(db, skip, limit)
    return HCPListResponse(total=total, items=items)


@router.get("/{hcp_id}", response_model=HCPResponse)
def get_hcp(hcp_id: int, db: Session = Depends(get_db)):
    """Get a single HCP by ID."""
    hcp = HCPRepository.get_by_id(db, hcp_id)
    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")
    return hcp


@router.post("", response_model=HCPResponse, status_code=201)
def create_hcp(data: HCPCreate, db: Session = Depends(get_db)):
    """Create a new HCP record."""
    return HCPRepository.create(db, data)


@router.put("/{hcp_id}", response_model=HCPResponse)
def update_hcp(hcp_id: int, data: HCPUpdate, db: Session = Depends(get_db)):
    """Update an existing HCP."""
    hcp = HCPRepository.update(db, hcp_id, data)
    if not hcp:
        raise HTTPException(status_code=404, detail="HCP not found")
    return hcp


@router.delete("/{hcp_id}")
def delete_hcp(hcp_id: int, db: Session = Depends(get_db)):
    """Delete an HCP record."""
    deleted = HCPRepository.delete(db, hcp_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="HCP not found")
    return {"message": f"HCP {hcp_id} deleted successfully"}
