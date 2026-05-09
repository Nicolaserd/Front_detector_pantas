import React from 'react';
import { CyberCard } from '../ui';
import type { TechnicalMetrics } from '../../types/analysis';

interface SystemMetricsProps {
  metrics: TechnicalMetrics;
}

export const SystemMetrics: React.FC<SystemMetricsProps> = ({ metrics }) => {
  return (
    <CyberCard title="TELEMETRÍA_TÉCNICA" idCode="#METR-SYS" className="system-metrics-card">
      <div className="metrics-grid">
        <MetricItem 
          label="LATENCIA" 
          value={metrics.latency !== null ? `${metrics.latency}ms` : '---'} 
          status={metrics.latency !== null && metrics.latency < 100 ? 'good' : 'warning'}
        />
        <MetricItem 
          label="TAMAÑO_FRAME" 
          value={metrics.frameSize} 
        />
        <MetricItem 
          label="FRAMES_ENVIADOS" 
          value={metrics.framesSentCount.toString()} 
        />
        <MetricItem 
          label="RESULTADOS_RECIBIDOS" 
          value={metrics.resultsReceivedCount.toString()} 
        />
        <MetricItem 
          label="MODELO_ACTIVO" 
          value={metrics.modelName} 
          className="col-span-2"
        />
        <MetricItem 
          label="ANALIZADOR" 
          value={metrics.activeAnalyzer} 
          className="col-span-2"
        />
      </div>
      <style>{`
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .col-span-2 {
          grid-column: span 2;
        }
      `}</style>
    </CyberCard>
  );
};

const MetricItem: React.FC<{ label: string; value: string; status?: 'good' | 'warning' | 'error'; className?: string }> = ({ 
  label, 
  value, 
  status, 
  className = '' 
}) => (
  <div className={`metric-item ${className}`}>
    <span className="metric-label">{label}</span>
    <span className={`metric-value ${status || ''}`}>{value}</span>
    <style>{`
      .metric-item {
        display: flex;
        flex-direction: column;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        padding-bottom: 4px;
      }
      .metric-label {
        font-size: 8px;
        color: var(--color-on-surface-variant);
        text-transform: uppercase;
      }
      .metric-value {
        font-size: 16px;
        font-weight: 700;
        color: var(--color-primary);
        font-family: var(--font-header);
      }
      .metric-value.good { color: var(--color-secondary); }
      .metric-value.warning { color: var(--color-tertiary); }
      .metric-value.error { color: var(--color-error); }
    `}</style>
  </div>
);
