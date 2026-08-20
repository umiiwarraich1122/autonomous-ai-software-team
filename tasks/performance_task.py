from crewai import Task

def create_performance_task(agent):
    return Task(
        description=(
            "Review the codebase in 'output/source' for performance issues. "
            "Look for inefficient algorithms, N+1 query problems, poor caching, etc. "
            "Use the 'Read File', 'Search Source Code', and 'List Project Files' tools."
        ),
        expected_output="A Performance Review document listing Findings, Impact, Location, Explanation, and Recommended Optimizations.",
        agent=agent,
        output_file="output/reviews/performance/performance_review.md"
    )
