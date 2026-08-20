from crewai import Task

def create_qa_task(agent):
    return Task(
        description=(
            "Inspect the implementation in the 'output/source' directory. "
            "Understand the requirements and create test cases. "
            "Write the test code using your 'Write File' tool (e.g., 'output/source/test_app.py'), "
            "and then use the 'Execute Tests' tool to run them (e.g. pytest). "
            "Identify any bugs, failed tests, or edge cases."
        ),
        expected_output="A QA Report detailing test cases, passed/failed tests, bugs, edge cases, and recommendations.",
        agent=agent,
        output_file="output/tests/qa_report.md"
    )
