import { useState, useCallback, useRef, useEffect } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import type { AnalysisStatus } from '../types/analysis';

export const useFrameCapture = (
  videoRef: React.RefObject<HTMLVideoElement | null>,
  onFrameCaptured: (blob: Blob) => void,
  onEvent: (type: 'info' | 'success' | 'warning' | 'error', message: string) => void
) => {
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [framesCount, setFramesCount] = useState(0);
  const [lastFrameSentAt, setLastFrameSentAt] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intervalRef = useRef<number | null>(null);

  const captureFrame = useCallback(() => {
    if (!videoRef.current || videoRef.current.paused || videoRef.current.ended) return;

    if (!canvasRef.current) {
      canvasRef.current = document.createElement('canvas');
      canvasRef.current.width = APP_CONFIG.captureWidth;
      canvasRef.current.height = APP_CONFIG.captureHeight;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    if (context) {
      context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (blob) {
          onFrameCaptured(blob);
          setFramesCount(prev => prev + 1);
          setLastFrameSentAt(new Date().toLocaleTimeString());
        }
      }, 'image/jpeg', APP_CONFIG.jpegQuality);
    }
  }, [videoRef, onFrameCaptured]);

  const startCapture = useCallback(() => {
    if (status === 'running') return;
    
    setStatus('running');
    onEvent('info', 'ANÁLISIS INICIADO');
    
    // Initial capture
    captureFrame();
    
    intervalRef.current = window.setInterval(() => {
      captureFrame();
    }, APP_CONFIG.frameInterval);
  }, [status, captureFrame, onEvent]);

  const pauseCapture = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setStatus('paused');
    onEvent('info', 'ANÁLISIS PAUSADO');
  }, [onEvent]);

  const stopCapture = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setStatus('stopped');
    setFramesCount(0);
    setLastFrameSentAt(null);
    onEvent('info', 'ANÁLISIS DETENIDO');
  }, [onEvent]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    status,
    framesCount,
    lastFrameSentAt,
    startCapture,
    pauseCapture,
    stopCapture,
    captureFrame
  };
};
