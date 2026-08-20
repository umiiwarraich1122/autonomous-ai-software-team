try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("CoveragePyTool")
def coverage_py_tool(path: str) -> str:
    """Runs coverage.py on the codebase."""
    return f"[MOCK] Coverage report for {path}"

@tool("AST Branch Analyzer")
def ast_branch_analyzer(path: str) -> str:
    """Runs AST branch analysis."""
    return f"[MOCK] AST Branch Analysis for {path}"

@tool("MutMut / Cosmic Ray")
def mutation_testing_tool(path: str) -> str:
    """Runs mutation testing framework."""
    return f"[MOCK] Mutation testing results for {path}"

@tool("Codecov Integration Tool")
def codecov_tool(path: str) -> str:
    """Fetches Codecov report."""
    return f"[MOCK] Codecov report for {path}"

@tool("pytest-cov Tool")
def pytest_cov_tool(path: str) -> str:
    """Runs pytest with coverage."""
    return f"[MOCK] pytest-cov report for {path}"
