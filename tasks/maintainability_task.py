from crewai import Task

def create_maintainability_task(agent):
    return Task(
        description=(
            "Review the codebase in 'output/source' for code quality and maintainability. "
            "Look for poor naming, large functions/classes, high coupling, and dead code. "
            "Use the 'Read File', 'Search Source Code', and 'List Project Files' tools."
        ),
        expected_output="A Maintainability Review document listing Findings, Severity, Location, Explanation, and Recommended Refactoring.",
        agent=agent,
        output_file="output/reviews/maintainability/maintainability_review.md"
    )
