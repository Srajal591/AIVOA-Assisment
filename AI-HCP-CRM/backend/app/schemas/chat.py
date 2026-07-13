"""
Chat Pydantic Schemas
Request/Response models for AI Chat endpoints
"""
from pydantic import BaseModel
from typing import Optional, Dict, Any, List


class ChatMessage(BaseModel):
    """A single chat message."""
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    """Incoming chat request from frontend."""
    message: str
    conversation_history: Optional[List[ChatMessage]] = []
    session_id: Optional[str] = None


class ExtractedEntity(BaseModel):
    """Structured entity extracted by AI from conversation."""
    doctor_name: Optional[str] = None
    hospital: Optional[str] = None
    specialization: Optional[str] = None
    meeting_type: Optional[str] = None
    meeting_date: Optional[str] = None
    products_discussed: Optional[str] = None
    notes: Optional[str] = None
    summary: Optional[str] = None
    follow_up_date: Optional[str] = None
    sentiment: Optional[str] = None


class ChatResponse(BaseModel):
    """AI Chat response sent to frontend."""
    message: str
    extracted_entities: Optional[ExtractedEntity] = None
    action_taken: Optional[str] = None
    interaction_id: Optional[int] = None
    suggestions: Optional[List[str]] = []
    tool_used: Optional[str] = None
    success: bool = True
