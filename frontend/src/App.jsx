import React, { useState, useEffect } from 'react';
import './index.css';
import MarkdownRenderer from './components/MarkdownRenderer';
import AgentTerminal from './components/AgentTerminal';
import FileViewerModal from './components/FileViewerModal';
import QuantumBackground from './components/QuantumBackground';
import NeuralWaveform from './components/NeuralWaveform';
import MermaidDiagram from './components/MermaidDiagram';

const PRESETS = {
  'task-api': {
    title: 'Task Management REST API',
    requirements: `# Task Management REST API Requirements

## Overview
Build a clean, robust REST API for managing user tasks, to-do items, and project boards.

## Functional Requirements
1. **User Authentication**:
   - Registration and Login with JWT tokens.
   - Password hashing with bcrypt.
2. **Task Management**:
   - Create, Read, Update, Delete tasks (CRUD).
   - Task fields: title, description, priority (low/medium/high), status (pending/in_progress/completed), due_date.
   - Filter and paginate tasks by status, priority, and assigned tags.
3. **Authorization & Multi-Tenancy**:
   - Users can only access, view, and modify their own tasks.
   - Role-based permissions (User vs Admin).

## Non-Functional Requirements
- Written in Python (Flask or FastAPI) with SQLite/PostgreSQL.
- JSON responses with standardized HTTP status codes and error bodies.
- CORS configured for secure frontend cross-origin communication.
- Comprehensive unit and integration test suite with high coverage.`
  },
  'ecommerce': {
    title: 'E-Commerce & Stripe Checkout API',
    requirements: `# E-Commerce Store & Stripe Payment Backend

## Overview
A high-throughput backend API for an online retail store featuring product catalog, cart persistence, and Stripe payment processing.

## Functional Requirements
1. **Product Catalog**:
   - List products with category filtering, search, pagination, and stock inventory counts.
2. **Shopping Cart**:
   - Add, update, and remove items from cart for logged-in users and guest sessions.
3. **Order & Checkout**:
   - Create order from cart items.
   - Process credit card payments via Stripe PaymentIntents API.
   - Webhook handler to confirm payment status and decrement inventory safely.
4. **Customer Orders**:
   - View past order history and invoice receipt.

## Non-Functional Requirements
- Python FastAPI / Flask backend with SQLAlchemy ORM.
- Idempotent payment webhook processing.
- Input validation and rate-limiting on checkout endpoints.`
  },
  'hospital': {
    title: 'Clinic & Patient Appointment System',
    requirements: `# Clinic & Patient Appointment Booking System

## Overview
A healthcare scheduling platform for patients, doctors, and clinic administrators.

## Functional Requirements
1. **Doctor Profiles & Availability**:
   - Doctors can set weekly working hours, specialties, and appointment duration.
2. **Patient Booking**:
   - Patients can browse doctors, view open slots, and book an appointment.
   - Reschedule or cancel appointments up to 24 hours prior.
3. **Admin Dashboard**:
   - Clinic staff can manage doctor schedules, view daily rosters, and mark attendance.
4. **Notifications**:
   - Email/SMS reminder simulation when appointment is confirmed or updated.

## Non-Functional Requirements
- Role-based Access Control (Admin, Doctor, Patient).
- HIPAA-compliant data security considerations (encrypted patient records).
- ACID-compliant database transactions to prevent double booking.`
  },
  'chat-app': {
    title: 'Real-Time Team Collaboration & Chat API',
    requirements: `# Real-Time Team Collaboration & Chat API

## Overview
A messaging backend supporting direct messages, public channels, and live notifications.

## Functional Requirements
1. **Channels & Direct Messages**:
   - Create public and private channels.
   - 1-on-1 direct messaging between team members.
2. **Real-Time Delivery**:
   - WebSocket / Server-Sent Events for instant message delivery and typing indicators.
3. **Message History & Search**:
   - Paginated message history with full-text search capability.
   - Message reactions (emojis) and file attachment metadata.

## Non-Functional Requirements
- High-concurrency async architecture (FastAPI / WebSockets / Redis).
- Token-based WebSocket handshake authentication.`
  },
  'custom': {
    title: 'Custom Engineering Project',
    requirements: `# Custom Project Requirements

## Overview
Describe the software product or backend system you want the AI engineering team to build...

## Key Functional Features
1. Feature 1: Core User Story
2. Feature 2: Business Logic & Processing
3. Feature 3: Data Management & Analytics

## Non-Functional & Architecture Requirements
- Backend: Python (Flask / FastAPI)
- Database: SQLite / PostgreSQL
- Security: JWT Authentication & Input Validation`
  }
};

