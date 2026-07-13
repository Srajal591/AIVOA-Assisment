"""
Log Interaction Tool
Extracts entities from natural language and saves interaction to database
"""
import json
import re
from datetime import date, datetime, timedelta
from typing import Optional
from langchain_core.tools import tool
from langchain_groq import ChatGroq
from app.core.config import settings
from app.core.database import SessionLocal
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.prompts.system_prompt import EXTRACTION_PROMPT


def get_llm():
    """Initialize Groq LLM."""
    return ChatGroq(
        api_key=settings.GROQ_API_KEY,
        model=settings.MODEL_NAME,
        temperature=0.1
    )


def extract_entities_from_text(text: str) -> dict:
    """
    Use LLM to extract structured CRM entities from natural language.
    Returns a dictionary of extracted fields.
    """
    llm = get_llm()
    today = date.today().isoformat()

    prompt = EXTRACTION_PROMPT.format(today=today, text=text)

    try:
        response = llm.invoke(prompt)
        content = response.content.strip()

        # Extract JSON from response (handle markdown code blocks)
        json_match = re.search(r'\{.*\}', content, re.DOTALL)
        if json_match:
            return json.loads(json_match.group())

        return json.loads(content)

    except (json.JSONDecodeError, Exception) as e:
        print(f"Entity extraction error: {e}")
        return {}


@tool
def log_interaction(text: str) -> str:
    """
    Log a new HCP interaction from natural language description.
    Extracts doctor name, hospital, products, meeting date, follow-up date and saves to database.

    Args:
        text: Natural language description of the interaction

    Returns:
        Confirmation message with extracted data and interaction ID
    """
    db = SessionLocal()
    try:
        # Step 1: Extract entities using LLM
        entities = extract_entities_from_text(text)

        if not entities:
            return "Could not extract interaction details. Please provide more information about the meeting."

        # Step 2: Find or create HCP record
        hcp = None
        doctor_name = entities.get("doctor_name")

        if doctor_name:
            # Search existing HCP
            hcp = db.query(HCP).filter(
                HCP.doctor_name.ilike(f"%{doctor_name}%")
            ).first()

            if not hcp:
                # Create new HCP record
                hcp = HCP(
                    doctor_name=doctor_name,
                    hospital=entities.get("hospital"),
                    specialization=entities.get("specialization"),
                    city=entities.get("city"),
                )
                db.add(hcp)
                db.flush()  # Get the ID without committing

        # Step 3: Parse dates
        def parse_date(date_str: Optional[str]) -> Optional[date]:
            if not date_str:
                return None
            try:
                return datetime.strptime(date_str, "%Y-%m-%d").date()
            except ValueError:
                return None

        meeting_date = parse_date(entities.get("meeting_date")) or date.today()
        follow_up_date = parse_date(entities.get("follow_up_date"))

        # Step 4: Create interaction record
        interaction = Interaction(
            hcp_id=hcp.id if hcp else 1,
            meeting_type=entities.get("meeting_type", "In-Person"),
            meeting_date=meeting_date,
            notes=entities.get("notes", text),
            summary=entities.get("summary"),
            products_discussed=entities.get("products_discussed"),
            follow_up_date=follow_up_date,
            sentiment=entities.get("sentiment", "neutral"),
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)

        # Step 5: Return confirmation
        result = {
            "interaction_id": interaction.id,
            "doctor_name": doctor_name,
            "hospital": entities.get("hospital"),
            "meeting_date": str(meeting_date),
            "follow_up_date": str(follow_up_date) if follow_up_date else None,
            "products": entities.get("products_discussed"),
            "sentiment": entities.get("sentiment"),
            "summary": entities.get("summary"),
        }

        return (
            f"✅ Interaction logged successfully!\n\n"
            f"**Interaction ID:** {interaction.id}\n"
            f"**Doctor:** {doctor_name}\n"
            f"**Hospital:** {entities.get('hospital', 'N/A')}\n"
            f"**Meeting Date:** {meeting_date}\n"
            f"**Products:** {entities.get('products_discussed', 'N/A')}\n"
            f"**Follow-up:** {follow_up_date or 'Not scheduled'}\n"
            f"**Sentiment:** {entities.get('sentiment', 'neutral')}\n\n"
            f"The interaction has been saved to the CRM database."
        )

    except Exception as e:
        db.rollback()
        return f"Error logging interaction: {str(e)}"
    finally:
        db.close()
