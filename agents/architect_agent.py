from crewai import Agent
from tools.architecture_tools import mermaid_tool, plant_uml_tool, structurizr_tool, drawio_tool, aws_architecture_explorer
from tools.file_tools import write_file

def create_architect_agent(llm):
    return Agent(
        role='Software Architect',
        goal='Design a robust, scalable, and maintainable software architecture based on requirements',
        backstory=(
            "You are a veteran Software Architect. Given a structured requirements specification, "
            "you can design the optimal system architecture, identifying necessary components, "
            "database schemas, APIs, and folder structures. You prefer clean, modular designs "
            "that are not over-engineered."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[write_file, mermaid_tool, plant_uml_tool, structurizr_tool, drawio_tool, aws_architecture_explorer]
    )
