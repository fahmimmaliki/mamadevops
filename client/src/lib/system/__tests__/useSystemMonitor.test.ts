import { renderHook, act } from '@testing-library/react';
import { useSystemMonitor } from '../useSystemMonitor';

// Mock the monitor functions
jest.mock('../cpuMonitor', () => ({
  getCPUUsage: jest.fn(() => ({ usage: 50, cores: 8 })),
  cleanupCPU: jest.fn(),
}));

jest.mock('../ramMonitor', () => ({
  getRAMUsage: jest.fn(() => ({ used: 4, total: 16, usage: 25 })),
}));

jest.mock('../networkMonitor', () => ({
  getNetworkStatus: jest.fn(() => ({ online: true, requests: 10 })),
  setupNetworkMonitoring: jest.fn(),
  cleanupNetwork: jest.fn(),
}));

// Mock navigator.onLine
Object.defineProperty(navigator, 'onLine', {
  value: true,
  writable: true,
});

describe('useSystemMonitor', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useSystemMonitor({ enabled: false }));
    expect(result.current.isMonitoring).toBe(false);
    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  it('should start monitoring when enabled', () => {
    const { result } = renderHook(() => useSystemMonitor({ enabled: true }));
    expect(result.current.isMonitoring).toBe(true);
  });

  it('should update metrics when monitoring', async () => {
    const { result } = renderHook(() => useSystemMonitor({ enabled: true }));
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 1100)); // Wait for interval
    });
    expect(result.current.metrics.cpu.usage).toBe(50);
    expect(result.current.metrics.ram.usage).toBe(25);
  });

  it('should stop monitoring', () => {
    const { result } = renderHook(() => useSystemMonitor({ enabled: true }));
    act(() => {
      result.current.stopMonitoring();
    });
    expect(result.current.isMonitoring).toBe(false);
  });

  it('should update config', () => {
    const { result } = renderHook(() => useSystemMonitor());
    act(() => {
      result.current.updateConfig({ updateInterval: 2000 });
    });
    expect(result.current.config.updateInterval).toBe(2000);
  });
});