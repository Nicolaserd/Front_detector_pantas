import React from 'react';
import { CyberCard, NeonBadge } from '../ui';
import type { AnalysisResult } from '../../types/analysis';

interface AnalysisPanelProps {
  result: AnalysisResult | null;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <CyberCard title="SALIDA_DE_ANÁLISIS" idCode="#ANLYS-NULL" className="analysis-panel-empty">
        <div className="empty-state">
          <div className="pulse-circle"></div>
          <span>ESPERANDO_SEÑAL_DE_ENTRADA...</span>
        </div>
        <style>{`
          .empty-state {
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
            color: var(--color-on-surface-variant);
            font-size: 11px;
            letter-spacing: 0.1em;
          }
          .pulse-circle {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 2px solid var(--color-primary-dim);
            animation: pulse-ring 2s infinite;
          }
          @keyframes pulse-ring {
            0% { transform: scale(0.8); opacity: 0.8; }
            50% { transform: scale(1.2); opacity: 0.2; }
            100% { transform: scale(0.8); opacity: 0.8; }
          }
        `}</style>
      </CyberCard>
    );
  }

  return (
    <CyberCard title="SALIDA_DE_ANÁLISIS" idCode={`#DOM-${result.domain.toUpperCase()}`} className="analysis-panel">
      <div className="result-header">
        <div className="primary-info">
          <span className="label">COINCIDENCIA_PRINCIPAL:</span>
          <h2 className="primary-label glow-text-primary">{result.primary_label}</h2>
        </div>
      </div>

      <div className="summary-section">
        <p className="summary-text">{result.summary}</p>
      </div>

      <div className="section-divider"></div>

      <div className="attributes-grid">
        {Object.entries(result.attributes).map(([key, value]) => (
          <div key={key} className="attribute-item">
            <span className="attr-key">{key.replace(/_/g, ' ')}:</span>
            <span className="attr-value">{String(value)}</span>
          </div>
        ))}
      </div>

      <div className="section-divider"></div>

      <div className="categories-section">
        <span className="label">MATRIZ_DE_PREDICCIÓN:</span>
        <div className="category-chips">
          {result.categories.map((cat, idx) => (
            <div key={idx} className="category-chip">
              <span className="cat-label">{cat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="recommendation-box">
        <div className="box-header">
          <NeonBadge color="tertiary">RECOMENDACIÓN</NeonBadge>
        </div>
        <p className="recommendation-text">{result.recommendation}</p>
      </div>

      <style>{`
        .analysis-panel {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .result-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
        }
        .primary-info .label {
          font-size: 10px;
          color: var(--color-on-surface-variant);
        }
        .primary-label {
          font-size: 20px;
          color: var(--color-primary-bright);
          margin-top: 4px;
        }
        .confidence-meter {
          text-align: right;
          width: 80px;
        }
        .meter-value {
          font-size: 24px;
          font-weight: 700;
          color: var(--color-secondary);
        }
        .meter-label {
          font-size: 8px;
          color: var(--color-on-surface-variant);
        }
        .meter-bar {
          width: 100%;
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          margin-top: 4px;
        }
        .meter-fill {
          height: 100%;
          background: var(--color-secondary);
          box-shadow: 0 0 5px var(--color-secondary);
        }
        .summary-text {
          font-size: 14px;
          line-height: 1.4;
          color: var(--color-on-surface);
        }
        .section-divider {
          height: 1px;
          background: linear-gradient(to right, var(--color-outline), transparent);
          margin: 8px 0;
        }
        .attributes-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .attribute-item {
          display: flex;
          flex-direction: column;
        }
        .attr-key {
          font-size: 9px;
          text-transform: uppercase;
          color: var(--color-on-surface-variant);
        }
        .attr-value {
          font-size: 12px;
          color: var(--color-primary);
        }
        .category-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 8px;
        }
        .category-chip {
          padding: 4px 8px;
          background: rgba(0, 220, 230, 0.05);
          border: 1px solid rgba(0, 220, 230, 0.2);
          display: flex;
          gap: 8px;
          font-size: 10px;
        }
        .cat-label { color: var(--color-on-surface); }
        .cat-conf { color: var(--color-primary); font-weight: 700; }
        
        .recommendation-box {
          margin-top: auto;
          background: rgba(235, 178, 255, 0.05);
          border-left: 2px solid var(--color-tertiary);
          padding: 12px;
        }
        .recommendation-text {
          font-size: 12px;
          color: var(--color-on-surface);
          margin-top: 8px;
          line-height: 1.4;
        }
      `}</style>
    </CyberCard>
  );
};
