import React from 'react';

export default function NeuralWaveform({ isRunning, label = 'Neural Processing' }) {
  const bars = [40, 75, 55, 90, 65, 80, 45, 95, 70, 85, 50, 60, 92, 78, 62, 88];

  return (
    <div className={`neural-waveform-container ${isRunning ? 'active-computing' : 'idle-computing'}`}>
      <div className="waveform-header">
        <span className="waveform-dot" />
        <span className="waveform-title">{label}</span>
        <span className="waveform-freq">{isRunning ? '4.8 GHz • ACTIVE' : 'STANDBY'}</span>
      </div>

      <div className="waveform-bars">
        {bars.map((height, idx) => (
          <div
            key={idx}
            className="waveform-bar"
            style={{
              '--bar-height': `${height}%`,
              '--bar-delay': `${(idx * 0.08).toFixed(2)}s`,
              '--bar-duration': isRunning ? '0.6s' : '2.2s'
            }}
          />
        ))}
      </div>
    </div>
  );
}
