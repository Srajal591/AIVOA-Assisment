"""
Chat Service
Orchestrates AI chat interactions via LangGraph agent
"""
import json
import re
from datetime import date, datetime, timedelta
from typing import Optional, List
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage

from app.langgraph.graph import crm_agent
from app.prompts.system_prompt import SYSTEM_PROMPT, EXTRACTION_PROMPT
from app.schemas.chat import ChatRequest, ChatResponse, ExtractedEntity
from app.core.config import settings


class ChatService:
    """Service layer for AI chat interactions."""

    @staticmethod
    def _build_messages(request: ChatRequest) -> List:
        """Convert chat history to LangChain message format."""
        messages = [SystemMessage(content=SYSTEM_PROMPT)]

        # Add conversation history
        for msg in (request.conversation_history or []):
            if msg.role == "user":
                messages.append(HumanMessage(content=msg.content))
            elif msg.role == "assistant":
                messages.append(AIMessage(content=msg.content))

        # Add current user message
        messages.append(HumanMessage(content=request.message))
        return messages

    @staticmethod
    def _extract_entities_from_response(text: str) -> Optional[ExtractedEntity]:
        """Try to extract structured entities from AI response or original text."""
        try:
            from langchain_groq import ChatGroq
            llm = ChatGroq(
                api_key=settings.GROQ_API_KEY,
                model=settings.MODEL_NAME,
                temperature=0.0,
            )

            today = date.today().isoformat()
            prompt = EXTRACTION_PROMPT.format(today=today, text=text)
            response = llm.invoke(prompt)
            content = response.content.strip()

            # Extract JSON
            json_match = re.search(r'\{.*\}', content, re.DOTALL)
            if json_match:
                data = json.loads(json_match.group())
                # Only return if meaningful data was extracted
                if any(v for v in data.values() if v):
                    return ExtractedEntity(**{
                        k: v for k, v in data.items()
                        if k in ExtractedEntity.model_fields
                    })
        except Exception as e:
            print(f"Entity extraction warning: {e}")
        return None

    @staticmethod
    def _detect_action(response_text: str) -> str:
        """Detect what action the agent took based on response content."""
        text_lower = response_text.lower()
        if "logged successfully" in text_lower or "interaction id" in text_lower:
            return "log_interaction"
        elif "updated successfully" in text_lower:
            return "edit_interaction"
        elif "found" in text_lower and "hcp" in text_lower:
            return "search_hcp"
        elif "summary" in text_lower:
            return "generate_summary"
        elif "follow-up" in text_lower or "recommendation" in text_lower:
            return "followup_suggestion"
        return "conversation"

    @staticmethod
    def _generate_suggestions(action: str, entities: Optional[ExtractedEntity]) -> List[str]:
        """Generate contextual suggested prompts for the user."""
        suggestions = []

        if action == "log_interaction":
            suggestions = [
                "Generate a follow-up plan for this visit",
                "Create a professional summary of this meeting",
                "Schedule next visit reminder",
            ]
        elif action == "search_hcp":
            suggestions = [
                "Log a new interaction with this doctor",
                "Show interaction history",
                "Generate follow-up recommendation",
            ]
        elif entities and entities.doctor_name:
            suggestions = [
                f"Log my visit with Dr. {entities.doctor_name}",
                f"Search for Dr. {entities.doctor_name}'s history",
                "Generate follow-up recommendations",
            ]
        else:
            suggestions = [
                "Log a new HCP interaction",
                "Search for a doctor by name",
                "Show recent interactions",
                "Generate meeting summary",
            ]

        return suggestions[:3]

    @classmethod
    def process_chat(cls, request: ChatRequest) -> ChatResponse:
        """
        Main chat processing pipeline.
        1. Build messages with history
        2. Run LangGraph agent
        3. Extract entities
        4. Return structured response
        """
        try:
            messages = cls._build_messages(request)

            # Run the LangGraph agent
            result = crm_agent.invoke({"messages": messages})

            # Get final response
            final_response = result.get("final_response", "")

            if not final_response:
                # Fallback: get last AI message
                for msg in reversed(result.get("messages", [])):
                    if isinstance(msg, AIMessage) and msg.content:
                        final_response = msg.content
                        break

            if not final_response:
                final_response = "I processed your request. How can I help you further?"

            # Extract entities from user message for form auto-fill
            extracted = cls._extract_entities_from_response(request.message)

            # Detect action taken
            action = cls._detect_action(final_response)

            # Generate suggestions
            suggestions = cls._generate_suggestions(action, extracted)

            # Extract interaction ID if created
            interaction_id = None
            id_match = re.search(r'Interaction ID[:\s]+(\d+)', final_response, re.IGNORECASE)
            if id_match:
                interaction_id = int(id_match.group(1))

            return ChatResponse(
                message=final_response,
                extracted_entities=extracted,
                action_taken=action,
                interaction_id=interaction_id,
                suggestions=suggestions,
                success=True,
            )

        except Exception as e:
            print(f"Chat service error: {e}")
            return ChatResponse(
                message=f"I encountered an error processing your request. Please try again. Error: {str(e)}",
                success=False,
                suggestions=[
                    "Try rephrasing your request",
                    "Log an interaction manually",
                    "Search for an HCP",
                ],
            )
