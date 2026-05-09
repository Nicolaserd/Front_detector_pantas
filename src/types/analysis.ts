export type WebSocketStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export type CameraStatus = 'inactive' | 'starting' | 'active' | 'error';

export type AnalysisStatus = 'idle' | 'running' | 'paused' | 'stopped';

export interface AnalysisAttributes {
  [key: string]: string | number | boolean;
}

export interface AnalysisCategory {
  label: string;
  confidence: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface AnalysisResult {
  domain: string;
  primary_label: string;
  summary: string;
  confidence: number;
  attributes: AnalysisAttributes;
  categories: AnalysisCategory[];
  recommendation: string;
  bbox?: BoundingBox;
}

export interface AnalysisSuccessResponse {
  status: 'success';
  type: 'analysis_result';
  data: AnalysisResult;
}

export interface AnalysisErrorResponse {
  status: 'error';
  type: string;
  message: string;
}

export type AnalysisResponse = AnalysisSuccessResponse | AnalysisErrorResponse;

export interface EventLog {
  id: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

export interface TechnicalMetrics {
  wsStatus: WebSocketStatus;
  cameraStatus: CameraStatus;
  analysisStatus: AnalysisStatus;
  lastFrameSentAt: string | null;
  lastResultReceivedAt: string | null;
  frameSize: string;
  framesSentCount: number;
  resultsReceivedCount: number;
  latency: number | null;
  activeAnalyzer: string;
  modelName: string;
}
