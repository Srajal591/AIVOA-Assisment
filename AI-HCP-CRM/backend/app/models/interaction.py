"""
Interaction ORM Model
Represents a medical representative's interaction/visit with an HCP
"""
from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, func, Date
from sqlalchemy.orm import relationship
from app.core.database import Base


class Interaction(Base):
    """Medical representative interaction with an HCP."""
    __tablename__ = "interaction"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    hcp_id = Column(Integer, ForeignKey("hcp.id", ondelete="CASCADE"), nullable=False, index=True)

    # Meeting details
    meeting_type = Column(String(100), nullable=True)   # e.g., "In-Person", "Virtual", "Phone"
    meeting_date = Column(Date, nullable=True)
    notes = Column(Text, nullable=True)
    summary = Column(Text, nullable=True)
    products_discussed = Column(String(500), nullable=True)  # Comma-separated product names

    # Follow up
    follow_up_date = Column(Date, nullable=True)

    # AI Analysis
    sentiment = Column(String(50), nullable=True)  # positive, neutral, negative

    # Audit
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationship back to HCP
    hcp = relationship("HCP", backref="interactions")

    def __repr__(self):
        return f"<Interaction id={self.id} hcp_id={self.hcp_id} date={self.meeting_date}>"
