// Weather API Integration Module
// Main entry point for all weather-related functionality

// Types
export type {
  Coordinates,
  WeatherCondition,
  MainWeatherData,
  Wind,
  Clouds,
  Rain,
  Snow,
  Sys,
  CurrentWeather,
  ForecastItem,
  ForecastCity,
  WeatherForecast,
  LocationData,
  WeatherDataState,
  LocationState,
  ApiResponse,
  CacheEntry,
  WeatherCache,
} from './types';

// Import Coordinates for use in utility functions
import type { Coordinates } from './types';

// API Functions
export {
  fetchCurrentWeather,
  fetchWeatherForecast,
  fetchUserLocation,
  fetchWeatherByCity,
  fetchForecastByCity,
  clearWeatherCache,
  getCacheStats,
} from './api';

// Hooks
export { useLocation, useCoordinates } from '../useLocation';
export { useWeatherData, useWeatherDataWithLocation } from '../useWeatherData';
export {
  useWeatherAutoUpdate,
  useWeatherDataWithAutoUpdate,
} from '../useWeatherAutoUpdate';

// Constants
export const WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const LOCATION_API_BASE_URL = 'https://ipapi.co/json/';
export const DEFAULT_CACHE_DURATION = 10 * 60 * 1000; // 10 minutes
export const DEFAULT_LOCATION_CACHE_DURATION = 60 * 60 * 1000; // 1 hour

// Utility functions
export function isValidCoordinates(coords: any): coords is Coordinates {
  return (
    coords &&
    typeof coords.lat === 'number' &&
    typeof coords.lon === 'number' &&
    coords.lat >= -90 &&
    coords.lat <= 90 &&
    coords.lon >= -180 &&
    coords.lon <= 180
  );
}

export function formatTemperature(temp: number, unit: 'C' | 'F' = 'C'): string {
  const rounded = Math.round(temp);
  return unit === 'C' ? `${rounded}°C` : `${rounded}°F`;
}

export function getWeatherIconUrl(iconCode: string, size: '2x' | '4x' = '2x'): string {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
}

export function formatWindSpeed(speed: number, unit: 'metric' | 'imperial' = 'metric'): string {
  const rounded = Math.round(speed);
  return unit === 'metric' ? `${rounded} m/s` : `${rounded} mph`;
}