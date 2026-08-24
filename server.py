import sys
import os
import time
import json
import traceback

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8')

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder="frontend/dist", static_url_path="")
CORS(app)

DEFAULT_REQUIREMENTS = """# Task Management API Requirements

## Overview
Build a simple REST API for managing tasks. The system allows users to create, read, update, and delete their tasks.

## Functional Requirements
1. **User Management**:
    - Users can register with a username and password.
    - Users can login and receive a basic token or session.
2. **Task Management**:
    - Users can create a task with a `title` and `description`.
    - Users can list all their tasks.
    - Users can mark a task as completed.
    - Users can delete a task.
    - Users can update a task's title or description.
3. **Authorization**:
    - A user can only see and modify their own tasks.

## Non-Functional Requirements
1. The API should return JSON responses.
2. The backend code should be written in Python (Flask or FastAPI).
3. Ensure CORS is configured properly so the frontend can communicate with the backend.
4. The code should be testable and have basic unit tests.
"""

# Global state to hold execution context between steps
execution_state = {
    "project_title": "Task Management API",
    "requirements_text": DEFAULT_REQUIREMENTS,
    "requirements_file": "requirements/project_requirements.md",
    "context_outputs": {}
}

def get_llm(api_key=None, model_name=None, provider="groq"):
    """Returns an LLM instance based on user settings."""
    if provider == "openai":
        from langchain_openai import ChatOpenAI
        key = api_key or os.getenv("OPENAI_API_KEY")
        if not key:
            return None
        model = model_name or "gpt-4o"
        return ChatOpenAI(temperature=0.2, model_name=model, openai_api_key=key)
    else:
        from langchain_groq import ChatGroq
        key = api_key or os.getenv("GROQ_API_KEY")
        if not key:
            return None
        model = model_name or "llama3-70b-8192"
        return ChatGroq(temperature=0.2, model_name=model, groq_api_key=key)

def setup_directories():
    dirs = [
        "output/requirements", "output/architecture", "output/source",
        "output/tests", "output/reviews/security", "output/reviews/performance",
        "output/reviews/maintainability", "output/reviews/test_coverage", "output/final_report",
        "requirements"
    ]
    for d in dirs:
        os.makedirs(d, exist_ok=True)

# Initialize directories and default requirements file
setup_directories()
if not os.path.exists("requirements/project_requirements.md"):
    with open("requirements/project_requirements.md", "w", encoding="utf-8") as f:
        f.write(DEFAULT_REQUIREMENTS)

@app.route('/api/status', methods=['GET'])
def get_status():
    has_groq = bool(os.getenv("GROQ_API_KEY"))
    return jsonify({
        "status": "online",
        "has_groq_key": has_groq,
        "current_project": execution_state["project_title"]
    })

@app.route('/api/requirements', methods=['GET', 'POST'])
def handle_requirements():
    if request.method == 'POST':
        data = request.json or {}
        title = data.get('title', 'Custom Project').strip()
        requirements = data.get('requirements', '').strip()
        
        if not requirements:
            return jsonify({"status": "error", "message": "Requirements cannot be empty."}), 400
            
        execution_state["project_title"] = title
        execution_state["requirements_text"] = requirements
        execution_state["context_outputs"] = {} # Reset outputs for new project
        
        # Save to disk
        setup_directories()
        with open("requirements/project_requirements.md", "w", encoding="utf-8") as f:
            f.write(requirements)
        with open("output/requirements/input_requirements.md", "w", encoding="utf-8") as f:
            f.write(f"# {title}\n\n{requirements}")
            
        return jsonify({
            "status": "success",
            "message": "Requirements saved successfully!",
            "project_title": title,
            "requirements": requirements
        })
    else:
        return jsonify({
            "project_title": execution_state["project_title"],
            "requirements": execution_state["requirements_text"]
        })

