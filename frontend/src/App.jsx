import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import mermaid from 'mermaid';
import './index.css';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark'
});

const MermaidChart = ({ chart }) => {
  const [svg, setSvg] = useState('');

  useEffect(() => {
    const renderChart = async () => {
      if (chart) {
        try {
          const id = `mermaid-${Math.random().toString(36).substring(7)}`;
          const { svg: generatedSvg } = await mermaid.render(id, chart);
          setSvg(generatedSvg);
        } catch (err) {
          console.error("Mermaid syntax error", err);
          // Don't crash the whole app on incomplete streaming markdown
        }
      }
    };
    renderChart();
  }, [chart]);

  if (!svg) {
    return <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Rendering diagram...</div>;
  }
  return <div className="mermaid-diagram" dangerouslySetInnerHTML={{ __html: svg }} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', margin: '1rem 0' }} />;
};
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

  // Configuration State
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState('groq');
  const [modelName, setModelName] = useState('llama3-70b-8192');
  const [projectTitle, setProjectTitle] = useState('Task Management API');
  const [requirements, setRequirements] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/status')
      .then(res => res.json())
      .then(data => {
        setServerOnline(true);
      })
      .catch(() => setServerOnline(false));

    fetch('http://localhost:5000/api/requirements')
      .then(res => res.json())
      .then(data => {
        setProjectTitle(data.project_title || 'Task Management API');
        setRequirements(data.requirements || '');
      })
      .catch(err => console.error(err));
  }, []);

  const handleProviderChange = (e) => {
    const prov = e.target.value;
    setProvider(prov);
    if (prov === 'groq') {
      setModelName('llama3-70b-8192');
    } else {
      setModelName('gpt-4o');
    }
  };

  const saveRequirements = async () => {
    try {
      await fetch('http://localhost:5000/api/requirements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: projectTitle, requirements })
      });
      alert('Requirements saved successfully!');
    } catch (err) {
      alert('Error saving requirements.');
    }
  };

  const handleRunAgent = async (isRevision = false) => {
    setIsExecuting(true);
    let newOutput = '';
    setOutputs(prev => ({ ...prev, [activeTab]: '' }));

    if (activeTab === 6) {
      setOutputs(prev => ({ ...prev, [activeTab]: 'Generating Final Engineering Report...\nDone! Check output/final_report directory.' }));
      setHighestCompleted(activeTab);
      setIsExecuting(false);
      return;
    }

    if (activeTab === 5 && !isRevision) {
      newOutput = 'Executing Security Reviewer as representative of the async reviewers...\n\n';
      setOutputs(prev => ({ ...prev, [activeTab]: newOutput }));
    }

    if (activeTab === 1 && !isRevision) {
      await saveRequirements();
    }

    const qsData = {
      agent_id: activeTab,
      api_key: apiKey,
      provider: provider,
      model_name: modelName
    };
    
    if (isRevision && feedback.trim()) {
      qsData.feedback = feedback.trim();
    }

    const qs = new URLSearchParams(qsData).toString();

    const eventSource = new EventSource(`http://localhost:5000/api/run_agent_stream?${qs}`);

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
      setHighestCompleted(activeTab); 
      setIsExecuting(false);
    };
  };

  const handleNextTab = () => {
    if (activeTab < STAGES.length) {
      setActiveTab(activeTab + 1);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '2rem', width: '100%', maxWidth: '1400px', alignItems: 'flex-start' }}>
      
      {/* Configuration Sidebar */}
      <div style={{ width: '320px', background: 'var(--surface-color)', backdropFilter: 'blur(16px)', borderRadius: '24px', padding: '2rem', border: '1px solid rgba(255,255,255,0.1)', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
        <h2 style={{ fontSize: '1.5rem', marginTop: 0, color: 'var(--primary-color)' }}>Settings</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>LLM Provider</label>
          <select value={provider} onChange={handleProviderChange} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '8px' }}>
            <option value="groq">Groq (Fast)</option>
            <option value="openai">OpenAI</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Model</label>
          <select value={modelName} onChange={(e) => setModelName(e.target.value)} style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '8px' }}>
            {provider === 'groq' ? (
              <>
                <option value="llama3-70b-8192">LLaMA-3 70B</option>
                <option value="llama-3.3-70b-versatile">LLaMA-3.3 70B</option>
                <option value="mixtral-8x7b-32768">Mixtral 8x7B</option>
              </>
            ) : (
              <>
                <option value="gpt-4o">GPT-4o</option>
                <option value="gpt-4-turbo">GPT-4 Turbo</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              </>
            )}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>API Key</label>
          <input 
            type="password" 
            placeholder={provider === 'groq' ? "gsk_..." : "sk-..."}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '8px' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Project Title</label>
          <input 
            type="text" 
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '8px' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)' }}>Requirements</label>
          <textarea 
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '8px', minHeight: '150px', resize: 'vertical' }}
          />
          <button onClick={saveRequirements} style={{ background: 'var(--primary-color)', color: 'white', padding: '0.5rem', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '0.5rem' }}>
            Save Requirements
          </button>
        </div>
      </div>

      {/* Main Orchestrator Panel */}
      <div className="glass-container" style={{ flexGrow: 1 }}>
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
          ) : outputs[activeTab] ? (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ flexGrow: 1, overflowY: 'auto' }}>
                <ReactMarkdown
                  components={{
                    code({node, inline, className, children, ...props}) {
                      const match = /language-(\w+)/.exec(className || '')
                      const codeString = String(children).replace(/\n$/, '')
                      
                      if (!inline && match && match[1] === 'mermaid') {
                        return <MermaidChart chart={codeString} />;
                      }
                      
                      return !inline && match ? (
                        <div style={{ position: 'relative' }}>
                          <button 
                            onClick={() => navigator.clipboard.writeText(codeString)}
                            style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', fontSize: '0.8rem', zIndex: 10 }}
                          >
                            Copy
                          </button>
                          <SyntaxHighlighter
                            children={codeString}
                            style={vscDarkPlus}
                            language={match[1]}
                            PreTag="div"
                            {...props}
                          />
                        </div>
                      ) : (
                        <code className={className} {...props} style={{ background: 'rgba(0,0,0,0.3)', padding: '2px 4px', borderRadius: '4px' }}>
                          {children}
                        </code>
                      )
                    }
                  }}
                >
                  {outputs[activeTab]}
                </ReactMarkdown>
              </div>
              
              {!isExecuting && activeTab < 6 && (
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <input 
                    type="text"
                    placeholder={`Give feedback to the ${STAGES.find(s => s.id === activeTab)?.label} to revise their work...`}
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                    style={{ flexGrow: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '8px' }}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleRunAgent(true) }}
                  />
                  <button 
                    onClick={() => handleRunAgent(true)}
                    style={{ background: 'var(--primary-color)', color: 'white', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                    disabled={!feedback.trim()}
                  >
                    Revise
                  </button>
                </div>
              )}
            </div>
          ) : (
            `Ready to execute stage: ${STAGES.find(s => s.id === activeTab)?.label}`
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
    </div>
  );
}

export default App;
