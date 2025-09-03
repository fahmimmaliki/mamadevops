export interface SystemMetrics {
  cpu: {
    usage: number; // Percentage (0-100)
    cores: number;
  };
  ram: {
    used: number; // MB
    total: number; // MB
    usage: number; // Percentage (0-100)
  };
  network: {
    online: boolean;
    requests: number; // Number of active requests
    latency?: number; // Optional latency in ms
  };
  timestamp: number; // Unix timestamp
}

export interface MonitorConfig {
  updateInterval: number; // ms
  enabled: boolean;
  cpuEnabled: boolean;
  ramEnabled: boolean;
  networkEnabled: boolean;
}

export interface MonitorState {
  metrics: SystemMetrics | null;
  isMonitoring: boolean;
  isLoading: boolean;
  error: string | null;
  config: MonitorConfig;
}

export type MonitorAction =
  | { type: 'START_MONITORING' }
  | { type: 'STOP_MONITORING' }
  | { type: 'UPDATE_METRICS'; payload: SystemMetrics }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'UPDATE_CONFIG'; payload: Partial<MonitorConfig> };