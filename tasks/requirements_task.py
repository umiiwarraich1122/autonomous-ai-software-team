from crewai import Task

def create_requirements_task(agent, requirements_file_path):
    with open(requirements_file_path, 'r', encoding='utf-8') as f:
        req_content = f.read()

    return Task(
        description=(
            f"Read the following requirements document and extract a structured specification.\n\n"
            f"Requirements Document Content:\n{req_content}\n\n"
            "Identify functional requirements, non-functional requirements, users/actors, "
            "features, constraints, and assumptions. Convert this into a structured specification."
        ),
        expected_output="A structured Requirements Specification document.",
        agent=agent,
        output_file="output/requirements/specification.md"
    )
