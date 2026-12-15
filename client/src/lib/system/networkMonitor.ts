import { SystemMetrics } from './types';

let activeRequests = 0;
let originalFetch: typeof fetch;

export function getNetworkStatus(): SystemMetrics['network'] {
  const online = navigator.onLine;

  return {
    online,
    requests: activeRequests,
  };
}

export function setupNetworkMonitoring() {
  if (!originalFetch) {
    originalFetch = window.fetch;
    window.fetch = async (...args) => {
      activeRequests++;
      try {
        const result = await originalFetch(...args);
        activeRequests--;
        return result;
      } catch (e) {
        activeRequests--;
        throw e;
      }
    };
  }
}

export function cleanupNetwork() {
  if (originalFetch) {
    window.fetch = originalFetch;
    originalFetch = undefined as unknown as typeof fetch;
  }
  activeRequests = 0;
}