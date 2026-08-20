from crewai import Agent
from tools.extractor_tools import pdf_search_tool, serper_dev_tool, unstructured_io, knowledge_graph_extractor, jira_integration_tool, confluence_search_tool
from tools.file_tools import read_file

def create_requirements_agent(llm):
    return Agent(
        role='Requirements Analyst',
        goal='Analyze software requirements and convert them into a structured specification',
        backstory=(
            "You are a seasoned Business Analyst and Requirements Engineer. "
            "You excel at reading ambiguous or unstructured requirement documents "
            "and extracting clear, actionable functional and non-functional requirements, "
            "identifying actors, constraints, and assumptions."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[read_file, pdf_search_tool, serper_dev_tool, unstructured_io, knowledge_graph_extractor, jira_integration_tool, confluence_search_tool]
    )