const THEMES = [
  { id: 'quantum', label: '🌌 Quantum Void', color: '#00f2fe' },
  { id: 'matrix', label: '⚡ Matrix Overdrive', color: '#00ff66' },
  { id: 'cyberpunk', label: '🔥 Cyberpunk 2077', color: '#ff007f' },
  { id: 'solaris', label: '✨ Solaris Supernova', color: '#f59e0b' }
];

const STAGES = [
  {
    id: 1,
    label: 'Requirements',
    role: 'Requirements Analyst',
    avatar: '📋',
    simpleExplain: 'Translates raw user requirements into formal functional specs, user roles, and data entities.',
    tools: ['Read File', 'PDFSearchTool', 'SerperDevTool', 'UnstructuredIO', 'KnowledgeGraph', 'JiraIntegration', 'ConfluenceSearch']
  },
  {
    id: 2,
    label: 'Architecture',
    role: 'System Architect',
    avatar: '🏛️',
    simpleExplain: 'Designs modular architecture, database DDL schemas, tech stack, and RESTful API routes.',
    tools: ['Write File', 'MermaidTool', 'PlantUMLTool', 'Structurizr C4', 'DrawioTool', 'AWS Explorer']
  },
  {
    id: 3,
    label: 'Developer',
    role: 'Senior Developer',
    avatar: '💻',
    simpleExplain: 'Writes production-ready Python backend code, controllers, data models, and business logic.',
    tools: ['Write File', 'Read File', 'CodeInterpreter', 'PythonREPL', 'GitTool', 'E2BSandbox', 'DockerTool', 'StackOverflow']
  },
  {
    id: 4,
    label: 'QA Engineer',
    role: 'Lead QA Engineer',
    avatar: '🧪',
    simpleExplain: 'Creates automated pytest suites, mock tests, and verifies edge-case boundary conditions.',
    tools: ['Execute Tests', 'Read File', 'Write File', 'PytestRunner', 'Hypothesis', 'Playwright', 'Postman']
  },
  {
    id: 5,
    label: 'Security Audit',
    role: 'Security Reviewer',
    avatar: '🛡️',
    simpleExplain: 'Audits source code against OWASP Top 10 vulnerabilities, secrets, and auth flaws.',
    tools: ['Read File', 'Search Code', 'List Files', 'BanditTool', 'Detect-Secrets', 'SafetyTool', 'Semgrep', 'OWASP Check']
  },
  {
    id: 6,
    label: 'Performance',
    role: 'Performance Profiler',
    avatar: '⚡',
    simpleExplain: 'Reviews algorithmic time/space complexity, N+1 queries, async I/O, and caching opportunities.',
    tools: ['Read File', 'Search Code', 'List Files', 'cProfile', 'MemoryProfiler', 'Radon', 'Py-Spy', 'k6 Engine']
  },
  {
    id: 7,
    label: 'Maintainability',
    role: 'Code Quality Specialist',
    avatar: '🧹',
    simpleExplain: 'Evaluates SOLID principles, clean code practices, modularity, and technical debt.',
    tools: ['Read File', 'Search Code', 'List Files', 'Flake8', 'Pylint', 'Black', 'Ruff', 'Bowler', 'SonarQube', 'Mypy']
  },
  {
    id: 8,
    label: 'Test Coverage',
    role: 'Coverage Reviewer',
    avatar: '🎯',
    simpleExplain: 'Inspects line and branch coverage metrics, testing blindspots, and CI/CD gates.',
    tools: ['Read File', 'Search Code', 'List Files', 'CoveragePy', 'AST Branch', 'MutMut', 'Codecov', 'pytest-cov']
  },
  {
    id: 9,
    label: 'Final Report',
    role: 'Consolidated Engineering Report',
    avatar: '📊',
    simpleExplain: 'Combines all outputs into an executive final engineering report with status tables.',
    tools: ['Executive Summary', 'Deliverables Matrix', 'Production Sign-off']
  }
];

