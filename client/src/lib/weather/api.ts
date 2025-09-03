import {
  CurrentWeather,
  WeatherForecast,
  LocationData,
  Coordinates,
  ApiResponse,
} from './types';

// OpenWeatherMap API base URL
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const LOCATION_API_URL = 'https://ipapi.co/json/';
const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

// Cache configuration from environment variables
const CACHE_DURATION = parseInt(process.env.NEXT_PUBLIC_WEATHER_UPDATE_INTERVAL || '600000'); // Default 10 minutes
const LOCATION_CACHE_DURATION = parseInt(process.env.NEXT_PUBLIC_LOCATION_CACHE_DURATION || '3600000'); // Default 1 hour
const MAX_CACHE_SIZE = 50; // Maximum number of cache entries

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>();

/**
 * Check if cached data is still valid
 */
function isCacheValid(timestamp: number, duration: number): boolean {
  return Date.now() - timestamp < duration;
}

/**
 * Get cached data if available and valid
 */
function getCachedData<T>(key: string, duration: number): T | null {
  const cached = cache.get(key);
  if (cached && isCacheValid(cached.timestamp, duration)) {
    return cached.data;
  }
  return null;
}

/**
 * Set cached data with size limit
 */
function setCachedData(key: string, data: any): void {
  // If cache is at max size, remove oldest entry
  if (cache.size >= MAX_CACHE_SIZE) {
    const firstKey = cache.keys().next().value;
    if (firstKey) {
      cache.delete(firstKey);
      console.log(`[Weather API] Cache size limit reached, removed oldest entry: ${firstKey}`);
    }
  }

  cache.set(key, { data, timestamp: Date.now() });
  console.log(`[Weather API] Cache now has ${cache.size} entries`);
}

/**
 * Generic API fetch function with error handling
 */
async function fetchWithErrorHandling<T>(
  url: string,
  cacheKey?: string,
  cacheDuration: number = CACHE_DURATION
): Promise<ApiResponse<T>> {
  try {
    console.log(`[Weather API] Fetching: ${url}`);

    // Check cache first
    if (cacheKey) {
      const cachedData = getCachedData<T>(cacheKey, cacheDuration);
      if (cachedData) {
        console.log(`[Weather API] Cache hit for: ${cacheKey}`);
        return { data: cachedData, error: null, loading: false };
      }
      console.log(`[Weather API] Cache miss for: ${cacheKey}`);
    }

    const response = await fetch(url);
    console.log(`[Weather API] Response status: ${response.status}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: T = await response.json();
    console.log(`[Weather API] Data received:`, data);

    // Cache the result
    if (cacheKey) {
      setCachedData(cacheKey, data);
      console.log(`[Weather API] Cached data for: ${cacheKey}`);
    }

    return { data, error: null, loading: false };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error(`[Weather API] Error: ${errorMessage}`);
    return { data: null, error: errorMessage, loading: false };
  }
}

/**
 * Fetch current weather data by coordinates
 */
export async function fetchCurrentWeather(
  coordinates: Coordinates
): Promise<ApiResponse<CurrentWeather>> {
  if (!API_KEY) {
    return { data: null, error: 'OpenWeatherMap API key not configured', loading: false };
  }

  const { lat, lon } = coordinates;
  const url = `${WEATHER_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const cacheKey = `weather_${lat}_${lon}`;

  const response = await fetchWithErrorHandling<CurrentWeather>(url, cacheKey);
  if (response.error) {
    return { data: null, error: response.error, loading: false };
  }

  return { data: response.data, error: null, loading: false };
}

/**
 * Fetch 5-day weather forecast by coordinates
 */
export async function fetchWeatherForecast(
  coordinates: Coordinates
): Promise<ApiResponse<WeatherForecast>> {
  if (!API_KEY) {
    return { data: null, error: 'OpenWeatherMap API key not configured', loading: false };
  }

  const { lat, lon } = coordinates;
  const url = `${WEATHER_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const cacheKey = `forecast_${lat}_${lon}`;

  const response = await fetchWithErrorHandling<WeatherForecast>(url, cacheKey);
  if (response.error) {
    return { data: null, error: response.error, loading: false };
  }

  return { data: response.data, error: null, loading: false };
}

/**
 * Fetch user location based on IP address
 */
export async function fetchUserLocation(): Promise<ApiResponse<LocationData>> {
  const cacheKey = 'user_location';
  return fetchWithErrorHandling<LocationData>(
    LOCATION_API_URL,
    cacheKey,
    LOCATION_CACHE_DURATION
  );
}

/**
 * Fetch weather data for a specific city
 */
export async function fetchWeatherByCity(
  cityName: string
): Promise<ApiResponse<CurrentWeather>> {
  if (!API_KEY) {
    return { data: null, error: 'OpenWeatherMap API key not configured', loading: false };
  }

  const url = `${WEATHER_BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`;
  const cacheKey = `weather_city_${cityName.toLowerCase()}`;

  const response = await fetchWithErrorHandling<CurrentWeather>(url, cacheKey);
  if (response.error) {
    return { data: null, error: response.error, loading: false };
  }

  return { data: response.data, error: null, loading: false };
}

/**
 * Fetch forecast data for a specific city
 */
export async function fetchForecastByCity(
  cityName: string
): Promise<ApiResponse<WeatherForecast>> {
  if (!API_KEY) {
    return { data: null, error: 'OpenWeatherMap API key not configured', loading: false };
  }

  const url = `${WEATHER_BASE_URL}/forecast?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`;
  const cacheKey = `forecast_city_${cityName.toLowerCase()}`;

  const response = await fetchWithErrorHandling<WeatherForecast>(url, cacheKey);
  if (response.error) {
    return { data: null, error: response.error, loading: false };
  }

  return { data: response.data, error: null, loading: false };
}


/**
 * Clear all cached data
 */
export function clearWeatherCache(): void {
  cache.clear();
}

/**
 * Get cache statistics
 */
export function getCacheStats(): { size: number; keys: string[] } {
  return {
    size: cache.size,
    keys: Array.from(cache.keys())
  };
}