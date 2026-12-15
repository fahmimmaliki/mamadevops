import { useReducer, useEffect, useRef } from 'react';
import { MonitorState, MonitorAction, MonitorConfig, SystemMetrics } from './types';
import { getCPUUsage, cleanupCPU } from './cpuMonitor';
import { getRAMUsage } from './ramMonitor';
import { getNetworkStatus, setupNetworkMonitoring, cleanupNetwork } from './networkMonitor';

const initialState: MonitorState = {
  metrics: {
    cpu: { usage: 0, cores: 16 },
    ram: { used: 0, total: 0, usage: 0 },
    network: { online: navigator.onLine, requests: 0 },
    timestamp: Date.now(),
  },
  isMonitoring: false,
  isLoading: true,
  error: null,
  config: {
    updateInterval: 1000,
    enabled: true,
    cpuEnabled: true,
    ramEnabled: true,
    networkEnabled: true,
  },
};

function monitorReducer(state: MonitorState, action: MonitorAction): MonitorState {
  switch (action.type) {
    case 'START_MONITORING':
      return { ...state, isMonitoring: true };
    case 'STOP_MONITORING':
      return { ...state, isMonitoring: false };
    case 'UPDATE_METRICS':
      return { ...state, metrics: action.payload, isLoading: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'UPDATE_CONFIG':
      return { ...state, config: { ...state.config, ...action.payload } };
    default:
      return state;
  }
}

export function useSystemMonitor(config?: Partial<MonitorConfig>) {
  const [state, dispatch] = useReducer(monitorReducer, {
    ...initialState,
    config: { ...initialState.config, ...config },
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const updateMetrics = () => {
    try {
      const metrics: SystemMetrics = {
        cpu: state.config.cpuEnabled ? getCPUUsage() : { usage: 0, cores: 16 },
        ram: state.config.ramEnabled ? getRAMUsage() : { used: 0, total: 0, usage: 0 },
        network: state.config.networkEnabled ? getNetworkStatus() : { online: navigator.onLine, requests: 0 },
        timestamp: Date.now(),
      };
      dispatch({ type: 'UPDATE_METRICS', payload: metrics });
      dispatch({ type: 'SET_ERROR', payload: null }); // Clear error on success
    } catch (error) {
      // Fallback metrics on error
      const fallbackMetrics: SystemMetrics = {
        cpu: { usage: 0, cores: 16 },
        ram: { used: 0, total: 0, usage: 0 },
        network: { online: navigator.onLine, requests: 0 },
        timestamp: Date.now(),
      };
      dispatch({ type: 'UPDATE_METRICS', payload: fallbackMetrics });
      dispatch({ type: 'SET_ERROR', payload: error instanceof Error ? error.message : 'Unknown error' });
    }
  };

  const startMonitoring = () => {
    if (state.isMonitoring) return;
    dispatch({ type: 'START_MONITORING' });
    dispatch({ type: 'SET_LOADING', payload: true });
    setupNetworkMonitoring();
    updateMetrics(); // Immediate update
    intervalRef.current = setInterval(updateMetrics, state.config.updateInterval);
  };

  const stopMonitoring = () => {
    if (!state.isMonitoring) return;
    dispatch({ type: 'STOP_MONITORING' });
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    cleanupNetwork();
    cleanupCPU();
  };

  const updateConfig = (newConfig: Partial<MonitorConfig>) => {
    dispatch({ type: 'UPDATE_CONFIG', payload: newConfig });
  };

  useEffect(() => {
    if (state.config.enabled && !state.isMonitoring) {
      startMonitoring();
    } else if (!state.config.enabled && state.isMonitoring) {
      stopMonitoring();
    }
  }, [state.config.enabled]);

  // Unmount cleanup: stopMonitoring() would see the stale initial state
  // (isMonitoring false) and leak the interval, so clean up directly.
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      cleanupNetwork();
      cleanupCPU();
    };
  }, []);

  return {
    ...state,
    startMonitoring,
    stopMonitoring,
    updateConfig,
    isLoading: state.isLoading,
  };
}