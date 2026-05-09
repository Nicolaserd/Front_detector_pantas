import { useState, useCallback, useRef, useEffect } from 'react';
import { APP_CONFIG } from '../config/appConfig';
import type { 
  WebSocketStatus, 
  AnalysisResponse, 
  AnalysisResult,
  AnalysisErrorResponse
} from '../types/analysis';

export const useRealtimeAnalysisSocket = (onEvent: (type: 'info' | 'success' | 'warning' | 'error', message: string) => void) => {
  const [status, setStatus] = useState<WebSocketStatus>('disconnected');
  const [latestResult, setLatestResult] = useState<AnalysisResult | null>(null);
  const [latestError, setLatestError] = useState<AnalysisErrorResponse | null>(null);
  const [latency, setLatency] = useState<number | null>(null);
  const [resultsCount, setResultsCount] = useState(0);
  
  const socketRef = useRef<WebSocket | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }
    setStatus('disconnected');
    setLatestResult(null);
    setLatency(null);
    setResultsCount(0);
    onEvent('info', 'WEBSOCKET DESCONECTADO');
  }, [onEvent]);

  const connect = useCallback(() => {
    if (socketRef.current?.readyState === WebSocket.OPEN) return;

    setStatus('connecting');
    onEvent('info', 'CONECTANDO WEBSOCKET...');

    try {
      const ws = new WebSocket(APP_CONFIG.wsAnalysisUrl);
      socketRef.current = ws;

      ws.onopen = () => {
        setStatus('connected');
        onEvent('success', 'WEBSOCKET CONECTADO');
      };

      ws.onmessage = (event) => {
        try {
          const response: AnalysisResponse = JSON.parse(event.data);
          
          if (response.status === 'success') {
            setLatestResult(response.data);
            setResultsCount(prev => prev + 1);
            
            if (lastFrameTimeRef.current) {
              setLatency(Date.now() - lastFrameTimeRef.current);
            }
            
            onEvent('success', `RESULTADO RECIBIDO: ${response.data.primary_label}`);
          } else {
            setLatestError(response);
            onEvent('error', `ERROR DE ANÁLISIS: ${response.message}`);
          }
        } catch (err) {
          onEvent('error', 'FALLO AL PROCESAR RESPUESTA DEL BACKEND');
        }
      };

      ws.onclose = () => {
        setStatus('disconnected');
        onEvent('warning', 'WEBSOCKET CERRADO');
      };

      ws.onerror = () => {
        setStatus('error');
        onEvent('error', 'ERROR DE CONEXIÓN WEBSOCKET');
      };

    } catch (err) {
      setStatus('error');
      onEvent('error', 'FALLO AL INICIALIZAR WEBSOCKET');
    }
  }, [onEvent]);

  const sendFrame = useCallback((blob: Blob) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      lastFrameTimeRef.current = Date.now();
      socketRef.current.send(blob);
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, []);

  return {
    connect,
    disconnect,
    sendFrame,
    status,
    latestResult,
    latestError,
    latency,
    resultsCount
  };
};
