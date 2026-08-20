from crewai import Task

def create_security_task(agent):
    return Task(
        description=(
            "Review the codebase in 'output/source' for security vulnerabilities. "
            "Look for prompt injection, SQL injection, hardcoded secrets, authentication/authorization problems, etc. "
            "Only report issues if you find evidence in the code. "
            "Use the 'Read File', 'Search Source Code', and 'List Project Files' tools."
        ),
        expected_output="A Security Review document listing Findings, Severity, Location, Explanation, and Recommended Fixes.",
        agent=agent,
        output_file="output/reviews/security/security_review.md"
    )
