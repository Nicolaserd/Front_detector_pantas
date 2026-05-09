import React from 'react';
import { SectionTitle, NeonBadge } from '../ui';
import type { WebSocketStatus } from '../../types/analysis';

interface HeaderProps {
  wsStatus: WebSocketStatus;
}

export const Header: React.FC<HeaderProps> = ({ wsStatus }) => {
  return (
    <header className="app-header">
      <div className="header-left">
        <SectionTitle>NEON VISION CONSOLE</SectionTitle>
        <div className="header-meta">
          <NeonBadge color={wsStatus === 'connected' ? 'secondary' : wsStatus === 'error' ? 'error' : 'primary'}>
            <span className={`status-pip ${wsStatus}`}></span>
            {wsStatus === 'connected' ? 'CONECTADO' : 
             wsStatus === 'connecting' ? 'CONECTANDO' : 
             wsStatus === 'error' ? 'ERROR' : 'DESCONECTADO'}
          </NeonBadge>
          <span className="meta-text">VISIÓN_TIEMPO_REAL_V4</span>
        </div>
      </div>
      <div className="header-right">
        <div className="time-info">
          <span className="label">HORA_SISTEMA:</span>
          <span className="value">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>
      <style>{`
        .app-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--unit) var(--gutter);
          background: rgba(13, 21, 21, 0.8);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--color-outline);
          height: 60px;
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: var(--gutter);
        }
        .header-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          border-left: 1px solid var(--color-outline);
          padding-left: var(--gutter);
        }
        .meta-text {
          font-size: 10px;
          color: var(--color-primary-dim);
          letter-spacing: 0.2em;
        }
        .status-pip {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .status-pip.connected { background: var(--color-secondary); box-shadow: 0 0 5px var(--color-secondary); }
        .status-pip.connecting { background: var(--color-primary); animation: pulse 1s infinite; }
        .status-pip.disconnected { background: var(--color-on-surface-variant); }
        .status-pip.error { background: var(--color-error); }
        
        .time-info {
          display: flex;
          gap: 8px;
          font-size: 12px;
        }
        .time-info .label { color: var(--color-on-surface-variant); }
        .time-info .value { color: var(--color-primary); }
        
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </header>
  );
};
