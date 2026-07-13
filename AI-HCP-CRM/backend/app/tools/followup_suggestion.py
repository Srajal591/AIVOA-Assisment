"""
Follow-up Suggestion Tool
Generates intelligent follow-up recommendations for Medical Representatives
"""
from langchain_core.tools import tool
from langchain_groq import ChatGroq
from app.core.config import settings
from app.prompts.system_prompt import FOLLOWUP_PROMPT


@tool
def followup_suggestion(
    doctor_name: str,
    specialization: str,
    products: str,
    notes: str,
    meeting_date: str,
    sentiment: str = "neutral",
) -> str:
    """
    Generate intelligent follow-up recommendations for an HCP visit.

    Args:
        doctor_name: Name of the HCP
        specialization: Doctor's medical specialization
        products: Products discussed in the meeting
        notes: Meeting notes
        meeting_date: Date of the last meeting
        sentiment: Doctor's sentiment (positive/neutral/negative)

    Returns:
        Actionable follow-up recommendations
    """
    try:
        llm = ChatGroq(
            api_key=settings.GROQ_API_KEY,
            model=settings.MODEL_NAME,
            temperature=0.4
        )

        prompt = FOLLOWUP_PROMPT.format(
            doctor_name=doctor_name,
            specialization=specialization,
            products=products,
            notes=notes,
            meeting_date=meeting_date,
            sentiment=sentiment,
        )

        response = llm.invoke(prompt)
        recommendations = response.content.strip()

        return (
            f"🎯 **Follow-up Recommendations for Dr. {doctor_name}**\n\n"
            f"{recommendations}\n\n"
            f"---\n"
            f"*Powered by AI CRM Intelligence*"
        )

    except Exception as e:
        return f"Error generating follow-up suggestions: {str(e)}"
