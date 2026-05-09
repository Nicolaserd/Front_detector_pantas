const baseUrl = import.meta.env.VITE_API_URL;

if (!baseUrl) {
  console.warn("VITE_API_URL is not defined in environment variables. WebSocket and API connections may fail.");
}

// Derive WebSocket URL from API URL
// Replaces http:// with ws:// and https:// with wss://
const wsBaseUrl = (baseUrl || "").replace(/^http/, 'ws');

export const APP_CONFIG = {
  apiUrl: baseUrl || "",
  wsAnalysisUrl: baseUrl ? `${wsBaseUrl}/ws/analyze` : "",
  frameInterval: 2000,
  captureWidth: 640,
  captureHeight: 480,
  jpegQuality: 0.7,
};
