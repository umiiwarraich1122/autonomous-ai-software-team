from crewai import Task

def create_architecture_task(agent):
    return Task(
        description=(
            "Based on the Requirements Specification produced by the Requirements Analyst, "
            "design the system architecture. Determine the overall architecture, components, "
            "modules, database design, APIs, data flow, and technology choices. "
            "Provide a clear folder/project structure description."
        ),
        expected_output="An Architecture Overview document including component diagram description, folder structure, database schema, and API design.",
        agent=agent,
        output_file="output/architecture/architecture.md"
    )
