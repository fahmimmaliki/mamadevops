import { useEffect, useRef, useCallback } from 'react';
import { useLocation } from './useLocation';
import { useWeatherData } from './useWeatherData';
import { WeatherDataState } from './weather/types';

interface AutoUpdateOptions {
  enabled?: boolean;
  interval?: number; // in milliseconds
  onUpdate?: () => void | Promise<void>;
}

// Default interval from environment variable
const DEFAULT_UPDATE_INTERVAL = parseInt(process.env.NEXT_PUBLIC_WEATHER_UPDATE_INTERVAL || '600000'); // 10 minutes

interface AutoUpdateState {
  isActive: boolean;
  lastUpdate: Date | null;
  nextUpdate: Date | null;
}

/**
 * Custom hook for automatic weather data updates
 * Provides controls for enabling/disabling auto-refresh and setting intervals
 */
export function useWeatherAutoUpdate(
  weatherData: WeatherDataState & { refetch: () => Promise<void> },
  options: AutoUpdateOptions = {}
): AutoUpdateState & {
  startAutoUpdate: () => void;
  stopAutoUpdate: () => void;
  forceUpdate: () => Promise<void>;
} {
  const {
    enabled = true,
    interval = DEFAULT_UPDATE_INTERVAL,
    onUpdate,
  } = options;

  const { refetch } = weatherData;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isActiveRef = useRef<boolean>(false);
  const lastUpdateRef = useRef<Date | null>(null);
  const nextUpdateRef = useRef<Date | null>(null);

  /**
   * Force an immediate update
   */
  const forceUpdate = useCallback(async () => {
    try {
      await refetch();
      lastUpdateRef.current = new Date();
      nextUpdateRef.current = new Date(Date.now() + interval);

      if (onUpdate) {
        await onUpdate();
      }
    } catch (error) {
      console.error('[Auto Update] Failed to force update weather data:', error);
    }
  }, [refetch, interval, onUpdate]);

  /**
   * Start automatic updates
   */
  const startAutoUpdate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    isActiveRef.current = true;
    lastUpdateRef.current = new Date();
    nextUpdateRef.current = new Date(Date.now() + interval);

    intervalRef.current = setInterval(async () => {
      if (!isActiveRef.current) return;

      try {
        await refetch();
        lastUpdateRef.current = new Date();
        nextUpdateRef.current = new Date(Date.now() + interval);

        if (onUpdate) {
          await onUpdate();
        }
      } catch (error) {
        console.error('[Auto Update] Failed to auto-update weather data:', error);
      }
    }, interval);
  }, [refetch, interval, onUpdate]);

  /**
   * Stop automatic updates
   */
  const stopAutoUpdate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    isActiveRef.current = false;
    nextUpdateRef.current = null;
  }, []);

  // Start/stop auto-update based on enabled prop
  useEffect(() => {
    if (enabled && !isActiveRef.current) {
      startAutoUpdate();
    } else if (!enabled && isActiveRef.current) {
      stopAutoUpdate();
    }

    return () => {
      stopAutoUpdate();
    };
  }, [enabled, startAutoUpdate, stopAutoUpdate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    isActive: isActiveRef.current,
    lastUpdate: lastUpdateRef.current,
    nextUpdate: nextUpdateRef.current,
    startAutoUpdate,
    stopAutoUpdate,
    forceUpdate,
  };
}

/**
 * Hook that combines weather data with auto-update functionality
 */
export function useWeatherDataWithAutoUpdate(
  coordinates?: { lat: number; lon: number } | null,
  cityName?: string,
  autoUpdateOptions: AutoUpdateOptions = {}
) {
  const weatherData = useWeatherData(coordinates, cityName);
  const autoUpdate = useWeatherAutoUpdate(weatherData, autoUpdateOptions);

  return {
    ...weatherData,
    autoUpdate,
  };
}

/**
 * Hook that combines weather data with location detection and auto-update functionality
 */
export function useWeatherDataWithLocationAndAutoUpdate(
  autoUpdateOptions: AutoUpdateOptions = {}
) {
  const { location, loading: locationLoading, error: locationError } = useLocation();
  const coordinates = location ? {
    lat: location.latitude,
    lon: location.longitude,
  } : null;

  const weatherData = useWeatherData(coordinates);
  const autoUpdate = useWeatherAutoUpdate(weatherData, autoUpdateOptions);

  return {
    ...weatherData,
    autoUpdate,
    locationLoading,
    locationError,
  };
}