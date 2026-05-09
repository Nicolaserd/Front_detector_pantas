import React from 'react';
import { CyberButton } from '../ui';
import type { CameraStatus, AnalysisStatus } from '../../types/analysis';

interface CameraControlsProps {
  cameraStatus: CameraStatus;
  analysisStatus: AnalysisStatus;
  onActivateCamera: () => void;
  onStartAnalysis: () => void;
  onPause: () => void;
  onStop: () => void;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  cameraStatus,
  analysisStatus,
  onActivateCamera,
  onStartAnalysis,
  onPause,
  onStop
}) => {
  return (
    <div className="camera-controls">
      <div className="controls-group">
        <CyberButton 
          variant="primary" 
          onClick={onActivateCamera}
          disabled={cameraStatus === 'active' || cameraStatus === 'starting'}
        >
          <span className="material-symbols-outlined">videocam</span>
          ACTIVAR CÁMARA
        </CyberButton>
        
        <CyberButton 
          variant="primary" 
          glow 
          onClick={onStartAnalysis}
          disabled={cameraStatus !== 'active' || analysisStatus === 'running'}
        >
          <span className="material-symbols-outlined">play_arrow</span>
          INICIAR ANÁLISIS
        </CyberButton>
      </div>

      <div className="controls-group">
        <CyberButton 
          onClick={onPause}
          disabled={analysisStatus !== 'running'}
        >
          <span className="material-symbols-outlined">pause</span>
          PAUSAR
        </CyberButton>
        
        <CyberButton 
          variant="error" 
          onClick={onStop}
          disabled={cameraStatus === 'inactive' && analysisStatus === 'idle'}
        >
          <span className="material-symbols-outlined">stop</span>
          DETENER
        </CyberButton>
      </div>

      <style>{`
        .camera-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--gutter);
          background: var(--color-surface-container);
          border-top: 1px solid var(--color-outline);
        }
        .controls-group {
          display: flex;
          gap: var(--gutter);
        }
        .icon {
          font-size: 14px;
        }
        @media (max-width: 768px) {
          .camera-controls {
            flex-direction: column;
            gap: var(--gutter);
          }
          .controls-group {
            width: 100%;
          }
          .controls-group button {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
};
