from langchain.tools import tool

@tool("cProfileTool")
def cprofile_tool(script: str) -> str:
    """Runs Python cProfile."""
    return f"[MOCK] cProfile results for {script}"
                                                                                                                                                                                                                                                                             
@tool("MemoryProfilerTool")
def memory_profiler_tool(script: str) -> str:             
    """Runs memory profiling."""
    return f"[MOCK] MemoryProfiler results for {script}" 

@tool("RadonTool")
def radon_tool(path: str) -> str:
    """Runs Radon cyclomatic complexity checks."""
    return f"[MOCK] Radon report for {path}"

@tool("Py-Spy Profiler")
def py_spy_profiler(pid: str) -> str:
    """Runs Py-Spy sampling profiler."""
    return f"[MOCK] Py-Spy profiling results for PID {pid}"

@tool("k6 Load Engine")
def k6_load_engine(script: str) -> str:
    """Runs k6 load tests."""
    return f"[MOCK] k6 load test results for {script}"

@tool("Locust Load Testing Tool")
def locust_load_tool(script: str) -> str:
    """Runs Locust load tests."""
    return f"[MOCK] Locust load test results for {script}"

@tool("APM Metrics Tool")
def apm_metrics_tool(app_id: str) -> str:
    """Fetches APM metrics."""
    return f"[MOCK] APM Metrics for {app_id}"
