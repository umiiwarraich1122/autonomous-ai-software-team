<div align="center">

# 🌌 Quantum AI Software Engineering Team
### **Autonomous Multi-Agent Systems & Architecture Studio**

[![Python 3.12+](https://img.shields.io/badge/Python-3.12%2B-blue.svg?logo=python&logoColor=white)](https://www.python.org/)
[![CrewAI Orchestration](https://img.shields.io/badge/Orchestration-CrewAI_v0.80%2B-orange.svg?logo=crewai)](https://www.crewai.com/)
[![Groq Llama-3.3-70B](https://img.shields.io/badge/LLM_Engine-Groq_Llama--3.3--70B-f55036.svg?logo=groq)](https://groq.com/)
[![React 19 + Vite](https://img.shields.io/badge/Frontend-React_19_%2B_Vite-61dafb.svg?logo=react&logoColor=black)](https://react.dev/)
[![Flask Backend](https://img.shields.io/badge/Backend-Flask_REST_API-000000.svg?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![License MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

<p align="center">
  <strong>An autonomous, end-to-end multi-agent AI software engineering platform.</strong><br>
  Transforms raw human requirements into full architecture blueprints, production backend code, automated test suites, OWASP security audits, and interactive ERD/Flow diagrams.
</p>

[✨ Live Features](#-key-features) •
[🤖 Specialized Agents](#-8-specialized-ai-agents) •
[🛠️ Tool Matrix](#️-52-custom-tools-matrix) •
[🎨 Quantum UI & Themes](#-quantum-cyber-neural-studio-ui) •
[🚀 Quick Start](#-quick-start-guide) •
[📡 API Reference](#-rest-api-reference)

---

</div>

## 🌟 Key Features

- **🤖 8 Autonomous AI Specialists**: Full software team lifecycle (Requirements -> Architecture -> Development -> QA -> Security -> Performance -> Maintainability -> Coverage -> Consolidated Report).
- **🛠️ 52 Custom AI Engineering Tools**: Verified across 11 modules including AST refactoring, Static Analysis (SAST), SAAS Integrations, Load Testing, Profiling, and Sandbox Interpreters.
- **📊 Interactive Architectural & ERD Diagrams**: Automated Mermaid-powered vector Flowcharts (`flowchart TD`) and Database Entity-Relationship Diagrams (`erDiagram`) with interactive zoom, reset, and SVG export.
- **🎨 Quantum Cyber-Neural Studio UI**: Futuristic React 19 interface with hardware-accelerated particle synapse canvas, rotating laser card borders, HUD corner brackets, and an interactive **4-Mode Theme Switcher** (*Quantum Void, Matrix Overdrive, Cyberpunk 2077, Solaris Supernova*).
- **⚡ Ultra-Fast Groq Inference**: Powered by `llama-3.3-70b-versatile` delivering full stage synthesis in seconds.
- **📁 Real-Time Workspace File Explorer**: Interactive file tree with live modal inspector, syntax highlighting, copy-to-clipboard, and direct file download.

---

## 🤖 8 Specialized AI Agents

```mermaid
flowchart LR
    A[01. Requirements Analyst] --> B[02. System Architect]
    B --> C[03. Senior Developer]
    C --> D[04. Lead QA Engineer]
    D --> E[05. Security Reviewer]
    D --> F[06. Performance Profiler]
    D --> G[07. Maintainability Specialist]
    D --> H[08. Test Coverage Reviewer]
    E & F & G & H --> I[09. Consolidated Executive Report]
```

| Stage | Agent Role | Key Responsibilities | Primary Tools |
| :---: | :--- | :--- | :--- |
| **01** | **Requirements Analyst** | Extracts user stories, acceptance criteria, actors, constraints & data entities. | `PDFSearchTool`, `SerperDev`, `KnowledgeGraph`, `Jira`, `Confluence` |
| **02** | **System Architect** | Designs system patterns, API specs, database DDL, and Mermaid Flowcharts & ERDs. | `MermaidTool`, `PlantUML`, `Structurizr C4`, `Draw.io`, `AWS Explorer` |
| **03** | **Senior Developer** | Writes clean, functional Python Flask/FastAPI code, models, routes & controllers. | `CodeInterpreter`, `PythonREPL`, `GitTool`, `Docker`, `E2BSandbox` |
| **04** | **Lead QA Engineer** | Builds automated pytest suites, mock tests, boundary checks, and test reports. | `PytestRunner`, `Hypothesis`, `Playwright`, `PostmanTool` |
| **05** | **Security Reviewer** | Audits code against OWASP Top 10, detects hardcoded secrets, and dependency CVEs. | `Bandit`, `DetectSecrets`, `Safety`, `Semgrep`, `Nuclei`, `OWASP` |
| **06** | **Performance Profiler** | Detects N+1 queries, algorithmic bottlenecks, async I/O flaws, and latency issues. | `cProfile`, `MemoryProfiler`, `Radon`, `Py-Spy`, `k6 Engine`, `Locust` |
| **07** | **Maintainability Specialist** | Evaluates SOLID principles, clean code structure, refactoring, and type safety. | `Flake8`, `Pylint`, `Black`, `Ruff`, `Bowler AST`, `SonarQube`, `Mypy` |
| **08** | **Test Coverage Reviewer** | Inspects line and branch coverage metrics, testing blindspots, and CI/CD gates. | `CoveragePy`, `AST Branch Analyzer`, `MutMut`, `Codecov`, `pytest-cov` |
| **09** | **Executive Report** | Synthesizes an executive production readiness sign-off document. | `Executive Summary`, `Deliverables Matrix`, `Release Checklist` |

---

## 🛠️ 52 Custom Tools Matrix

The repository features 52 distinct engineering tools across 11 categories:

```
tools/
├── architecture_tools.py    -> MermaidTool, PlantUMLTool, Structurizr, DrawioTool, AWS Explorer
├── code_tools.py            -> Search Source Code
├── coverage_tools.py        -> CoveragePyTool, AST Branch Analyzer, MutMut, Codecov, pytest-cov
├── dev_tools.py             -> CodeInterpreter, PythonREPL, GitTool, E2BSandbox, Docker, StackOverflow
├── extractor_tools.py       -> PDFSearchTool, SerperDev, UnstructuredIO, LlamaIndex Graph, Jira, Confluence
├── file_tools.py            -> Read File, Write File, List Project Files
├── maintainability_tools.py -> Flake8, Pylint, Black, Ruff, Bowler AST, SonarQube, Mypy
├── performance_tools.py     -> cProfile, MemoryProfiler, Radon, Py-Spy, k6, Locust, APM Metrics
├── qa_tools.py              -> PytestRunner, Hypothesis Framework, Playwright, Postman
├── security_tools.py        -> Bandit, DetectSecrets, Safety, Semgrep, Nuclei, OWASP Check, Snyk
└── test_tools.py            -> Execute Shell Tests
```

---

## 🎨 Quantum Cyber-Neural Studio UI

The frontend provides an unprecedented aerospace/cybernetic console with 4 themes:

1. 🌌 **Quantum Void** *(Electric Cyan, Deep Violet, and Obsidian Void)*
2. ⚡ **Matrix Overdrive** *(Cyber Emerald, Terminal Green, and Carbon Jet)*
3. 🔥 **Cyberpunk 2077** *(Neon Magenta, Acid Yellow, and Laser Violet)*
4. ✨ **Solaris Supernova** *(Solar Gold, Plasma Orange, and Supernova Crimson)*

### Highlights
- **Interactive Particle Canvas**: Floating neural particles and synapses that react to mouse movements.
- **Continuous Laser-Trail Borders**: High-energy rotating conic gradient border animations.
- **HUD Corner Brackets**: Sleek sci-fi brackets with interactive hover expansions.
- **Neural Waveform**: Real-time frequency equalizer reflecting live agent reasoning.
- **Interactive Diagram Viewer**: Zoom in/out (60% to 250%), reset, and download SVG diagrams.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python 3.12+**
- **Node.js 18+ & npm**
- **Groq API Key** (Get free at [console.groq.com](https://console.groq.com))

---

### 1. Clone & Setup Backend

```bash
# Clone the repository
git clone https://github.com/umiiwarraich1122/autonomous-ai-software-team.git
cd autonomous-ai-software-team

# Create Python virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure Environment Variables
cp .env.example .env
# Edit .env and set your GROQ_API_KEY=your_groq_api_key_here
```

### 2. Setup Frontend

```bash
cd frontend
npm install
cd ..
```

---

### 3. Run Application

#### Option A: Start Full Interactive Web Studio (Recommended)

```bash
# Terminal 1: Start Flask Backend Server (Port 5000)
python server.py

# Terminal 2: Start React + Vite Frontend (Port 5173)
cd frontend
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser!

#### Option B: Run via CLI CrewAI Multi-Agent Pipeline

```bash
python main.py
```

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/api/status` | Returns system telemetry, backend health, and Groq API key status. |
| `GET` | `/api/requirements` | Retrieves the current active project specification. |
| `POST` | `/api/requirements` | Updates active requirements with custom markdown prompt or preset. |
| `POST` | `/api/run_agent` | Triggers a specific AI agent stage (`agent_id: 1..9`). |
| `GET` | `/api/files` | Lists all generated files and artifacts in `output/`. |
| `GET` | `/api/file_content?path=...` | Reads raw content of a specific artifact file. |

---

## 📂 Project Architecture

```
ai-software-engineering-team/
├── agents/                      # 8 Specialized CrewAI Agents
│   ├── requirements_agent.py
│   ├── architect_agent.py
│   ├── developer_agent.py
│   ├── qa_agent.py
│   ├── security_agent.py
│   ├── performance_agent.py
│   ├── maintainability_agent.py
│   └── coverage_agent.py
├── tasks/                       # Sequential Task Definitions
├── tools/                       # 52 Custom Tool Implementations (11 Categories)
├── crew/                        # CrewAI Assembly Pipeline
├── frontend/                    # Quantum Cyber-Neural React + Vite Studio
│   ├── src/
│   │   ├── components/
│   │   │   ├── QuantumBackground.jsx   # Interactive Canvas Synapse Particles
│   │   │   ├── NeuralWaveform.jsx      # Live Agent Thought Equalizer
│   │   │   ├── MermaidDiagram.jsx      # Interactive Flow & ERD Diagram Viewer
│   │   │   ├── MarkdownRenderer.jsx    # Rich Markdown with Code Copy Snippets
│   │   │   ├── AgentTerminal.jsx       # Cyberpunk Execution Console
│   │   │   └── FileViewerModal.jsx     # Slide-over Code Inspector Modal
│   │   ├── App.jsx                     # Mission Deck State & Workspace
│   │   └── index.css                   # 4 Themes & Cybernetic Design System
├── requirements/                # Active Project Specifications
├── output/                      # Generated Code, Schemas, & Reports
├── server.py                    # Flask REST API Backend
├── main.py                      # CLI Multi-Agent Orchestrator
└── README.md
```

---

## 👤 Author

**Umar Warraich**
- GitHub: [@umiiwarraich1122](https://github.com/umiiwarraich1122)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

 - - - 
 * * C r e a t e d   b y   M   U m a i r   A s h r a f * *  
 