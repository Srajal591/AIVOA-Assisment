"""
LangGraph Edge Definitions
Conditional routing logic between nodes
"""
from typing import Literal
from langchain_core.messages import AIMessage


def should_use_tool(state: dict) -> Literal["execute_tool", "generate_response"]:
    """
    Conditional edge: Decide whether to execute a tool or generate final response.

    Returns:
        'execute_tool' if LLM requested a tool call
        'generate_response' if no tool call needed
    """
    messages = state.get("messages", [])

    if not messages:
        return "generate_response"

    last_message = messages[-1]

    # Check if the last AI message has tool calls
    if (
        isinstance(last_message, AIMessage)
        and hasattr(last_message, "tool_calls")
        and last_message.tool_calls
    ):
        return "execute_tool"

    return "generate_response"


def after_tool_execution(state: dict) -> Literal["choose_tool", "generate_response"]:
    """
    Conditional edge after tool execution.
    Allows multi-hop tool usage if needed.

    Returns:
        'choose_tool' for additional tool calls
        'generate_response' when ready to finalize
    """
    messages = state.get("messages", [])

    # Count recent tool messages to prevent infinite loops
    recent_tool_count = sum(
        1 for m in messages[-6:]
        if hasattr(m, "type") and m.type == "tool"
    )

    # Limit to 3 consecutive tool calls
    if recent_tool_count >= 3:
        return "generate_response"

    return "generate_response"  # Always finalize after single tool call
