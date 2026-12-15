import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  CurrentWeather,
  WeatherForecast,
  Coordinates,
  WeatherDataState,
} from './weather/types';
import {
  fetchCurrentWeather,
  fetchWeatherForecast,
  fetchWeatherByCity,
  fetchForecastByCity,
} from './weather/api';
import { useLocation } from './useLocation';

/**
 * Custom hook for fetching and managing weather data
 * Handles both current weather and forecast data
 */
export function useWeatherData(
  coordinatesInput?: Coordinates | null,
  cityName?: string
): WeatherDataState & {
  refetch: () => Promise<void>;
  fetchByCity: (city: string) => Promise<void>;
  clearCache: () => void;
} {
  const lat = coordinatesInput?.lat;
  const lon = coordinatesInput?.lon;
  const coordinates = useMemo(
    () => (lat != null && lon != null ? { lat, lon } : null),
    [lat, lon]
  );
  const [current, setCurrent] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch weather data by coordinates
   */
  const fetchWeatherByCoordinates = useCallback(async (coords: Coordinates) => {
    console.log('[Weather Data] Fetching by coordinates:', coords);
    setLoading(true);
    setError(null);

    try {
      // Fetch both current weather and forecast in parallel
      const [currentResponse, forecastResponse] = await Promise.all([
        fetchCurrentWeather(coords),
        fetchWeatherForecast(coords),
      ]);

      console.log('[Weather Data] Current response:', currentResponse);
      console.log('[Weather Data] Forecast response:', forecastResponse);

      // Handle current weather response
      if (currentResponse.error) {
        console.error('[Weather Data] Current weather error:', currentResponse.error);
        setError(`Current weather: ${currentResponse.error}`);
        setCurrent(null);
      } else {
        console.log('[Weather Data] Current weather data:', currentResponse.data);
        setCurrent(currentResponse.data);
      }

      // Handle forecast response
      if (forecastResponse.error) {
        console.error('[Weather Data] Forecast error:', forecastResponse.error);
        if (!currentResponse.error) {
          setError(`Forecast: ${forecastResponse.error}`);
        }
        setForecast(null);
      } else {
        console.log('[Weather Data] Forecast data:', forecastResponse.data);
        setForecast(forecastResponse.data);
      }

      // Clear error if both succeeded
      if (!currentResponse.error && !forecastResponse.error) {
        setError(null);
        console.log('[Weather Data] Both requests successful');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      console.error('[Weather Data] Exception:', errorMessage);
      setError(errorMessage);
      setCurrent(null);
      setForecast(null);
    } finally {
      setLoading(false);
      console.log('[Weather Data] Fetch completed');
    }
  }, []);

  /**
   * Fetch weather data by city name
   */
  const fetchByCity = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);

    try {
      // Fetch both current weather and forecast in parallel
      const [currentResponse, forecastResponse] = await Promise.all([
        fetchWeatherByCity(city),
        fetchForecastByCity(city),
      ]);

      // Handle current weather response
      if (currentResponse.error) {
        setError(`Current weather: ${currentResponse.error}`);
        setCurrent(null);
      } else {
        setCurrent(currentResponse.data);
      }

      // Handle forecast response
      if (forecastResponse.error) {
        if (!currentResponse.error) {
          setError(`Forecast: ${forecastResponse.error}`);
        }
        setForecast(null);
      } else {
        setForecast(forecastResponse.data);
      }

      // Clear error if both succeeded
      if (!currentResponse.error && !forecastResponse.error) {
        setError(null);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(errorMessage);
      setCurrent(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Refetch current weather data
   */
  const refetch = useCallback(async () => {
    if (coordinates) {
      await fetchWeatherByCoordinates(coordinates);
    } else if (cityName) {
      await fetchByCity(cityName);
    }
  }, [coordinates, cityName, fetchWeatherByCoordinates, fetchByCity]);

  /**
   * Clear weather cache
   */
  const clearCache = useCallback(() => {
    setCurrent(null);
    setForecast(null);
    setError(null);
  }, []);

  // Fetch weather data when coordinates or city name changes
  useEffect(() => {
    if (coordinates) {
      fetchWeatherByCoordinates(coordinates);
    } else if (cityName) {
      fetchByCity(cityName);
    }
  }, [coordinates, cityName, fetchWeatherByCoordinates, fetchByCity]);

  return {
    current,
    forecast,
    loading,
    error,
    refetch,
    fetchByCity,
    clearCache,
  };
}

/**
 * Hook for weather data using automatic location detection
 */
export function useWeatherDataWithLocation(): WeatherDataState & {
  refetch: () => Promise<void>;
  fetchByCity: (city: string) => Promise<void>;
  clearCache: () => void;
  locationLoading: boolean;
  locationError: string | null;
} {
  const { location, loading: locationLoading, error: locationError } = useLocation();
  const coordinates = location ? {
    lat: location.latitude,
    lon: location.longitude,
  } : null;
  const weatherData = useWeatherData(coordinates);

  return {
    ...weatherData,
    locationLoading,
    locationError,
  };
}