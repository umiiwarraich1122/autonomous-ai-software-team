from crewai import Task

def create_coverage_task(agent):
    return Task(
        description=(
            "Review the codebase in 'output/source' and the tests in 'output/source' (if any). "
            "Identify what functionality is untested, missing edge cases, and missing error paths. "
            "Distinguish between missing tests and code that is difficult to test. "
            "Use the 'Read File', 'Search Source Code', and 'List Project Files' tools."
        ),
        expected_output="A Test Coverage Review document listing Missing Tests, Related Features, Risks, and Recommended Tests.",
        agent=agent,
        output_file="output/reviews/test_coverage/test_coverage_review.md"
    )