@app.route('/api/run_agent', methods=['POST'])
def run_agent():
    data = request.json or {}
    agent_id = data.get('agent_id')
    
    setup_directories()
    req_text = execution_state.get("requirements_text", DEFAULT_REQUIREMENTS)
        if agent_id == 1:
            # Requirements Analyst / Extractor
            prompt = f"""You are an expert Requirements Analyst and Systems Engineer.
Analyze the following project requirements for '{project_title}' and convert them into a comprehensive, structured Requirements Specification.

Project Requirements:
{req_text}

Provide:
1. Executive Summary & Goals
2. Target Users & Actors
3. Detailed Functional Requirements (with acceptance criteria)
4. Non-Functional Requirements (Security, Scalability, Performance, Availability)
5. Constraints, Assumptions & Dependencies
6. Data Entities & Initial Schema Concept

Format in clean Markdown with clear headings and tables."""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["req"] = output_text
            with open("output/requirements/specification.md", "w", encoding="utf-8") as f:
                f.write(output_text)

        elif agent_id == 2:
            # Software Architect
            req_spec = execution_state["context_outputs"].get("req", req_text)
            prompt = f"""You are a Principal Software Architect.
Based on the following Requirements Specification for '{project_title}', design the complete system architecture.

Requirements Specification:
{req_spec}

Provide:
1. Architectural Pattern & Rationale (Clean Architecture, Modular Monolith, etc.)
2. System Flow Diagram in Mermaid syntax (```mermaid flowchart TD ... ```) showing client, gateway, controllers, services, database.
3. Database ERD (Entity-Relationship Diagram) in Mermaid syntax (```mermaid erDiagram ... ```) showing tables, attributes, keys, and 1-to-N relationships.
4. Technology Stack Selection (Backend, Database, Cache, Auth)
5. Complete Database Schema (SQL DDL snippet with indexes)
6. RESTful API Design (Endpoints, JSON payloads, Status Codes)
7. Recommended Project Folder & File Structure

Format in clean Markdown with valid Mermaid code blocks and tables."""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["arch"] = output_text
            with open("output/architecture/architecture.md", "w", encoding="utf-8") as f:
                f.write(output_text)

        elif agent_id == 3:
            # Senior Developer
            req_spec = execution_state["context_outputs"].get("req", req_text)
            arch_spec = execution_state["context_outputs"].get("arch", "")
            prompt = f"""You are a Senior Full-Stack Developer.
Based on the Requirements and Architecture below for '{project_title}', implement the core backend code, data models, and architectural diagrams.

Requirements:
{req_spec[:2000]}

Architecture:
{arch_spec[:3000]}

Please provide:
1. System Request & Execution Flow Diagram in Mermaid syntax (```mermaid graph TD ... ```) showing client -> router -> controller -> service -> database.
2. Complete Database ERD (Entity Relationship Diagram) in Mermaid syntax (```mermaid erDiagram ... ```).
3. Production-ready, functional code (e.g. Python Flask/FastAPI backend with models, routes, controller, auth, and error handling).
Output the code files clearly with filenames (e.g. `app.py`, `models.py`, `routes.py`, `config.py`) and a comprehensive Implementation Summary."""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["dev"] = output_text
            with open("output/source/implementation_summary.md", "w", encoding="utf-8") as f:
                f.write(output_text)
            # Also extract or write a primary app.py sample
            with open("output/source/app.py", "w", encoding="utf-8") as f:
                f.write(f"# Implementation for {project_title}\n# Generated by AI Developer Agent\n\n" + output_text)

        elif agent_id == 4:
            # QA Engineer
            dev_code = execution_state["context_outputs"].get("dev", "")
            prompt = f"""You are a Lead QA Engineer.
Inspect the following implementation code and requirements for '{project_title}'.
Design comprehensive automated unit & integration test suites, edge-case test cases, and a QA report.

Implementation Code:
{dev_code[:4000]}

Provide:
1. QA Strategy & Testing Scope
2. Automated Test Suite (pytest/unittest test cases with mocks and edge cases)
3. Edge Cases & Boundary Conditions Tested
4. Known Issues, Bugs Found, and Remediation Steps
5. QA Sign-Off Status"""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["qa"] = output_text
            with open("output/tests/qa_report.md", "w", encoding="utf-8") as f:
                f.write(output_text)
            with open("output/tests/test_app.py", "w", encoding="utf-8") as f:
                f.write(f"# QA Test Suite for {project_title}\n\n" + output_text)

        elif agent_id == 5:
            # Security Reviewer
            dev_code = execution_state["context_outputs"].get("dev", "")
            prompt = f"""You are a Cyber Security Engineer & Application Security Specialist.
Perform an in-depth security audit of the following implementation for '{project_title}'.
Focus on OWASP Top 10 vulnerabilities (Injection, Broken Authentication, Sensitive Data Exposure, CORS, CSRF, Rate Limiting).

Code Implementation:
{dev_code[:3500]}

Provide:
1. Vulnerability Findings & Severity Matrix (Critical, High, Medium, Low)
2. Specific Code Remediations & Patches
3. Security Hardening Recommendations (Headers, JWT secrets, Rate limiting)"""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["sec"] = output_text
            with open("output/reviews/security/security_review.md", "w", encoding="utf-8") as f:
                f.write(output_text)

        elif agent_id == 6:
            # Performance Reviewer
            dev_code = execution_state["context_outputs"].get("dev", "")
            prompt = f"""You are a High-Performance Systems Engineer.
Review the performance, scalability, memory usage, database query efficiency, and concurrency of '{project_title}'.

Code Implementation:
{dev_code[:3500]}

Provide:
1. Performance Bottleneck Analysis (N+1 queries, async I/O, caching opportunities)
2. Latency & Throughput Optimization Recommendations
3. Scalability & Load Testing Strategy"""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["perf"] = output_text
            with open("output/reviews/performance/performance_review.md", "w", encoding="utf-8") as f:
                f.write(output_text)

        elif agent_id == 7:
            # Maintainability Reviewer
            dev_code = execution_state["context_outputs"].get("dev", "")
            prompt = f"""You are a Code Quality & Maintainability Specialist.
Review the code structure, SOLID principles, clean code practices, modularity, and technical debt for '{project_title}'.

Code Implementation:
{dev_code[:3500]}

Provide:
1. Code Cleanliness & Readability Score (1-10)
2. SOLID Principles & Refactoring Suggestions
3. Documentation & Type Hinting Recommendations"""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["maint"] = output_text
            with open("output/reviews/maintainability/maintainability_review.md", "w", encoding="utf-8") as f:
                f.write(output_text)

        elif agent_id == 8:
            # Test Coverage Reviewer
            qa_output = execution_state["context_outputs"].get("qa", "")
            prompt = f"""You are a Test Coverage & Quality Metric Specialist.
Review the test coverage, branch coverage, and testing blindspots for '{project_title}'.

QA Test Report:
{qa_output[:3500]}

Provide:
1. Coverage Analysis & Estimated Line/Branch Coverage %
2. Untested Edge Cases & Missing Scenarios
3. CI/CD Pipeline & Coverage Gates Recommendations"""
            res = llm.invoke(prompt)
            output_text = res.content
            execution_state["context_outputs"]["cov"] = output_text
            with open("output/reviews/test_coverage/test_coverage_review.md", "w", encoding="utf-8") as f:
                f.write(output_text)

        elif agent_id == 9 or agent_id == 6: # Final Report trigger
            # Generate consolidated engineering report
            report_sections = [
                ("Requirements Specification", "output/requirements/specification.md"),
                ("Architecture Blueprint", "output/architecture/architecture.md"),
                ("Implementation Summary", "output/source/implementation_summary.md"),
                ("QA & Automated Testing", "output/tests/qa_report.md"),
                ("Security Audit", "output/reviews/security/security_review.md"),
                ("Performance Review", "output/reviews/performance/performance_review.md"),
                ("Maintainability Review", "output/reviews/maintainability/maintainability_review.md"),
                ("Test Coverage Review", "output/reviews/test_coverage/test_coverage_review.md"),
            ]
            
            report = f"# Consolidated Engineering Report: {project_title}\n\n"
            report += f"*Generated by Multi-Agent AI Software Engineering Team*\n\n"
            report += "## Execution Status Overview\n\n"
            report += "| Phase | Agent | Status |\n"
            report += "| :--- | :--- | :--- |\n"
            for title, path in report_sections:
                status = "✅ Completed" if os.path.exists(path) else "⚠️ Not generated"
                report += f"| {title} | AI Specialist | {status} |\n"
            report += "\n---\n\n"

            for title, path in report_sections:
                report += f"## {title}\n\n"
                if os.path.exists(path):
                    with open(path, 'r', encoding='utf-8') as f:
                        report += f.read() + "\n\n"
                else:
                    report += "*(Phase pending execution)*\n\n"
                report += "\n---\n\n"

            with open("output/final_report/engineering_report.md", "w", encoding="utf-8") as f:
                f.write(report)
            output_text = report
            execution_state["context_outputs"]["final_report"] = report

        return jsonify({
            "status": "success",
            "agent_id": agent_id,
            "output": output_text
        })

    except Exception as e:
        traceback.print_exc()
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

