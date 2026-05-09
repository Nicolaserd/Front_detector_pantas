import React from 'react';

export const StatusBar: React.FC = () => {
  return (
    <footer className="status-bar">
      <div className="status-item">
        <span className="label">VERSIÓN_NÚCLEO:</span>
        <span className="value">v4.2.1-ESTABLE</span>
      </div>
      <div className="status-item">
        <span className="label">LOC:</span>
        <span className="value">W-34.05 / L-118.24</span>
      </div>
      <div className="status-item">
        <span className="label">TIEMPO_ACTIVIDAD:</span>
        <span className="value">00:24:12:05</span>
      </div>
      <style>{`
        .status-bar {
          height: 24px;
          background: var(--color-surface-container);
          border-top: 1px solid var(--color-outline);
          display: flex;
          align-items: center;
          padding: 0 var(--gutter);
          gap: 24px;
          font-size: 9px;
          color: var(--color-on-surface-variant);
        }
        .status-item {
          display: flex;
          gap: 6px;
        }
        .status-item .value {
          color: var(--color-primary-dim);
        }
      `}</style>
    </footer>
  );
};
