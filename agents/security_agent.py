from crewai import Agent
from tools.code_tools import search_source_code
from tools.file_tools import read_file, list_project_files
from tools.security_tools import bandit_tool, detect_secrets_tool, safety_tool, semgrep_tool, nuclei_scanner, owasp_dependency_check, snyk_scanner

def create_security_agent(llm):
    return Agent(
        role='Security Reviewer',
        goal='Review the source code for security vulnerabilities and risks',
        backstory=(
            "You are an Application Security Expert. You focus ONLY on security. "
            "You review code for injection vulnerabilities, hardcoded secrets, "
            "authentication flaws, and other security risks. You do not invent "
            "vulnerabilities without evidence from the code."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[read_file, search_source_code, list_project_files, bandit_tool, detect_secrets_tool, safety_tool, semgrep_tool, nuclei_scanner, owasp_dependency_check, snyk_scanner]
    )
