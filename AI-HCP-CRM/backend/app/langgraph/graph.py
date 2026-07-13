"""
LangGraph Agent Graph
Defines the complete AI agent workflow for CRM operations

Flow:
START → understand_intent → choose_tool → [execute_tool] → generate_response → END
"""
from langgraph.graph import StateGraph, END
from langgraph.graph.message import add_messages
from typing import TypedDict, Annotated, List, Any
from langchain_core.messages import BaseMessage

from app.langgraph.nodes import (
    understand_intent_node,
    choose_tool_node,
    execute_tool_node,
    generate_response_node,
)
from app.langgraph.edges import should_use_tool, after_tool_execution


class AgentState(TypedDict):
    """State passed between all nodes in the graph."""
    messages: Annotated[List[BaseMessage], add_messages]
    final_response: str


def build_crm_graph() -> StateGraph:
    """
    Build and compile the CRM LangGraph agent.

    Graph Structure:
    - understand_intent: Processes user message + system context
    - choose_tool: LLM decides which tool to invoke
    - execute_tool: Runs the selected tool
    - generate_response: Synthesizes final response

    Returns:
        Compiled StateGraph ready for invocation
    """
    # Initialize graph with state schema
    graph = StateGraph(AgentState)

    # Register all nodes
    graph.add_node("understand_intent", understand_intent_node)
    graph.add_node("choose_tool", choose_tool_node)
    graph.add_node("execute_tool", execute_tool_node)
    graph.add_node("generate_response", generate_response_node)

    # Define graph flow
    graph.set_entry_point("understand_intent")

    # understand_intent → choose_tool (always)
    graph.add_edge("understand_intent", "choose_tool")

    # choose_tool → execute_tool OR generate_response (conditional)
    graph.add_conditional_edges(
        "choose_tool",
        should_use_tool,
        {
            "execute_tool": "execute_tool",
            "generate_response": "generate_response",
        }
    )

    # execute_tool → generate_response (always after tool execution)
    graph.add_edge("execute_tool", "generate_response")

    # generate_response → END
    graph.add_edge("generate_response", END)

    # Compile the graph
    return graph.compile()


# Singleton compiled graph
crm_agent = build_crm_graph()
