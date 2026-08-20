try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("MermaidTool")
def mermaid_tool(code: str) -> str:
    """Generates a Mermaid diagram from code."""
    return "[MOCK] Generated Mermaid Diagram."

@tool("PlantUMLTool")
def plant_uml_tool(code: str) -> str:
    """Generates a PlantUML diagram from code."""
    return "[MOCK] Generated PlantUML Diagram."

@tool("Structurizr (C4 Model DSL Engine)")
def structurizr_tool(dsl: str) -> str:
    """Processes C4 architecture DSL."""
    return "[MOCK] Processed C4 architecture model."

@tool("DrawioTool")
def drawio_tool(description: str) -> str:
    """Generates Draw.io architecture."""
    return "[MOCK] Generated Draw.io architecture."

@tool("AWS Architecture Explorer")
def aws_architecture_explorer(resource: str) -> str:
    """Explores AWS architecture."""
    return f"[MOCK] AWS Architecture for {resource}"
