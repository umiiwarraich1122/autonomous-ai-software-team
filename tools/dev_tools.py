try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("CodeInterpreterTool")
def code_interpreter_tool(code: str) -> str:
    """Executes code in a secure sandbox."""
    return "[MOCK] Code executed successfully."

@tool("PythonREPLTool")
def python_repl_tool(code: str) -> str:
    """Executes Python code."""
    return "[MOCK] Python code executed successfully."

@tool("GitTool")
def git_tool(command: str) -> str:
    """Executes Git commands."""
    return f"[MOCK] Git Output for: {command}"

@tool("E2B Sandbox")
def e2b_sandbox(command: str) -> str:
    """Executes code in an isolated MicroVM."""
    return f"[MOCK] E2B output for: {command}"

@tool("DockerTool")
def docker_tool(command: str) -> str:
    """Manages Docker containers."""
    return f"[MOCK] Docker output for: {command}"

@tool("StackOverflowSearchTool")
def stackoverflow_search_tool(query: str) -> str:
    """Searches StackOverflow for solutions."""
    return f"[MOCK] StackOverflow results for: {query}"
