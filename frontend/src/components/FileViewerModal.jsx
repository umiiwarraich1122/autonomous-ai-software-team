import React, { useState } from 'react';

export default function FileViewerModal({ file, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!file) return null;

  const handleCopy = () => {
    if (file.content) {
      navigator.clipboard.writeText(file.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!file.content) return;
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.path ? file.path.split('/').pop() : 'artifact.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getExtension = (path) => {
    const ext = path ? path.split('.').pop().toLowerCase() : '';
    return ext;
  };

  const ext = getExtension(file.path);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-file-info">
            <span className="file-icon-badge">
              {ext === 'py' ? '🐍' : ext === 'md' ? '📄' : ext === 'json' ? '📦' : '📜'}
            </span>
            <div>
              <h3 className="modal-filename">{file.path || 'Artifact Viewer'}</h3>
              <span className="modal-filesize">
                {file.content ? `${file.content.length} characters • ${file.content.split('\n').length} lines` : 'Loading...'}
              </span>
            </div>
          </div>
          <div className="modal-actions">
            <button className="btn-icon" onClick={handleCopy} title="Copy Content">
              {copied ? '✓ Copied' : '📋 Copy'}
            </button>
            <button className="btn-icon" onClick={handleDownload} title="Download File">
              💾 Download
            </button>
            <button className="btn-close" onClick={onClose} title="Close">
              ✕
            </button>
          </div>
        </div>

        <div className="modal-body">
          <pre className="code-viewer-content">
            <code>{file.content || '(File is empty or failed to load)'}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
