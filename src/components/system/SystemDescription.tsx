import React from 'react';
import { CyberCard } from '../ui';

export const SystemDescription: React.FC = () => {
  return (
    <CyberCard title="DESCRIPCIÓN_DEL_SISTEMA" idCode="#SYS-DOCS" className="system-description">
      <div className="description-content">
        <div className="desc-left">
          <section>
            <h4 className="desc-title">FUNCIONAMIENTO</h4>
            <p className="desc-text">
              Análisis botánico en tiempo real mediante MobileNetV2 y seguimiento morfológico (Hitbox).
            </p>
          </section>
          <section>
            <h4 className="desc-title">CAPACIDADES</h4>
            <p className="desc-text">
              Traqueo mediante pigmentos (clorofila) y estructura orgánica. Requiere verdor para validación.
            </p>
          </section>
        </div>

        <div className="desc-mid">
          <section>
            <h4 className="desc-title">ESPECIES SOPORTADAS (PlantVillage)</h4>
            <div className="species-list">
              Tomate, Papa, Maíz, Pimiento, Uva, Manzana, Cereza, Fresa, Soja, Calabaza, Naranja, Durazno, Arándano, Frambuesa.
            </div>
          </section>
        </div>

        <div className="desc-right">
          <section className="error-section">
            <h4 className="desc-title">LIMITACIONES / ERRORES</h4>
            <ul className="error-list">
              <li><strong>Sin Verdor:</strong> Ignora objetos no vegetales.</li>
              <li><strong>Baja Luz:</strong> Fallos de ID o parpadeo.</li>
              <li><strong>Exótica:</strong> Buscará similitud más cercana.</li>
            </ul>
          </section>
        </div>
      </div>

      <style>{`
        .system-description {
          font-family: var(--font-mono);
          padding: 8px 12px !important;
        }
        .description-content {
          display: flex;
          gap: 16px;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .desc-left, .desc-mid, .desc-right {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          min-width: 180px;
        }
        .desc-mid {
          flex: 1.5;
        }
        .desc-title {
          font-size: 8px;
          color: var(--color-primary);
          letter-spacing: 1px;
          margin-bottom: 2px;
          border-bottom: 1px solid rgba(0, 220, 230, 0.2);
          display: inline-block;
          padding-right: 6px;
        }
        .desc-text {
          font-size: 9px;
          line-height: 1.2;
          color: var(--color-on-surface);
          margin: 0;
        }
        .species-list {
          font-size: 9px;
          color: var(--color-secondary);
          background: rgba(0, 255, 102, 0.05);
          padding: 4px 6px;
          border-left: 2px solid var(--color-secondary);
          line-height: 1.1;
        }
        .error-list {
          list-style: none;
          padding: 0;
          margin: 0;
          font-size: 8px;
        }
        .error-list li {
          margin-bottom: 1px;
          color: var(--color-on-surface-variant);
          position: relative;
          padding-left: 8px;
        }
        .error-list li::before {
          content: '>';
          position: absolute;
          left: 0;
          color: var(--color-tertiary);
        }
        .error-list li strong {
          color: var(--color-tertiary);
          font-weight: normal;
        }
      `}</style>
    </CyberCard>
  );
};
