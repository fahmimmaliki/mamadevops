import { SystemMetrics } from './types';

export function getRAMUsage(): SystemMetrics['ram'] {
  if ('memory' in performance) {
    // non-standard, Chromium only
    const mem = (performance as Performance & { memory: { usedJSHeapSize: number; jsHeapSizeLimit: number } }).memory;
    const used = mem.usedJSHeapSize / 1024 / 1024; // MB
    const total = mem.jsHeapSizeLimit / 1024 / 1024; // MB
    const usage = (used / total) * 100;

    return { used, total, usage };
  } else if ('deviceMemory' in navigator) {
    const total = (navigator as Navigator & { deviceMemory: number }).deviceMemory * 1024; // GB to MB
    // Estimate used as 50% for fallback
    const used = total * 0.5;
    const usage = 50;

    return { used, total, usage };
  } else {
    // Fallback for unsupported browsers
    const total = 65536; // Assume 64GB
    const used = total * (Math.random() * 0.8 + 0.1); // 10-90%
    const usage = (used / total) * 100;

    return { used, total, usage };
  }
}