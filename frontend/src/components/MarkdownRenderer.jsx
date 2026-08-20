import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import MermaidDiagram from './MermaidDiagram';

export default function MarkdownRenderer({ content }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!content) {
    return (
      <div className="no-content-state">
        <div className="empty-icon">📂</div>
        <h3>No Output Generated Yet</h3>
        <p>Run this stage or launch the full pipeline to generate the specification and code artifacts.</p>
      </div>
    );
  }

  return (
    <div className="rich-markdown-container">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => (
            <h1 className="markdown-h1" {...props}>
              <span className="heading-hash">#</span>
              <span>{props.children}</span>
            </h1>
          ),
          h2: ({ node, ...props }) => (
            <h2 className="markdown-h2" {...props}>
              <span className="heading-hash">##</span>
              <span>{props.children}</span>
            </h2>
          ),
          h3: ({ node, ...props }) => (
            <h3 className="markdown-h3" {...props} />
          ),
          h4: ({ node, ...props }) => (
            <h4 className="markdown-h4" {...props} />
          ),
          p: ({ node, ...props }) => (
            <p className="markdown-p" {...props} />
          ),
          table: ({ node, ...props }) => (
            <div className="table-wrapper">
              <table className="styled-table" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => <th className="styled-th" {...props} />,
          td: ({ node, ...props }) => <td className="styled-td" {...props} />,
          blockquote: ({ node, ...props }) => (
            <blockquote className="styled-blockquote" {...props} />
          ),
          code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const codeString = String(children).replace(/\n$/, '');
            const blockId = Math.random().toString(36).substring(2, 9);
            const lang = match ? match[1].toLowerCase() : '';

            // If it's a mermaid diagram, render it visually!
            if (!inline && (lang === 'mermaid' || codeString.startsWith('graph ') || codeString.startsWith('flowchart ') || codeString.startsWith('erDiagram') || codeString.startsWith('sequenceDiagram') || codeString.startsWith('classDiagram'))) {
              return <MermaidDiagram chart={codeString} id={blockId} />;
            }

            if (!inline && (match || codeString.includes('\n'))) {
              const lang = match ? match[1] : 'code';
              return (
                <div className="code-block-wrapper">
                  <div className="code-block-header">
                    <span className="code-lang-badge">
                      <span className="code-lang-dot" />
                      {lang.toUpperCase()}
                    </span>
                    <button
                      className="btn-copy-snippet"
                      onClick={() => handleCopy(codeString, blockId)}
                    >
                      {copiedId === blockId ? '✓ Copied' : '📋 Copy'}
                    </button>
                  </div>
                  <pre className="code-block-pre">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                </div>
              );
            }
            return (
              <code className="inline-code" {...props}>
                {children}
              </code>
            );
          },
          ul: ({ node, ...props }) => <ul className="styled-ul" {...props} />,
          ol: ({ node, ...props }) => <ol className="styled-ol" {...props} />,
          li: ({ node, ...props }) => <li className="styled-li" {...props} />,
          hr: ({ node, ...props }) => <hr className="styled-hr" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