export default function App() {
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'quantum';
  });

  const [projectTitle, setProjectTitle] = useState('Task Management API');
  const [requirementsText, setRequirementsText] = useState(PRESETS['task-api'].requirements);
  const [selectedPreset, setSelectedPreset] = useState('task-api');
  const [isEditingReq, setIsEditingReq] = useState(false);
  const [isSavingReq, setIsSavingReq] = useState(false);

  const [activeTab, setActiveTab] = useState(1);
  const [completedStages, setCompletedStages] = useState(new Set());
  const [stageOutputs, setStageOutputs] = useState({});
  const [stageLogs, setStageLogs] = useState({});
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeExecutingAgent, setActiveExecutingAgent] = useState(null);
  const [activeTool, setActiveTool] = useState(null);

  const [serverOnline, setServerOnline] = useState(false);
  const [hasGroqKey, setHasGroqKey] = useState(false);
  const [generatedFiles, setGeneratedFiles] = useState([]);
  const [selectedFileForModal, setSelectedFileForModal] = useState(null);
  const [activeViewMode, setActiveViewMode] = useState('spec'); // 'spec' | 'terminal' | 'files' | 'raw'
  const [copiedStageOutput, setCopiedStageOutput] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('app_theme', currentTheme);
  }, [currentTheme]);

