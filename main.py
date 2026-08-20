import os
import argparse
from dotenv import load_dotenv
from crewai import LLM
from crew.engineering_crew import create_engineering_crew

def setup_directories():
    """Ensure output directories exist."""
    dirs = [
        "output/requirements",
        "output/architecture",
        "output/source",
        "output/tests",
        "output/reviews/security",
        "output/reviews/performance",
        "output/reviews/maintainability",
        "output/reviews/test_coverage",
        "output/final_report"
    ]
    for d in dirs:
        os.makedirs(d, exist_ok=True)

def generate_final_report():
    """Combines all the outputs into a final engineering report."""
    print("\n[CREW] Generating Final Engineering Report...")
    
    files_to_include = [
        ("Requirements Analysis", "output/requirements/specification.md"),
        ("Architecture", "output/architecture/architecture.md"),
        ("Implementation Summary", "output/source/implementation_summary.md"),
        ("QA Results", "output/tests/qa_report.md"),
        ("Security Review", "output/reviews/security/security_review.md"),
        ("Performance Review", "output/reviews/performance/performance_review.md"),
        ("Maintainability Review", "output/reviews/maintainability/maintainability_review.md"),
        ("Test Coverage Review", "output/reviews/test_coverage/test_coverage_review.md"),
    ]

    report_content = "# Final Engineering Report\n\n"
    
    # Adding summary table
    report_content += "## Summary Table\n\n"
    report_content += "| Area | Status |\n"
    report_content += "|---|---|\n"
    for title, path in files_to_include:
        status = "COMPLETED" if os.path.exists(path) else "MISSING"
        report_content += f"| {title} | {status} |\n"
    report_content += "\n---\n\n"

    for title, path in files_to_include:
        report_content += f"## {title}\n\n"
        if os.path.exists(path):
            with open(path, 'r', encoding='utf-8') as f:
                report_content += f.read() + "\n\n"
        else:
            report_content += "*(Report missing or failed to generate)*\n\n"
            
    with open("output/final_report/engineering_report.md", "w", encoding="utf-8") as f:
        f.write(report_content)
        
    print(f"[CREW] Final engineering report saved to output/final_report/engineering_report.md")

def main():
    parser = argparse.ArgumentParser(description="Multi-Agent Software Engineering Team")
    parser.add_argument('--requirements', type=str, default='requirements/project_requirements.md', help='Path to the requirements file')
    args = parser.parse_args()

    # Load environment variables
    load_dotenv()
    if not os.getenv("GROQ_API_KEY"):
        print("Error: GROQ_API_KEY not found in environment variables.")
        print("Please copy .env.example to .env and add your key.")
        return

    print(f"[CREW] Starting Software Engineering Team with requirements from {args.requirements}")
    
    setup_directories()

    # Initialize LLM with Groq
    llm = LLM(model="groq/llama-3.3-70b-versatile", api_key=os.getenv("GROQ_API_KEY"))

    try:
        crew = create_engineering_crew(llm, args.requirements)
        result = crew.kickoff()
        print("\n[CREW] Workflow execution completed successfully.")
    except Exception as e:
        print(f"\n[ERROR] An error occurred during execution: {e}")
    finally:
        generate_final_report()

if __name__ == "__main__":
    main()
