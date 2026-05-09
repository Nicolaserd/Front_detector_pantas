import { useState, useCallback, useRef, useEffect } from 'react';
import type { CameraStatus } from '../types/analysis';

export const useCamera = () => {
  const [status, setStatus] = useState<CameraStatus>('inactive');
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStatus('inactive');
  }, []);

  const startCamera = useCallback(async () => {
    setStatus('starting');
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 }, // Higher resolution often helps
          height: { ideal: 720 },
        },
        audio: false
      });
      
      streamRef.current = stream;
      setStatus('active');
      
      // Attempt to attach stream immediately if ref exists
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(e => console.error("Video play error:", e));
      }
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown camera error';
      setError(errorMessage);
      setStatus('error');
      console.error('Camera access error:', err);
    }
  }, []);

  // Reliability sync: ensure stream is attached whenever video element or status changes
  useEffect(() => {
    const video = videoRef.current;
    const stream = streamRef.current;
    
    if (status === 'active' && stream && video) {
      if (video.srcObject !== stream) {
        video.srcObject = stream;
        video.play().catch(e => console.warn("Video play sync error:", e));
      }
    }
  }, [status]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return {
    videoRef,
    status,
    error,
    startCamera,
    stopCamera
  };
};
