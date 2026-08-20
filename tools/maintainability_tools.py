try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("Flake8Tool")
def flake8_tool(path: str) -> str:
    """Runs Flake8 on the codebase."""
    return f"[MOCK] Flake8 report for {path}"

@tool("PylintTool")
def pylint_tool(path: str) -> str:
    """Runs Pylint on the codebase."""
    return f"[MOCK] Pylint report for {path}"

@tool("BlackTool")
def black_tool(path: str) -> str:
    """Runs Black formatter."""
    return f"[MOCK] Black format check for {path}"

@tool("RuffTool")
def ruff_tool(path: str) -> str:
    """Runs Ruff linter."""
    return f"[MOCK] Ruff report for {path}"

@tool("Bowler (AST-based Safe Refactoring Engine)")
def bowler_tool(path: str) -> str:
    """Runs Bowler refactoring."""
    return f"[MOCK] Bowler refactoring suggestions for {path}"

@tool("SonarQube Analyzer")
def sonarqube_analyzer(path: str) -> str:
    """Runs SonarQube analysis."""
    return f"[MOCK] SonarQube analysis for {path}"

@tool("MypyTypeCheckerTool")
def mypy_tool(path: str) -> str:
    """Runs Mypy type checking."""
    return f"[MOCK] Mypy type check results for {path}"
