try:
    from crewai.tools import tool
except ImportError:
    from langchain.tools import tool

@tool("BanditTool")
def bandit_tool(path: str) -> str:
    """Runs Bandit SAST on Python code."""
    return f"[MOCK] Bandit security report for {path}"

@tool("Detect-Secrets Tool")
def detect_secrets_tool(path: str) -> str:
    """Scans for hardcoded secrets."""
    return f"[MOCK] Detect-Secrets results for {path}: No secrets found."

@tool("SafetyTool")
def safety_tool(path: str) -> str:
    """Checks for known vulnerabilities in Python dependencies."""
    return f"[MOCK] Safety report for {path}"

@tool("Semgrep (AST Pattern Matcher)")
def semgrep_tool(path: str) -> str:
    """Runs Semgrep static analysis."""
    return f"[MOCK] Semgrep analysis for {path}"

@tool("Nuclei Vulnerability Scanner")
def nuclei_scanner(target: str) -> str:
    """Runs Nuclei vulnerability scans."""
    return f"[MOCK] Nuclei scan results for {target}"

@tool("OWASP Dependency-Check")
def owasp_dependency_check(path: str) -> str:
    """Runs OWASP dependency checks."""
    return f"[MOCK] OWASP Dependency-Check for {path}"

@tool("Snyk Scanner")
def snyk_scanner(path: str) -> str:
    """Runs Snyk vulnerability scans."""
    return f"[MOCK] Snyk scan results for {path}"