const API_BASE = import.meta.env.VITE_API_BASE_URL !== undefined ? import.meta.env.VITE_API_BASE_URL : '';

  useEffect(() => {
    fetchStatus();
    fetchRequirements();
    fetchFiles();
  }, []);

  const fetchStatus = () => {
    fetch(`${API_BASE}/api/status`)
      .then(res => res.json())
      .then(data => {
        setServerOnline(data.status === 'online');
        setHasGroqKey(!!data.has_groq_key);
        if (data.current_project) setProjectTitle(data.current_project);
      })
      .catch(() => setServerOnline(false));
  };

  const fetchRequirements = () => {
    fetch(`${API_BASE}/api/requirements`)
      .then(res => res.json())
      .then(data => {
        if (data.project_title) setProjectTitle(data.project_title);
        if (data.requirements) setRequirementsText(data.requirements);
      })
      .catch(console.error);
  };

  const fetchFiles = () => {
    fetch(`${API_BASE}/api/files`)
      .then(res => res.json())
      .then(data => {
        setGeneratedFiles(data.files || []);
      })
      .catch(console.error);
  };

  const handlePresetSelect = (key) => {
    setSelectedPreset(key);
    if (PRESETS[key]) {
      setProjectTitle(PRESETS[key].title);
      setRequirementsText(PRESETS[key].requirements);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setRequirementsText(event.target.result);
      setProjectTitle(file.name.replace(/\.[^/.]+$/, ""));
      setSelectedPreset('custom');
    };
    reader.readAsText(file);
  };

  const handleSaveRequirements = async () => {
    setIsSavingReq(true);
    try {
      const res = await fetch(`${API_BASE}/api/requirements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: projectTitle, requirements: requirementsText })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setIsEditingReq(false);
        setStageOutputs({});
        setCompletedStages(new Set());
        setActiveTab(1);
        fetchFiles();
      }
    } catch (err) {
      alert('Error saving requirements: ' + err.message);
    } finally {
      setIsSavingReq(false);
    }
  };

  const addLog = (stageId, message, type = 'info', tag = 'AGENT') => {
    const time = new Date().toLocaleTimeString();
    setStageLogs(prev => ({
      ...prev,
      [stageId]: [...(prev[stageId] || []), { timestamp: time, message, type, tag }]
    }));
  };

  const runSingleAgent = async (stageId) => {
    const stage = STAGES.find(s => s.id === stageId);
    if (!stage) return;

    setActiveExecutingAgent(stage.role);
    addLog(stageId, `Initiating quantum neural session for '${stage.role}'`, 'info', 'START');

    if (stage.tools && stage.tools.length > 0) {
      const sampleTool = stage.tools[0];
      setActiveTool(sampleTool);
      addLog(stageId, `Executing tool protocol: [${sampleTool}]...`, 'tool', 'TOOL');
    }

    try {
      const res = await fetch(`${API_BASE}/api/run_agent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agent_id: stageId })
      });

      const data = await res.json();
      if (data.status === 'success') {
        setStageOutputs(prev => ({ ...prev, [stageId]: data.output }));
        setCompletedStages(prev => new Set([...prev, stageId]));
        addLog(stageId, `Stage ${stageId} completed successfully. Artifacts synchronized.`, 'success', 'DONE');
        fetchFiles();
      } else {
        throw new Error(data.message || 'Execution error');
      }
    } catch (error) {
      addLog(stageId, `Failure in agent execution: ${error.message}`, 'error', 'ERROR');
      setStageOutputs(prev => ({
        ...prev,
        [stageId]: `❌ Execution Error: ${error.message}\nPlease check backend server status and logs.`
      }));
    } finally {
      setActiveTool(null);
      setActiveExecutingAgent(null);
    }
  };

  const handleRunCurrentStage = async () => {
    setIsExecuting(true);
    await runSingleAgent(activeTab);
    setIsExecuting(false);
  };

  const handleRunAllPipeline = async () => {
    setIsExecuting(true);
    for (let step = 1; step <= 9; step++) {
      setActiveTab(step);
      await runSingleAgent(step);
    }
    setIsExecuting(false);
  };

  const handleOpenFileViewer = async (filePath) => {
    try {
      const res = await fetch(`${API_BASE}/api/file_content?path=${encodeURIComponent(filePath)}`);
      const data = await res.json();
      setSelectedFileForModal(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopyCurrentOutput = () => {
    const content = stageOutputs[activeTab];
    if (content) {
      navigator.clipboard.writeText(content);
      setCopiedStageOutput(true);
      setTimeout(() => setCopiedStageOutput(false), 2000);
    }
  };

  const handleExportFullReport = () => {
    const finalReport = stageOutputs[9] || stageOutputs[activeTab] || '';
    if (!finalReport) {
      alert('Please run the workflow or Final Report stage first to generate the report!');
      return;
    }
    const blob = new Blob([finalReport], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectTitle.toLowerCase().replace(/\s+/g, '_')}_engineering_report.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const currentStage = STAGES.find(s => s.id === activeTab) || STAGES[0];
  const currentOutput = stageOutputs[activeTab];
  const currentLogs = stageLogs[activeTab] || [];

  return (
    <div className="quantum-app-wrapper" data-theme={currentTheme}>
      {/* Animated Quantum Background & Particle Synapse Canvas */}
      <QuantumBackground theme={currentTheme} />

      <div className="app-container">
        {/* Top Navbar & System Telemetry & Theme Switcher */}
        <nav className="top-navbar">
          <div className="brand-section">
            <div className="brand-icon-wrapper">
              🌌
            </div>
            <div className="brand-info">
              <h1>Quantum AI Engineering Studio</h1>
              <p>Autonomous Multi-Agent Neural Architecture & Development</p>
            </div>
          </div>

          <div className="telemetry-section">
            {/* Theme Switcher Pills */}
            <div className="theme-selector-pill">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className={`theme-choice-btn ${currentTheme === t.id ? 'active' : ''}`}
                  onClick={() => setCurrentTheme(t.id)}
                >
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div className={`telemetry-pill ${serverOnline ? 'status-online' : 'status-offline'}`}>
              <span className="pulse-dot" />
              <span>{serverOnline ? 'Backend Online (Port 5000)' : 'Backend Offline'}</span>
            </div>

            <div className="telemetry-pill ai-badge">
              <span>⚡ {hasGroqKey ? 'Groq AI (Llama-3.3-70B)' : 'Simulation Mode'}</span>
            </div>

            <div className="telemetry-pill">
              <span>📦 {generatedFiles.length} Artifacts</span>
            </div>
          </div>

          <div className="header-actions">
            <button
              className="btn btn-primary"
              onClick={handleRunAllPipeline}
              disabled={isExecuting || !serverOnline}
            >
              {isExecuting ? '⏳ Executing Pipeline...' : '▶ Launch Complete Agent Swarm'}
            </button>
          </div>
        </nav>

        {/* Project Requirements Architect Studio (HUD Card) */}
        <section className="laser-border-card is-active-card">
          <div className="laser-border-inner hud-card">
            <div className="studio-header">
              <div>
                <span className="meta-tag">
                  <span>✦</span> ACTIVE QUANTUM PROJECT BLUEPRINT
                </span>
                <div className="project-title-display">
                  <span>🚀 {projectTitle}</span>
                </div>
              </div>

              <div className="studio-action-row" style={{ display: 'flex', gap: '10px' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setIsEditingReq(!isEditingReq)}
                >
                  {isEditingReq ? '✕ Close Studio' : '✏️ Modify / Choose Architecture Preset'}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={handleExportFullReport}
                  title="Download Markdown Report"
                >
                  📥 Export Spec
                </button>
              </div>
            </div>

            {isEditingReq ? (
              <div className="requirements-editor-form">
                <div>
                  <span className="meta-tag">🎯 Quick Industry Architecture Presets:</span>
                  <div className="preset-chip-grid">
                    {Object.keys(PRESETS).map(key => (
                      <button
                        key={key}
                        type="button"
                        className={`preset-chip ${selectedPreset === key ? 'active' : ''}`}
                        onClick={() => handlePresetSelect(key)}
                      >
                        {PRESETS[key].title}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '14px', alignItems: 'flex-end' }}>
                  <div>
                    <span className="meta-tag">Project Name:</span>
                    <input
                      type="text"
                      className="input-text-field"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="e.g. Distributed Auth Service"
                    />
                  </div>

                  <div>
                    <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
                      📁 Upload .md / .txt
                      <input type="file" accept=".md,.txt" onChange={handleFileUpload} style={{ display: 'none' }} />
                    </label>
                  </div>
                </div>

                <div>
                  <span className="meta-tag">Requirements Document (Markdown Specification):</span>
                  <textarea
                    className="textarea-field"
                    rows={9}
                    value={requirementsText}
                    onChange={(e) => setRequirementsText(e.target.value)}
                    placeholder="Provide functional requirements, entity schemas, constraints..."
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setIsEditingReq(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={handleSaveRequirements}
                    disabled={isSavingReq}
                  >
                    {isSavingReq ? 'Saving...' : '💾 Save & Set Active Blueprint'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="studio-preview-box">
                <span style={{ maxWidth: '85%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {requirementsText.replace(/\n+/g, ' ').slice(0, 180)}...
                </span>
                <span className="meta-tag" style={{ cursor: 'pointer' }} onClick={() => setIsEditingReq(true)}>
                  Click to edit &gt;
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Multi-Agent Visual Pipeline Stepper (9 Holographic Nodes) */}
        <section className="pipeline-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="meta-tag">
              <span>✦</span> AUTONOMOUS AGENT WORKFLOW PIPELINE
            </span>
            <span className="meta-tag">
              {completedStages.size} / {STAGES.length} STAGES CONVERGED
            </span>
          </div>

          <div className="pipeline-stepper-track">
            {STAGES.map((stage) => {
              const isActive = stage.id === activeTab;
              const isDone = completedStages.has(stage.id);
              const isCurrentlyRunning = isExecuting && activeExecutingAgent === stage.role;

              return (
                <div
                  key={stage.id}
                  className={`stage-step-card hud-card ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`}
                  onClick={() => !isExecuting && setActiveTab(stage.id)}
                >
                  <div className="step-card-top">
                    <span className="step-icon-circle">{stage.avatar}</span>
                    <span className="step-number-pill">0{stage.id}</span>
                  </div>

                  <div>
                    <div className="step-card-title">{stage.label}</div>
                    <div className="step-card-role">{stage.role}</div>
                  </div>

                  <div className="step-status-footer">
                    <span className={`status-indicator ${isCurrentlyRunning ? 'running' : isDone ? 'done' : 'idle'}`} />
                    <span>
                      {isCurrentlyRunning ? 'COMPUTING' : isDone ? 'CONVERGED' : 'STANDBY'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Main Stage Inspector & Action Deck */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="hud-card stage-control-banner">
            <div className="active-agent-info">
              <div className="agent-large-avatar">
                {currentStage.avatar}
              </div>
              <div className="agent-text-details">
                <h2>Stage {currentStage.id}: {currentStage.role}</h2>
                <p>{currentStage.simpleExplain}</p>
                <div className="agent-tools-container">
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginRight: '4px' }}>Protocols:</span>
                  {currentStage.tools.map((tool, idx) => (
                    <span key={idx} className="tool-badge">{tool}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              {/* Live Neural Waveform Equalizer */}
              <NeuralWaveform
                isRunning={isExecuting && activeExecutingAgent === currentStage.role}
                label={currentStage.role}
              />

              <div className="stage-action-buttons">
                <button
                  className="btn btn-secondary"
                  onClick={handleCopyCurrentOutput}
                  disabled={!currentOutput}
                >
                  {copiedStageOutput ? '✓ Copied' : '📋 Copy Output'}
                </button>

                <button
                  className="btn btn-primary"
                  onClick={handleRunCurrentStage}
                  disabled={isExecuting || !serverOnline}
                >
                  {isExecuting && activeExecutingAgent === currentStage.role ? (
                    '⏳ Neural Synthesis In Progress...'
                  ) : (
                    `⚡ Trigger Stage ${currentStage.id} (${currentStage.label})`
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Workspace Content View */}
          <div className="hud-card workspace-content-card">
            <div className="workspace-toolbar">
              <div className="nav-tabs-group">
                <button
                  className={`tab-btn ${activeViewMode === 'spec' ? 'active' : ''}`}
                  onClick={() => setActiveViewMode('spec')}
                >
                  📄 Formatted Specification & Blueprints
                </button>
                <button
                  className={`tab-btn ${activeViewMode === 'diagrams' ? 'active' : ''}`}
                  onClick={() => setActiveViewMode('diagrams')}
                >
                  📊 Flow & ERD Diagrams
                </button>
                <button
                  className={`tab-btn ${activeViewMode === 'terminal' ? 'active' : ''}`}
                  onClick={() => setActiveViewMode('terminal')}
                >
                  🖥️ Quantum Neural Terminal & Telemetry
                </button>
                <button
                  className={`tab-btn ${activeViewMode === 'files' ? 'active' : ''}`}
                  onClick={() => setActiveViewMode('files')}
                >
                  📁 Workspace Artifacts ({generatedFiles.length})
                </button>
                <button
                  className={`tab-btn ${activeViewMode === 'raw' ? 'active' : ''}`}
                  onClick={() => setActiveViewMode('raw')}
                >
                  📝 Raw Output Stream
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="meta-tag">
                  {currentOutput ? `${currentOutput.length} characters` : '0 characters'}
                </span>
              </div>
            </div>

            <div className="workspace-viewer-area">
              {activeViewMode === 'spec' && (
                <MarkdownRenderer content={currentOutput} />
              )}

              {activeViewMode === 'diagrams' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                      ⚡ System Request & Architectural Flow Diagram
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '14px' }}>
                      Visual flow of HTTP client requests, authentication gateway, controllers, business services, and database persistence.
                    </p>
                    <MermaidDiagram
                      chart={`flowchart TD
  Client["Client / Web Browser / Mobile App"] -->|HTTPS Request + Bearer JWT| Gateway["API Gateway & CORS Layer"]
  Gateway --> AuthMiddleware{"JWT Authenticated?"}
  AuthMiddleware -->|No / Invalid| Err401["401 Unauthorized Error Response"]
  AuthMiddleware -->|Yes / Valid Token| Router["API Route Dispatcher"]
  
  Router --> AuthCtrl["Auth Controller /login /register"]
  Router --> CoreCtrl["Core API Controller /tasks /orders"]
  Router --> UserCtrl["User Profile Controller"]
  
  AuthCtrl -->|Bcrypt Password Validation| UserDAO[("Users Table")]
  CoreCtrl -->|Business Logic Validation| ServiceLayer["Service & Controller Layer"]
  ServiceLayer -->|ACID DB Queries| PrimaryDB[("Primary Database")]
  ServiceLayer -->|Cache Hot Data| RedisCache[("Redis In-Memory Cache")]
  
  PrimaryDB -->|Return Results| ServiceLayer
  ServiceLayer -->|Format JSON Payload| ResponseFormatter["JSON Response Formatter"]
  ResponseFormatter -->|HTTP 200 / 201 Success| Client`}
                    />
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                      🗄️ Database Entity-Relationship Diagram (ERD)
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '14px' }}>
                      Relational data model entities, primary keys (PK), foreign keys (FK), columns, and 1-to-N relationships.
                    </p>
                    <MermaidDiagram
                      chart={`erDiagram
  USER ||--o{ TASK : "owns"
  USER ||--o{ AUDIT_LOG : "triggers"
  TASK ||--o{ TAG : "categorized"
  
  USER {
    int id PK
    string username
    string email
    string password_hash
    string role
    datetime created_at
  }
  
  TASK {
    int id PK
    int user_id FK
    string title
    string description
    string priority
    string status
    datetime due_date
    datetime created_at
    datetime updated_at
  }

  TAG {
    int id PK
    int task_id FK
    string name
    string color_hex
  }

  AUDIT_LOG {
    int id PK
    int user_id FK
    string action
    string ip_address
    datetime timestamp
  }`}
                    />
                  </div>
                </div>
              )}

              {activeViewMode === 'terminal' && (
                <AgentTerminal
                  logs={currentLogs}
                  isRunning={isExecuting && activeExecutingAgent === currentStage.role}
                  agentName={currentStage.role}
                  activeTool={activeTool}
                />
              )}

              {activeViewMode === 'files' && (
                <div className="artifacts-explorer-grid">
                  {generatedFiles && generatedFiles.length > 0 ? (
                    generatedFiles.map((file, idx) => {
                      const ext = file.name.split('.').pop();
                      return (
                        <div
                          key={idx}
                          className="artifact-file-card hud-card"
                          onClick={() => handleOpenFileViewer(file.path)}
                        >
                          <div className="artifact-card-top">
                            <div className="artifact-file-icon">
                              {ext === 'py' ? '🐍' : ext === 'md' ? '📄' : ext === 'json' ? '📦' : '📜'}
                            </div>
                            <div className="artifact-meta-text">
                              <h4>{file.name}</h4>
                              <p>{file.path}</p>
                            </div>
                          </div>

                          <div className="artifact-card-footer">
                            <span>{(file.size / 1024).toFixed(1)} KB</span>
                            <span className="view-badge">Inspect Artifact &gt;</span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="no-content-state" style={{ gridColumn: '1 / -1' }}>
                      <div className="empty-icon">📂</div>
                      <h3>No Artifacts Generated In output/</h3>
                      <p>Run agent stages to generate specifications, schemas, tests, and source code files.</p>
                    </div>
                  )}
                </div>
              )}

              {activeViewMode === 'raw' && (
                <div className="code-block-wrapper">
                  <div className="code-block-header">
                    <span className="code-lang-badge">RAW OUTPUT STREAM</span>
                    <button className="btn-copy-snippet" onClick={handleCopyCurrentOutput}>
                      {copiedStageOutput ? '✓ Copied' : '📋 Copy Stream'}
                    </button>
                  </div>
                  <pre className="code-block-pre">
                    <code>{currentOutput || '(No raw content available for this stage)'}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* File Inspector Modal */}
        {selectedFileForModal && (
          <FileViewerModal
            file={selectedFileForModal}
            onClose={() => setSelectedFileForModal(null)}
          />
        )}
      </div>

      <footer style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <p>Created by M Umair Ashraf</p>
      </footer>
    </div>
  );
}