from flask import Response
import queue
import threading
import sys

class StreamToQueue:
    def __init__(self, q):
        self.q = q
    def write(self, text):
        self.q.put(text)
    def flush(self):
        pass

@app.route('/api/run_agent_stream', methods=['GET'])
def run_agent_stream():
    agent_id = int(request.args.get('agent_id', 1))
    api_key = request.args.get('api_key', '')
    model_name = request.args.get('model_name', '')
    provider = request.args.get('provider', 'groq')
    
    def generate():
        try:
            llm = get_llm(api_key=api_key, model_name=model_name, provider=provider)
            if not llm:
                time.sleep(1)
                yield "data: Mock streaming... Please set GROQ_API_KEY in .env.<br><br>This is a simulated token-by-token stream.\n\n"
                time.sleep(1)
                yield "data: [DONE]\n\n"
                return

            req_text = execution_state.get("requirements_text", DEFAULT_REQUIREMENTS)
            project_title = execution_state.get("project_title", "Project")
            
            prompt = ""
            file_to_save = ""
            state_key = ""

            if agent_id == 1:
                prompt = f"You are an expert Requirements Analyst... Analyze for '{project_title}'...\n\nRequirements: {req_text}"
                file_to_save = "output/requirements/specification.md"
                state_key = "req"
            elif agent_id == 2:
                req_spec = execution_state["context_outputs"].get("req", req_text)
                prompt = f"You are a Principal Software Architect... Design architecture for '{project_title}'...\n\nReqs:\n{req_spec}"
                file_to_save = "output/architecture/architecture.md"
                state_key = "arch"
            elif agent_id == 3:
                req_spec = execution_state["context_outputs"].get("req", req_text)
                arch_spec = execution_state["context_outputs"].get("arch", "")
                prompt = f"You are a Senior Full-Stack Developer... Implement for '{project_title}'...\n\nReqs:\n{req_spec[:2000]}\n\nArch:\n{arch_spec[:3000]}"
                file_to_save = "output/source/implementation_summary.md"
                state_key = "dev"
            elif agent_id == 4:
                dev_code = execution_state["context_outputs"].get("dev", "")
                prompt = f"You are a Lead QA Engineer... Test '{project_title}'...\n\nCode:\n{dev_code[:4000]}"
                file_to_save = "output/tests/qa_report.md"
                state_key = "qa"
            elif agent_id == 5:
                dev_code = execution_state["context_outputs"].get("dev", "")
                prompt = f"You are a Cyber Security Engineer... Audit '{project_title}'...\n\nCode:\n{dev_code[:3500]}"
                file_to_save = "output/reviews/security/security_review.md"
                state_key = "sec"
            elif agent_id == 6:
                dev_code = execution_state["context_outputs"].get("dev", "")
                prompt = f"You are a High-Performance Systems Engineer... Review '{project_title}'...\n\nCode:\n{dev_code[:3500]}"
                file_to_save = "output/reviews/performance/performance_review.md"
                state_key = "perf"
            elif agent_id == 7:
                dev_code = execution_state["context_outputs"].get("dev", "")
                prompt = f"You are a Code Quality Specialist... Review '{project_title}'...\n\nCode:\n{dev_code[:3500]}"
                file_to_save = "output/reviews/maintainability/maintainability_review.md"
                state_key = "maint"
            if agent_id == 8:
                qa_output = execution_state["context_outputs"].get("qa", "")
                prompt = f"You are a Test Coverage Specialist... Review '{project_title}'...\n\nQA Report:\n{qa_output[:3500]}"
                file_to_save = "output/reviews/test_coverage/test_coverage_review.md"
                state_key = "cov"

            feedback = request.args.get('feedback', '').strip()
            if prompt and feedback:
                prev_draft = execution_state["context_outputs"].get(state_key, "")
                prompt += f"\n\n--- PREVIOUS DRAFT ---\n{prev_draft}\n\n--- USER FEEDBACK ---\nThe user has reviewed your previous draft and provided the following feedback. Please revise and rewrite your output to address these changes:\n{feedback}"

            if prompt:
                output_text = ""
                for chunk in llm.stream(prompt):
                    if chunk.content:
                        safe_chunk = chunk.content.replace('\\n', '\n').replace('\n', '<br>')
                        yield f"data: {safe_chunk}\n\n"
                        output_text += chunk.content
                
                execution_state["context_outputs"][state_key] = output_text
                with open(file_to_save, "w", encoding="utf-8") as f:
                    f.write(output_text)
            
            yield "data: [DONE]\n\n"
            
        except Exception as e:
            traceback.print_exc()
            yield f"data: <br><b>ERROR:</b> {str(e)}\n\n"
            yield "data: [DONE]\n\n"

    return Response(generate(), mimetype='text/event-stream')

