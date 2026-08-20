from crewai import Crew, Process

from agents.requirements_agent import create_requirements_agent
from agents.architect_agent import create_architect_agent
from agents.developer_agent import create_developer_agent
from agents.qa_agent import create_qa_agent
from agents.security_agent import create_security_agent
from agents.performance_agent import create_performance_agent
from agents.maintainability_agent import create_maintainability_agent
from agents.coverage_agent import create_coverage_agent

from tasks.requirements_task import create_requirements_task
from tasks.architecture_task import create_architecture_task
from tasks.development_task import create_development_task
from tasks.qa_task import create_qa_task
from tasks.security_task import create_security_task
from tasks.performance_task import create_performance_task
from tasks.maintainability_task import create_maintainability_task
from tasks.coverage_task import create_coverage_task

def create_engineering_crew(llm, requirements_file_path: str):
    # Initialize Agents
    req_agent = create_requirements_agent(llm)
    arch_agent = create_architect_agent(llm)
    dev_agent = create_developer_agent(llm)
    qa_agent = create_qa_agent(llm)
    sec_agent = create_security_agent(llm)
    perf_agent = create_performance_agent(llm)
    maint_agent = create_maintainability_agent(llm)
    cov_agent = create_coverage_agent(llm)

    # Initialize Tasks
    req_task = create_requirements_task(req_agent, requirements_file_path)
    arch_task = create_architecture_task(arch_agent)
    dev_task = create_development_task(dev_agent)
    qa_task = create_qa_task(qa_agent)
    sec_task = create_security_task(sec_agent)
    perf_task = create_performance_task(perf_agent)
    maint_task = create_maintainability_task(maint_agent)
    cov_task = create_coverage_task(cov_agent)

    # Create the Crew
    engineering_crew = Crew(
        agents=[
            req_agent, arch_agent, dev_agent, qa_agent,
            sec_agent, perf_agent, maint_agent, cov_agent
        ],
        tasks=[
            req_task, arch_task, dev_task, qa_task,
            sec_task, perf_task, maint_task, cov_task
        ],
        process=Process.sequential,
        verbose=True
    )

    return engineering_crew
