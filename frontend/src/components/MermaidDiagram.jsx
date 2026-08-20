import React, { useEffect, useRef, useState } from 'react';

export default function MermaidDiagram({ chart, id = 'mermaid-chart' }) {
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState('');
  const [error, setError] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [copied, setCopied] = useState(false);
  const chartId = useRef(`mermaid-svg-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    if (!chart) return;

    const renderChart = async () => {
      try {
        setError(null);
        if (window.mermaid) {
          window.mermaid.initialize({
            startOnLoad: false,
            theme: 'dark',
            securityLevel: 'loose',
            suppressErrorRendering: true,
            themeVariables: {
              primaryColor: '#00f2fe',
              primaryTextColor: '#ffffff',
              primaryBorderColor: '#00f2fe',
              lineColor: '#38bdf8',
              secondaryColor: '#8b5cf6',
              tertiaryColor: '#10b981',
              background: '#040814',
              mainBkg: '#070f26',
              nodeBorder: '#00f2fe',
              clusterBkg: '#0b1638',
              clusterBorder: '#8b5cf6',
              fontSize: '14px',
              fontFamily: 'JetBrains Mono, Outfit, sans-serif'
            }
          });

          // Clean chart code
          let cleanChart = chart.trim().replace(/^```mermaid\s*/i, '').replace(/```$/, '').trim();

          // Remove any stray error divs that mermaid creates in body
          const strayErrors = document.querySelectorAll('[id^="dmermaid"], [id^="d_mermaid"]');
          strayErrors.forEach(el => el.remove());

          const { svg } = await window.mermaid.render(chartId.current, cleanChart);
          setSvgContent(svg);
        } else {
          // Retry if mermaid CDN script is still loading
          setTimeout(renderChart, 250);
        }
      } catch (err) {
        console.warn('Mermaid render error intercepted:', err);
        setError(err.message || 'Diagram syntax error');
        // Clean any error DOM injected by mermaid
        const strayErrors = document.querySelectorAll('[id^="dmermaid"], [id^="d_mermaid"], .error-icon, .error-text');
        strayErrors.forEach(el => {
          if (el.parentNode === document.body) el.remove();
        });
      }
    };

    renderChart();
  }, [chart]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(chart);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = () => {
    if (!svgContent) return;
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagram_${Date.now()}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mermaid-diagram-card hud-card">
      <div className="diagram-toolbar">
        <div className="diagram-title-badge">
          <span className="diagram-dot" />
          <span>📊 INTERACTIVE ARCHITECTURE / ERD DIAGRAM</span>
        </div>

        <div className="diagram-controls">
          <button className="btn-icon" onClick={() => setZoom(prev => Math.max(0.6, prev - 0.15))} title="Zoom Out">
            🔍 -
          </button>
          <span className="zoom-level">{(zoom * 100).toFixed(0)}%</span>
          <button className="btn-icon" onClick={() => setZoom(prev => Math.min(2.5, prev + 0.15))} title="Zoom In">
            🔍 +
          </button>
          <button className="btn-icon" onClick={() => setZoom(1)} title="Reset Zoom">
            ↺ Reset
          </button>
          <button className="btn-icon" onClick={handleCopyCode} title="Copy Mermaid Code">
            {copied ? '✓ Copied' : '📋 Code'}
          </button>
          <button className="btn-icon" onClick={handleDownloadSvg} title="Download SVG Diagram">
            💾 SVG
          </button>
        </div>
      </div>

      <div className="diagram-canvas-wrapper" ref={containerRef}>
        {error ? (
          <div className="diagram-error-box">
            <p style={{ marginBottom: '8px', color: '#f87171' }}>⚠️ Diagram syntax rendered in raw mode:</p>
            <pre className="code-viewer-content"><code>{chart}</code></pre>
          </div>
        ) : svgContent ? (
          <div
            className="diagram-svg-container"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center top' }}
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="diagram-loading">
            <span className="tool-spinner">⚙️</span>
            <span>Synthesizing Visual Neural Diagram...</span>
          </div>
        )}
      </div>
    </div>
  );
}
