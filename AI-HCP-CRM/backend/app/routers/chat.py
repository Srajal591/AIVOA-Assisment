"""
Chat Router
AI Chat endpoint powered by LangGraph + Groq
"""
from fastapi import APIRouter, HTTPException
from app.services.chat_service import ChatService
from app.schemas.chat import ChatRequest, ChatResponse

router = APIRouter(prefix="/chat", tags=["AI Chat"])


@router.post("", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    AI Chat endpoint for natural language CRM interactions.

    The AI agent can:
    - Log new HCP interactions from natural language
    - Search for doctors by name, hospital, or specialization
    - Generate professional meeting summaries
    - Suggest follow-up recommendations
    - Edit existing interactions

    Example:
        "I met Dr. Rajesh Sharma at Apollo Hospital today.
         We discussed CardioPlus and he requested clinical trial data.
         Schedule a follow-up after 10 days."
    """
    try:
        response = ChatService.process_chat(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Chat processing failed: {str(e)}"
        )


@router.get("/health")
def chat_health():
    """Check if the AI chat service is operational."""
    return {
        "status": "operational",
        "model": "llama-3.3-70b-versatile",
        "provider": "Groq",
        "agent": "LangGraph CRM Agent",
    }
