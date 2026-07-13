"""
HCP (Healthcare Professional) ORM Model
Represents doctors/physicians in the CRM system
"""
from sqlalchemy import Column, Integer, String, DateTime, func
from app.core.database import Base


class HCP(Base):
    """Healthcare Professional database model."""
    __tablename__ = "hcp"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    doctor_name = Column(String(255), nullable=False, index=True)
    specialization = Column(String(255), nullable=True)
    hospital = Column(String(255), nullable=True, index=True)
    city = Column(String(100), nullable=True)
    email = Column(String(255), nullable=True, unique=True)
    phone = Column(String(20), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    def __repr__(self):
        return f"<HCP id={self.id} name={self.doctor_name} hospital={self.hospital}>"
