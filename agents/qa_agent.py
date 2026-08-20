from crewai import Agent
from tools.test_tools import execute_tests
from tools.file_tools import read_file, write_file
from tools.qa_tools import pytest_runner_tool, hypothesis_framework, playwright_tool, postman_tool

def create_qa_agent(llm):
    return Agent(
        role='QA Engineer',
        goal='Test the implemented system, find bugs, and report test results',
        backstory=(
            "You are a Quality Assurance Engineer. You write tests and execute them "
            "against the implemented codebase to verify it meets the functional requirements. "
            "You look for edge cases, write test cases, and execute test commands. "
            "You report any failures clearly and suggest fixes."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[execute_tests, read_file, write_file, pytest_runner_tool, hypothesis_framework, playwright_tool, postman_tool]
    )