@app.route('/api/files', methods=['GET'])
def list_generated_files():
    """Lists all generated artifacts in output/ directory."""
    files_list = []
    if os.path.exists("output"):
        for root, _, files in os.walk("output"):
            for f in files:
                rel_path = os.path.relpath(os.path.join(root, f), "output")
                files_list.append({
                    "name": f,
                    "path": rel_path.replace("\\", "/"),
                    "size": os.path.getsize(os.path.join(root, f))
                })
    return jsonify({"files": files_list})

@app.route('/api/file_content', methods=['GET'])
def get_file_content():
    """Reads a generated file from output/."""
    file_path = request.args.get('path', '')
    safe_path = os.path.normpath(os.path.join("output", file_path))
    if not safe_path.startswith("output"):
        return jsonify({"error": "Invalid path"}), 400
    if not os.path.exists(safe_path):
        return jsonify({"error": "File not found"}), 404
    try:
        with open(safe_path, 'r', encoding='utf-8') as f:
            content = f.read()
        return jsonify({"path": file_path, "content": content})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_frontend(path):
    """Serves the React frontend SPA build."""
    if path.startswith("api"):
        return jsonify({"error": "API endpoint not found"}), 404
    static_folder = app.static_folder or "frontend/dist"
    if path != "" and os.path.exists(os.path.join(static_folder, path)):
        return send_from_directory(static_folder, path)
    if os.path.exists(os.path.join(static_folder, "index.html")):
        return send_from_directory(static_folder, "index.html")
    return jsonify({
        "status": "online",
        "message": "Autonomous Quantum AI Multi-Agent API is running. Build frontend to access the UI."
    })

if __name__ == '__main__':
    port = int(os.getenv("PORT", 5005))
    host = os.getenv("HOST", "0.0.0.0")
    debug = os.getenv("FLASK_DEBUG", "False").lower() in ("true", "1")
    print(f"🚀 Quantum AI Server starting on http://{host}:{port}")
    app.run(host=host, port=port, debug=debug)

