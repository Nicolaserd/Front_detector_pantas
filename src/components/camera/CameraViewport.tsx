import type { CameraStatus, AnalysisStatus, AnalysisResult } from '../../types/analysis';

interface CameraViewportProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  status: CameraStatus;
  analysisStatus: AnalysisStatus;
  latestResult: AnalysisResult | null;
}

export const CameraViewport: React.FC<CameraViewportProps> = ({ videoRef, status, analysisStatus, latestResult }) => {
  return (
    <div className="camera-viewport hud-border">
      <div className="hud-corner top-left"></div>
      <div className="hud-corner top-right"></div>
      <div className="hud-corner bottom-left"></div>
      <div className="hud-corner bottom-right"></div>
      
      <div className="viewport-content">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          muted 
          className={`camera-stream ${status === 'active' ? 'visible' : 'hidden'}`}
        />

        {status !== 'active' && (
          <div className="camera-placeholder">
            <div className="placeholder-icon">
              <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>
                {status === 'error' ? 'error' : 'videocam_off'}
              </span>
            </div>
            <div className="placeholder-text">
              {status === 'starting' ? 'INICIALIZANDO ÓPTICA...' : 
               status === 'error' ? 'FALLO ÓPTICO' : 
               'SISTEMA INACTIVO: CÁMARA APAGADA'}
            </div>
          </div>
        )}
        
        {status === 'active' && <ScannerOverlay active={analysisStatus === 'running'} />}
        
        {status === 'active' && latestResult?.bbox && (
          <OrganicHitbox bbox={latestResult.bbox} />
        )}
        
        {analysisStatus === 'paused' && (
          <div className="paused-overlay">
            <span className="paused-text">PAUSADO</span>
          </div>
        )}
      </div>

      <style>{`
        .camera-viewport {
          position: relative;
          background: #050505;
          width: 100%;
          aspect-ratio: 16 / 9;
          display: flex;
          overflow: hidden;
          background-image: radial-gradient(circle at center, #0a1111 0%, #050505 100%);
        }
        .viewport-content {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .camera-stream {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: contrast(1.05) brightness(1.05);
          transition: opacity 0.5s ease;
        }
        .camera-stream.hidden {
          opacity: 0;
          pointer-events: none;
        }
        .camera-stream.visible {
          opacity: 1;
          pointer-events: auto;
        }
        .camera-placeholder {
          text-align: center;
          color: var(--color-primary-dim);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .placeholder-icon {
          opacity: 0.3;
          animation: breathe 4s infinite ease-in-out;
        }
        .placeholder-text {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.2em;
          opacity: 0.6;
        }
        .paused-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          backdrop-filter: blur(2px);
        }
        .paused-text {
          font-family: var(--font-header);
          font-size: 48px;
          font-weight: 900;
          color: var(--color-on-surface);
          letter-spacing: 0.5em;
          opacity: 0.8;
          border: 4px solid var(--color-on-surface);
          padding: 8px 32px;
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

const ScannerOverlay: React.FC<{ active: boolean }> = ({ active }) => (
  <div className={`scanner-overlay ${active ? 'active' : ''}`}>
    <div className="scan-line"></div>
    <div className="target-box"></div>
    <div className="corner-decor top-left"></div>
    <div className="corner-decor top-right"></div>
    <div className="corner-decor bottom-left"></div>
    <div className="corner-decor bottom-right"></div>
    <div className="crosshair"></div>
    
    <style>{`
      .scanner-overlay {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 5;
        opacity: 0.6;
      }
      .scanner-overlay.active .scan-line {
        display: block;
        position: absolute;
        width: 100%;
        height: 4px;
        background: linear-gradient(to bottom, transparent, var(--color-primary), transparent);
        box-shadow: 0 0 15px var(--color-primary);
        animation: scan 3s infinite linear;
      }
      .target-box {
        position: absolute;
        top: 25%; left: 25%; width: 50%; height: 50%;
        border: 1px dashed rgba(0, 220, 230, 0.2);
      }
      .corner-decor {
        position: absolute;
        width: 20px;
        height: 20px;
        border-color: var(--color-primary);
        opacity: 0.4;
      }
      .corner-decor.top-left { top: 40px; left: 40px; border-top: 1px solid; border-left: 1px solid; }
      .corner-decor.top-right { top: 40px; right: 40px; border-top: 1px solid; border-right: 1px solid; }
      .corner-decor.bottom-left { bottom: 40px; left: 40px; border-bottom: 1px solid; border-left: 1px solid; }
      .corner-decor.bottom-right { bottom: 40px; right: 40px; border-bottom: 1px solid; border-right: 1px solid; }
      
      .crosshair {
        position: absolute;
        top: 50%; left: 50%;
        width: 40px; height: 40px;
        transform: translate(-50%, -50%);
      }
      .crosshair::before, .crosshair::after {
        content: "";
        position: absolute;
        background: var(--color-primary);
        opacity: 0.3;
      }
      .crosshair::before { top: 50%; left: 0; width: 100%; height: 1px; }
      .crosshair::after { top: 0; left: 50%; width: 1px; height: 100%; }

      @keyframes scan {
        0% { top: 0; }
        100% { top: 100%; }
      }
    `}</style>
  </div>
);

const OrganicHitbox: React.FC<{ bbox: { x: number; y: number; w: number; h: number } }> = ({ bbox }) => {
  if (bbox.w === 0) return null;

  return (
    <div className="organic-hitbox" style={{
      left: `${bbox.x}%`,
      top: `${bbox.y}%`,
      width: `${bbox.w}%`,
      height: `${bbox.h}%`
    }}>
      <div className="hitbox-label">ENTIDAD_ORGÁNICA_DETECTADA</div>
      <div className="hitbox-corner tl"></div>
      <div className="hitbox-corner tr"></div>
      <div className="hitbox-corner bl"></div>
      <div className="hitbox-corner br"></div>
      
      <style>{`
        .organic-hitbox {
          position: absolute;
          border: 1px solid var(--color-secondary);
          background: rgba(0, 255, 102, 0.05);
          box-shadow: 0 0 10px rgba(0, 255, 102, 0.2);
          z-index: 10;
          pointer-events: none;
          transition: all 0.2s ease-out;
        }
        .hitbox-label {
          position: absolute;
          bottom: 100%;
          left: 0;
          background: var(--color-secondary);
          color: black;
          font-size: 8px;
          font-weight: 700;
          padding: 2px 4px;
          white-space: nowrap;
          font-family: var(--font-mono);
        }
        .hitbox-corner {
          position: absolute;
          width: 8px;
          height: 8px;
          border-color: var(--color-secondary-bright);
          border-width: 2px;
          border-style: solid;
        }
        .hitbox-corner.tl { top: -2px; left: -2px; border-bottom: 0; border-right: 0; }
        .hitbox-corner.tr { top: -2px; right: -2px; border-bottom: 0; border-left: 0; }
        .hitbox-corner.bl { bottom: -2px; left: -2px; border-top: 0; border-right: 0; }
        .hitbox-corner.br { bottom: -2px; right: -2px; border-top: 0; border-left: 0; }
      `}</style>
    </div>
  );
};
