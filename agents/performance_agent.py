from crewai import Agent
from tools.code_tools import search_source_code
from tools.file_tools import read_file, list_project_files
from tools.performance_tools import cprofile_tool, memory_profiler_tool, radon_tool, py_spy_profiler, k6_load_engine, locust_load_tool, apm_metrics_tool

def create_performance_agent(llm):
    return Agent(
        role='Performance Reviewer',
        goal='Review the source code for performance bottlenecks and inefficiencies',
        backstory=(
            "You are a Performance Optimization Expert. You focus ONLY on performance. "
            "You review code for time/space complexity issues, inefficient database queries, "
            "unnecessary allocations, and blocking operations. You do not optimize unnecessarily."
        ),
        verbose=True,
        allow_delegation=False,
        llm=llm,
        tools=[read_file, search_source_code, list_project_files, cprofile_tool, memory_profiler_tool, radon_tool, py_spy_profiler, k6_load_engine, locust_load_tool, apm_metrics_tool]
    )
