"""
LangGraph Node Definitions
Each node represents a step in the AI agent workflow
"""
from typing import Any
from langchain_groq import ChatGroq
from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from app.core.config import settings
from app.prompts.system_prompt import SYSTEM_PROMPT
from app.tools.log_interaction import log_interaction
from app.tools.edit_interaction import edit_interaction
from app.tools.search_hcp import search_hcp
from app.tools.meeting_summary import generate_meeting_summary
from app.tools.followup_suggestion import followup_suggestion


# All available CRM tools
ALL_TOOLS = [
    log_interaction,
    edit_interaction,
    search_hcp,
    generate_meeting_summary,
    followup_suggestion,
]


def get_llm_with_tools():
    """Initialize LLM with all CRM tools bound."""
    llm = ChatGroq(
        api_key=settings.GROQ_API_KEY,
        model=settings.MODEL_NAME,
        temperature=0.1,
    )
    return llm.bind_tools(ALL_TOOLS)


def understand_intent_node(state: dict) -> dict:
    """
    Node 1: Understand user intent from the conversation.
    Processes the user message and prepares it for tool selection.
    """
    messages = state.get("messages", [])

    # Ensure system prompt is at the beginning
    if not messages or not isinstance(messages[0], SystemMessage):
        messages = [SystemMessage(content=SYSTEM_PROMPT)] + messages

    state["messages"] = messages
    return state


def choose_tool_node(state: dict) -> dict:
    """
    Node 2: Let LLM decide which tool to call.
    Uses LLM reasoning to select the appropriate CRM tool.
    """
    messages = state.get("messages", [])
    llm_with_tools = get_llm_with_tools()

    # Get LLM response with potential tool calls
    response = llm_with_tools.invoke(messages)
    state["messages"] = messages + [response]

    return state


def execute_tool_node(state: dict) -> dict:
    """
    Node 3: Execute the selected tool.
    Runs the chosen tool and stores results.
    """
    from langchain_core.messages import ToolMessage
    import json

    messages = state.get("messages", [])
    last_message = messages[-1]

    # Check if there are tool calls to execute
    if not hasattr(last_message, "tool_calls") or not last_message.tool_calls:
        return state

    # Map tool names to functions
    tool_map = {tool.name: tool for tool in ALL_TOOLS}

    tool_messages = []
    for tool_call in last_message.tool_calls:
        tool_name = tool_call["name"]
        tool_args = tool_call["args"]
        tool_id = tool_call["id"]

        if tool_name in tool_map:
            try:
                # Execute the tool
                result = tool_map[tool_name].invoke(tool_args)
                tool_messages.append(
                    ToolMessage(
                        content=str(result),
                        tool_call_id=tool_id,
                        name=tool_name,
                    )
                )
            except Exception as e:
                tool_messages.append(
                    ToolMessage(
                        content=f"Tool error: {str(e)}",
                        tool_call_id=tool_id,
                        name=tool_name,
                    )
                )
        else:
            tool_messages.append(
                ToolMessage(
                    content=f"Unknown tool: {tool_name}",
                    tool_call_id=tool_id,
                    name=tool_name,
                )
            )

    state["messages"] = messages + tool_messages
    return state


def generate_response_node(state: dict) -> dict:
    """
    Node 4: Generate final human-readable response.
    Synthesizes tool results into a coherent response.
    """
    messages = state.get("messages", [])
    llm = ChatGroq(
        api_key=settings.GROQ_API_KEY,
        model=settings.MODEL_NAME,
        temperature=0.3,
    )

    # Generate final response incorporating tool results
    response = llm.invoke(messages)
    state["messages"] = messages + [response]
    state["final_response"] = response.content

    return state
