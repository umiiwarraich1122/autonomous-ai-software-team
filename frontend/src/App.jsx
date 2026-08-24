import { useState, useEffect } from 'react';
import './index.css';

const STAGES = [
  { id: 1, label: 'Extractor' },
  { id: 2, label: 'Architect' },
  { id: 3, label: 'Developer' },
  { id: 4, label: 'QA Tester' },
  { id: 5, label: 'Reviewers (Async)' },
  { id: 6, label: 'Final Report' },
];

function App() {
  const [activeTab, setActiveTab] = useState(1);
  const [highestCompleted, setHighestCompleted] = useState(0);
  const [outputs, setOutputs] = useState({});
  const [isExecuting, setIsExecuting] = useState(false);
  const [serverOnline, setServerOnline] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/status')
      .then(res => res.json())
      .then(() => setServerOnline(true))
      .catch(() => setServerOnline(false));
  }, []);

  const handleRunAgent = () => {
    setIsExecuting(true);
    let newOutput = '';
    setOutputs(prev => ({ ...prev, [activeTab]: '' }));

    if (activeTab === 6) {
      setOutputs(prev => ({ ...prev, [activeTab]: 'Generating Final Engineering Report...\nDone! Check output/final_report directory.' }));
      setHighestCompleted(activeTab);
      setIsExecuting(false);
      return;
    }

    if (activeTab === 5) {
      newOutput = 'Executing Security Reviewer as representative of the async reviewers...\n\n';
      setOutputs(prev => ({ ...prev, [activeTab]: newOutput }));
    }

    const eventSource = new EventSource(`http://localhost:5000/api/run_agent_stream?agent_id=${activeTab}`);

    eventSource.onmessage = (event) => {
      if (event.data === '[DONE]') {
        eventSource.close();
        setHighestCompleted(activeTab);
        setIsExecuting(false);
      } else {
        const chunk = event.data.replace(/<br>/g, '\n');
        newOutput += chunk;
        setOutputs(prev => ({ ...prev, [activeTab]: newOutput }));
      }
    };

    eventSource.onerror = (error) => {
      console.error("SSE Error:", error);
      eventSource.close();
      setOutputs(prev => ({ ...prev, [activeTab]: newOutput + '\n\n[Stream Complete/Error]' }));
      setHighestCompleted(activeTab); // assume it finished if stream closes
      setIsExecuting(false);
    };
  };

  const handleNextTab = () => {
    if (activeTab < STAGES.length) {
      setActiveTab(activeTab + 1);
    }
  };

  return (
    <div className="glass-container">
      <header className="header">
        <h1>CrewAI Team Orchestrator</h1>
        <p>Step-by-step execution of the Software Engineering Team</p>
        {!serverOnline && (
          <p style={{ color: '#ef4444', fontSize: '0.9rem', marginTop: '1rem' }}>
            Warning: Backend server offline. Run `python server.py` to enable AI execution.
          </p>
        )}
      </header>

      <div className="progress-tracker">
        {STAGES.map((stage) => {
          const isActive = stage.id === activeTab;
          const isCompleted = stage.id <= highestCompleted;
          const isClickable = stage.id <= highestCompleted + 1;

          return (
            <div 
              key={stage.id} 
              className={`step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              style={{ cursor: isClickable ? 'pointer' : 'not-allowed' }}
              onClick={() => {
                if (isClickable && !isExecuting) setActiveTab(stage.id);
              }}
            >
              <div className="step-circle">
                {isCompleted ? '✓' : stage.id}
              </div>
              <span className="step-label">{stage.label}</span>
            </div>
          );
        })}
      </div>

      <div className="content-area">
        {isExecuting && !outputs[activeTab] ? (
          <div className="loader-container">
            <div className="spinner"></div>
            <p>Agent is initializing...</p>
          </div>
        ) : (
          outputs[activeTab] || `Ready to execute stage: ${STAGES.find(s => s.id === activeTab)?.label}`
        )}
      </div>

      <div className="action-container" style={{ display: 'flex', gap: '1rem' }}>
        {activeTab > highestCompleted && !isExecuting && (
          <button className="btn-next" onClick={handleRunAgent}>
            Execute
          </button>
        )}

        <button 
          className="btn-next" 
          onClick={handleNextTab}
          disabled={activeTab > highestCompleted || activeTab === STAGES.length || isExecuting}
          style={{ 
            opacity: (activeTab > highestCompleted || activeTab === STAGES.length || isExecuting) ? 0.5 : 1,
            cursor: (activeTab > highestCompleted || activeTab === STAGES.length || isExecuting) ? 'not-allowed' : 'pointer'
          }}
        >
          Next
        </button>

        {activeTab === STAGES.length && highestCompleted === STAGES.length && !isExecuting && (
          <p style={{ color: 'var(--success-color)', fontWeight: 'bold', alignSelf: 'center' }}>Workflow Complete!</p>
        )}
      </div>

      <footer style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <p>Created by M Umair Ashraf</p>
      </footer>
    </div>
  );
}

export default App;
