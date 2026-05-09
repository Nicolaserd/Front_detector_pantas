import React, { useRef, useEffect } from 'react';
import { CyberCard } from '../ui';
import type { EventLog } from '../../types/analysis';

interface EventConsoleProps {
  logs: EventLog[];
}

export const EventConsole: React.FC<EventConsoleProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <CyberCard title="CONSOLA_DE_EVENTOS" idCode="#SRV-LOG" className="event-console-card">
      <div className="terminal-container" ref={scrollRef}>
        {logs.length === 0 ? (
          <div className="log-entry system">
            <span className="timestamp">[{new Date().toLocaleTimeString()}]</span>
            <span className="message">INICIALIZANDO INTERFAZ DE COMANDO...</span>
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className={`log-entry ${log.type}`}>
              <span className="timestamp">[{log.timestamp}]</span>
              <span className="message">{log.message}</span>
            </div>
          ))
        )}
        <div className="terminal-cursor"></div>
      </div>
      <style>{`
        .event-console-card {
          flex: 1;
          height: 100%;
          min-height: 150px;
        }
        .terminal-container {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-family: var(--font-mono);
          font-size: 11px;
          padding-right: 8px;
        }
        .log-entry {
          display: flex;
          gap: 12px;
          line-height: 1.4;
        }
        .timestamp {
          color: var(--color-on-surface-variant);
          flex-shrink: 0;
        }
        .message {
          word-break: break-all;
        }
        .log-entry.info .message { color: var(--color-on-surface); }
        .log-entry.success .message { color: var(--color-secondary); }
        .log-entry.warning .message { color: var(--color-tertiary); }
        .log-entry.error .message { color: var(--color-error); }
        
        .terminal-cursor {
          width: 8px;
          height: 12px;
          background: var(--color-primary);
          display: inline-block;
          animation: blink 1s infinite;
          margin-top: 4px;
        }
        
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      `}</style>
    </CyberCard>
  );
};
