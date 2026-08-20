try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("PDFSearchTool")
def pdf_search_tool(query: str) -> str:
    """Searches PDFs for a given query."""
    return f"[MOCK] Searched PDFs for: {query}"

@tool("SerperDevTool")
def serper_dev_tool(query: str) -> str:
    """Searches the web using SerperDev."""
    return f"[MOCK] Web Search results for: {query}"

@tool("UnstructuredIO")
def unstructured_io(filepath: str) -> str:
    """Extracts unstructured data from files."""
    return f"[MOCK] Extracted unstructured data from {filepath}"

@tool("LlamaIndex Knowledge Graph Extractor")
def knowledge_graph_extractor(text: str) -> str:
    """Extracts a knowledge graph from text."""
    return f"[MOCK] Extracted Knowledge Graph"

@tool("JiraIntegrationTool")
def jira_integration_tool(ticket_id: str) -> str:
    """Fetches details from Jira."""
    return f"[MOCK] Jira details for {ticket_id}"

@tool("ConfluenceSearchTool")
def confluence_search_tool(query: str) -> str:
    """Searches Confluence wiki."""
    return f"[MOCK] Confluence results for {query}"
