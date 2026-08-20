try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("PytestRunnerTool")
def pytest_runner_tool(path: str) -> str:
    """Runs pytest on the specified path."""
    return f"[MOCK] Pytest results for {path}"

@tool("Hypothesis Framework")
def hypothesis_framework(code: str) -> str:
    """Runs property-based testing."""
    return "[MOCK] Hypothesis Framework tests passed."

@tool("PlaywrightTool")
def playwright_tool(url: str) -> str:
    """Runs End-to-End UI testing."""
    return f"[MOCK] Playwright E2E tests for {url}"

@tool("PostmanTool")
def postman_tool(collection: str) -> str:
    """Runs Postman API tests."""
    return f"[MOCK] Postman API tests executed."
