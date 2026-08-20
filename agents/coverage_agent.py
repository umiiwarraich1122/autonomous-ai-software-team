from crewai import Agent
from tools.code_tools import search_source_code
from tools.file_tools import read_file, list_project_files
from tools.coverage_tools import coverage_py_tool, ast_branch_analyzer, mutation_testing_tool, codecov_tool, pytest_cov_tool

def create_coverage_agent(llm):
    return Agent(
        role='Test Coverage Reviewer',
        goal='Analyze the testing strategy and identify gaps in test coverage',
        backstory=(
            "You are a Testing Strategy Expert. You focus ONLY on test coverage. "
            "You review the tests written by the QA engineer and identify untested functionality, "
            "missing edge cases, and code that is inherently difficult to test. You recommend "
            "specific tests to add."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[read_file, search_source_code, list_project_files, coverage_py_tool, ast_branch_analyzer, mutation_testing_tool, codecov_tool, pytest_cov_tool]
    )
