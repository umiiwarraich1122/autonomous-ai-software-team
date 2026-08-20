import React, { useEffect, useRef } from 'react';

export default function AgentTerminal({ logs, isRunning, agentName, activeTool }) {
  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  return (
    <div className="agent-terminal-card">
      <div className="terminal-topbar">
        <div className="terminal-controls">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="terminal-title">
          <span>agent_runtime://{agentName ? agentName.toLowerCase().replace(/\s+/g, '_') : 'system'}.sh</span>
        </div>
        <div className="terminal-status">
          {isRunning ? (
            <span className="terminal-live-badge">
              <span className="pulse-indicator" /> RUNNING
            </span>
          ) : (
            <span className="terminal-idle-badge">IDLE</span>
          )}
        </div>
      </div>

      <div className="terminal-body">
        {activeTool && isRunning && (
          <div className="active-tool-banner">
            <span className="tool-spinner">⚙️</span>
            <span>Invoking Tool: <strong>{activeTool}</strong></span>
          </div>
        )}

        <div className="terminal-log-stream">
          {logs && logs.length > 0 ? (
            logs.map((log, idx) => (
              <div key={idx} className={`log-line log-${log.type || 'info'}`}>
                <span className="log-timestamp">{log.timestamp || '00:00:00'}</span>
                <span className={`log-tag tag-${log.type || 'info'}`}>
                  [{log.tag || 'SYSTEM'}]
                </span>
                <span className="log-message">{log.message}</span>
              </div>
            ))
          ) : (
            <div className="terminal-placeholder">
              <p>⚡ Agent session initialized. Ready to execute workflow instructions.</p>
              <p className="subtle">Click "Run Stage" or "Run Complete Pipeline" to start the autonomous agents.</p>
            </div>
          )}
          {isRunning && (
            <div className="terminal-cursor-line">
              <span className="terminal-prompt">&gt;</span>
              <span className="blinking-cursor">▋</span>
            </div>
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>
    </div>
  );
}
