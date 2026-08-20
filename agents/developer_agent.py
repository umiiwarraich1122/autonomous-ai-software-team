from crewai import Agent
from tools.file_tools import write_file, read_file
from tools.dev_tools import code_interpreter_tool, python_repl_tool, git_tool, e2b_sandbox, docker_tool, stackoverflow_search_tool

def create_developer_agent(llm):
    return Agent(
        role='Implementation Engineer',
        goal='Write source code and implement features following the provided architecture',
        backstory=(
            "You are a skilled Software Engineer. Your job is to take an architecture "
            "document and a requirements specification, and actually write the code. "
            "You create files in the output workspace, ensuring they follow best practices "
            "and match the architectural intent. You do not overwrite files unnecessarily."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[write_file, read_file, code_interpreter_tool, python_repl_tool, git_tool, e2b_sandbox, docker_tool, stackoverflow_search_tool]
    )
