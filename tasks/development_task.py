from crewai import Task

def create_development_task(agent):
    return Task(
        description=(
            "Based on the Architecture and Requirements specifications, implement the system. "
            "Include a visual System Flow Diagram (Mermaid flowchart TD) and a Database ERD Diagram (Mermaid erDiagram). "
            "Use your 'Write File' tool to create the necessary files in the 'output/source' directory. "
            "Write the source code, models, APIs, and configuration files. "
            "Ensure you follow the architecture provided. Write actual, functional code."
        ),
        expected_output="The source code files created in the output/source directory including visual Flow and ERD diagrams and an implementation summary.",
        agent=agent,
        output_file="output/source/implementation_summary.md"
    )
