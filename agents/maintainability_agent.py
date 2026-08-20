from crewai import Agent
from tools.code_tools import search_source_code
from tools.file_tools import read_file, list_project_files
from tools.maintainability_tools import flake8_tool, pylint_tool, black_tool, ruff_tool, bowler_tool, sonarqube_analyzer, mypy_tool

def create_maintainability_agent(llm):
    return Agent(
        role='Maintainability Reviewer',
        goal='Review the source code for quality, readability, and maintainability',
        backstory=(
            "You are a Code Quality Expert. You focus ONLY on maintainability. "
            "You look for poor naming, large functions, high coupling, duplicate code, "
            "and inconsistent patterns. You suggest refactoring to improve the long-term "
            "health of the codebase."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[read_file, search_source_code, list_project_files, flake8_tool, pylint_tool, black_tool, ruff_tool, bowler_tool, sonarqube_analyzer, mypy_tool]
    )
