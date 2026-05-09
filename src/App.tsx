import { useState, useCallback, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { StatusBar } from './components/layout/StatusBar';
import { CameraViewport } from './components/camera/CameraViewport';
import { CameraControls } from './components/camera/CameraControls';
import { AnalysisPanel } from './components/analysis/AnalysisPanel';
import { EventConsole } from './components/system/EventConsole';
import { SystemMetrics } from './components/system/SystemMetrics';
import { useCamera } from './hooks/useCamera';
import { useRealtimeAnalysisSocket } from './hooks/useRealtimeAnalysisSocket';
import { useFrameCapture } from './hooks/useFrameCapture';
import type { EventLog, TechnicalMetrics } from './types/analysis';

import { SystemDescription } from './components/system/SystemDescription';

function App() {
  const [logs, setLogs] = useState<EventLog[]>([]);

  const addLog = useCallback((type: 'info' | 'success' | 'warning' | 'error', message: string) => {
    setLogs(prev => {
      const newLogs = [...prev, {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type,
        message
      }];
      return newLogs.slice(-20); // Keep last 20 events
    });
  }, []);

  useEffect(() => {
    addLog('info', 'SISTEMA INICIADO - LISTO PARA INICIALIZACIÓN ÓPTICA');
  }, [addLog]);

  const camera = useCamera();
  const socket = useRealtimeAnalysisSocket(addLog);
  
  const handleFrameCaptured = useCallback((blob: Blob) => {
    const success = socket.sendFrame(blob);
    if (success) {
      // Small visual feedback in console can be noisy, but requested
      // addLog('info', 'FRAME SENT'); 
    }
  }, [socket]);

  const capture = useFrameCapture(
    camera.videoRef,
    handleFrameCaptured,
    addLog
  );

  const handleStartAnalysis = useCallback(() => {
    if (camera.status !== 'active') {
      addLog('error', 'NO SE PUEDE INICIAR: CÁMARA INACTIVA');
      return;
    }
    socket.connect();
    capture.startCapture();
  }, [camera.status, socket, capture, addLog]);

  const handleStop = useCallback(() => {
    capture.stopCapture();
    socket.disconnect();
    camera.stopCamera();
    addLog('warning', 'TODOS LOS SISTEMAS DETENIDOS');
  }, [capture, socket, camera, addLog]);

  // Log status changes
  useEffect(() => {
    if (camera.status === 'active') addLog('success', 'MÓDULO ÓPTICO EN LÍNEA');
    if (camera.status === 'error') addLog('error', `FALLO ÓPTICO: ${camera.error}`);
  }, [camera.status, camera.error, addLog]);

  useEffect(() => {
    if (socket.status === 'connected') addLog('success', 'ENLACE WEBSOCKET ESTABLECIDO');
    if (socket.status === 'error') addLog('error', 'FALLO EN EL ENLACE DE COMUNICACIÓN');
  }, [socket.status, addLog]);

  const metrics: TechnicalMetrics = {
    wsStatus: socket.status,
    cameraStatus: camera.status,
    analysisStatus: capture.status,
    lastFrameSentAt: capture.lastFrameSentAt,
    lastResultReceivedAt: socket.latestResult ? new Date().toLocaleTimeString() : null,
    frameSize: '640x480',
    framesSentCount: capture.framesCount,
    resultsReceivedCount: socket.resultsCount,
    latency: socket.latency,
    activeAnalyzer: socket.latestResult?.domain || 'Idle',
    modelName: 'NV_VISION_PRO_V1'
  };

  return (
    <div className="app-container">
      <div className="scanlines"></div>
      
      <Header wsStatus={socket.status} />
      
      <main className="main-grid">
        {/* Top Section - Description */}
        <div className="info-section" style={{ gridColumn: 'span 12', gridRow: 'span 1' }}>
          <SystemDescription />
        </div>

        {/* Left Column - Camera & Controls */}
        <div className="viewport-section" style={{ gridColumn: 'span 8', gridRow: 'span 4', display: 'flex', flexDirection: 'column' }}>
          <CameraViewport 
            videoRef={camera.videoRef} 
            status={camera.status} 
            analysisStatus={capture.status}
            latestResult={socket.latestResult}
          />
          <CameraControls 
            cameraStatus={camera.status}
            analysisStatus={capture.status}
            onActivateCamera={camera.startCamera}
            onStartAnalysis={handleStartAnalysis}
            onPause={capture.pauseCapture}
            onStop={handleStop}
          />
        </div>

        {/* Right Column - Results & Metrics */}
        <div className="side-section" style={{ 
          gridColumn: 'span 4', 
          gridRow: 'span 4', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 'var(--gutter)'
        }}>
          <AnalysisPanel result={socket.latestResult} />
          <SystemMetrics metrics={metrics} />
        </div>

        {/* Bottom - Terminal */}
        <div className="terminal-section" style={{ gridColumn: 'span 12', gridRow: 'span 2' }}>
          <EventConsole logs={logs} />
        </div>
      </main>

      <StatusBar />

      <style>{`
        .viewport-section, .side-section, .terminal-section {
          min-height: 0; /* Important for flex/grid containers to shrink */
        }
        @media (max-width: 1024px) {
          .viewport-section, .side-section, .terminal-section {
            grid-column: span 12 !important;
            grid-row: auto !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
