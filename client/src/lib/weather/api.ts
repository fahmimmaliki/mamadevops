import {
  CurrentWeather,
  WeatherForecast,
  WeatherCondition,
  LocationData,
  Coordinates,
  ApiResponse,
} from './types';

// Open-Meteo: free, no API key (non-commercial use)
const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const LOCATION_API_URL = 'https://ipapi.co/json/';

// Cache configuration from environment variables
const CACHE_DURATION = parseInt(process.env.NEXT_PUBLIC_WEATHER_UPDATE_INTERVAL || '600000'); // Default 10 minutes
const LOCATION_CACHE_DURATION = parseInt(process.env.NEXT_PUBLIC_LOCATION_CACHE_DURATION || '3600000'); // Default 1 hour
const MAX_CACHE_SIZE = 50; // Maximum number of cache entries

// Simple in-memory cache
const cache = new Map<string, { data: unknown; timestamp: number }>();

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
    return cached.data as T;
  }
  return null;
}

/**
 * Set cached data with size limit
 */
function setCachedData(key: string, data: unknown): void {
  // If cache is at max size, remove oldest entry
  if (cache.size >= MAX_CACHE_SIZE) {
    const firstKey = cache.keys().next().value;
    if (firstKey) {
      cache.delete(firstKey);
    }
  }

  cache.set(key, { data, timestamp: Date.now() });
}

/**
 * Generic API fetch function with error handling
 */
// Callers that ask for the same key at the same time share one request
// (e.g. the taskbar icon and the weather widget both load on mount).
const inFlight = new Map<string, Promise<ApiResponse<unknown>>>();

function fetchWithErrorHandling<T>(
  url: string,
  cacheKey?: string,
  cacheDuration: number = CACHE_DURATION
): Promise<ApiResponse<T>> {
  if (cacheKey) {
    const cachedData = getCachedData<T>(cacheKey, cacheDuration);
    if (cachedData) {
      return Promise.resolve({ data: cachedData, error: null, loading: false });
    }
    const pending = inFlight.get(cacheKey);
    if (pending) {
      return pending as Promise<ApiResponse<T>>;
    }
    const request = fetchFromNetwork<T>(url, cacheKey).finally(() => inFlight.delete(cacheKey));
    inFlight.set(cacheKey, request);
    return request;
  }
  return fetchFromNetwork<T>(url);
}

async function fetchFromNetwork<T>(url: string, cacheKey?: string): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: T = await response.json();

    // Cache the result
    if (cacheKey) {
      setCachedData(cacheKey, data);
    }

    return { data, error: null, loading: false };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error(`[Weather API] Error: ${errorMessage}`);
    return { data: null, error: errorMessage, loading: false };
  }
}

// WMO weather code -> [description, OpenWeatherMap icon code without day/night suffix]
const WMO_CODES: Record<number, [string, string]> = {
  0: ['clear sky', '01'],
  1: ['mainly clear', '02'],
  2: ['partly cloudy', '03'],
  3: ['overcast', '04'],
  45: ['fog', '50'],
  48: ['depositing rime fog', '50'],
  51: ['light drizzle', '09'],
  53: ['drizzle', '09'],
  55: ['dense drizzle', '09'],
  56: ['freezing drizzle', '09'],
  57: ['dense freezing drizzle', '09'],
  61: ['light rain', '10'],
  63: ['rain', '10'],
  65: ['heavy rain', '10'],
  66: ['freezing rain', '13'],
  67: ['heavy freezing rain', '13'],
  71: ['light snow', '13'],
  73: ['snow', '13'],
  75: ['heavy snow', '13'],
  77: ['snow grains', '13'],
  80: ['light rain showers', '09'],
  81: ['rain showers', '09'],
  82: ['violent rain showers', '09'],
  85: ['snow showers', '13'],
  86: ['heavy snow showers', '13'],
  95: ['thunderstorm', '11'],
  96: ['thunderstorm with hail', '11'],
  99: ['thunderstorm with heavy hail', '11'],
};

export function toWeatherCondition(code: number, isDay = true): WeatherCondition {
  const [description, icon] = WMO_CODES[code] ?? ['unknown', '03'];
  return { id: code, main: description, description, icon: `${icon}${isDay ? 'd' : 'n'}` };
}

interface OpenMeteoResponse {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

function fetchOpenMeteo({ lat, lon }: Coordinates): Promise<ApiResponse<OpenMeteoResponse>> {
  const url =
    `${WEATHER_BASE_URL}?latitude=${lat}&longitude=${lon}` +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
    '&wind_speed_unit=ms&timezone=auto&forecast_days=5';
  const cacheKey = `open_meteo_${lat}_${lon}`;
  // current weather and forecast share this one request
  return fetchWithErrorHandling<OpenMeteoResponse>(url, cacheKey);
}

export function toCurrentWeather(data: OpenMeteoResponse, name: string): CurrentWeather {
  const { current, daily } = data;
  return {
    name,
    weather: [toWeatherCondition(current.weather_code, current.is_day === 1)],
    main: {
      temp: current.temperature_2m,
      feels_like: current.apparent_temperature,
      temp_min: daily.temperature_2m_min[0],
      temp_max: daily.temperature_2m_max[0],
      humidity: current.relative_humidity_2m,
    },
    wind: { speed: current.wind_speed_10m },
  };
}

export function toForecast(data: OpenMeteoResponse): WeatherForecast {
  const { daily } = data;
  return {
    list: daily.time.map((date, i) => ({
      // noon local time so the day never shifts when formatted
      dt: Math.floor(new Date(`${date}T12:00:00`).getTime() / 1000),
      main: { temp_min: daily.temperature_2m_min[i], temp_max: daily.temperature_2m_max[i] },
      weather: [toWeatherCondition(daily.weather_code[i])],
    })),
  };
}

// shortcut: city name comes from the cached IP location (Open-Meteo has no reverse geocoding); falls back to "Your location".
function cachedCityName(): string {
  return getCachedData<LocationData>('user_location', LOCATION_CACHE_DURATION)?.city || 'Your location';
}

/**
 * Fetch current weather data by coordinates
 */
export async function fetchCurrentWeather(
  coordinates: Coordinates,
  name: string = cachedCityName()
): Promise<ApiResponse<CurrentWeather>> {
  const response = await fetchOpenMeteo(coordinates);
  if (!response.data) {
    return { data: null, error: response.error, loading: false };
  }
  return { data: toCurrentWeather(response.data, name), error: null, loading: false };
}

/**
 * Fetch 5-day weather forecast by coordinates
 */
export async function fetchWeatherForecast(
  coordinates: Coordinates
): Promise<ApiResponse<WeatherForecast>> {
  const response = await fetchOpenMeteo(coordinates);
  if (!response.data) {
    return { data: null, error: response.error, loading: false };
  }
  return { data: toForecast(response.data), error: null, loading: false };
}

/**
 * Fetch user location based on IP address
 */
export async function fetchUserLocation(): Promise<ApiResponse<LocationData>> {
  const cacheKey = 'user_location';
  // ipapi.co's free tier is rate limited, so keep the location across reloads too
  try {
    const saved = JSON.parse(localStorage.getItem(cacheKey) ?? 'null');
    if (saved && isCacheValid(saved.timestamp, LOCATION_CACHE_DURATION)) {
      cache.set(cacheKey, saved);
      return { data: saved.data, error: null, loading: false };
    }
  } catch {
    // unreadable entry or no localStorage: fall through to the network
  }

  const response = await fetchWithErrorHandling<LocationData>(
    LOCATION_API_URL,
    cacheKey,
    LOCATION_CACHE_DURATION
  );
  if (response.data) {
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ data: response.data, timestamp: Date.now() }));
    } catch {
      // storage full or blocked: the in-memory cache still works
    }
  }
  return response;
}

async function geocodeCity(
  cityName: string
): Promise<ApiResponse<{ coordinates: Coordinates; name: string }>> {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(cityName)}&count=1`;
  const response = await fetchWithErrorHandling<{
    results?: { latitude: number; longitude: number; name: string }[];
  }>(url, `geocode_${cityName.toLowerCase()}`);
  const place = response.data?.results?.[0];
  if (!place) {
    return { data: null, error: response.error ?? `City not found: ${cityName}`, loading: false };
  }
  return {
    data: { coordinates: { lat: place.latitude, lon: place.longitude }, name: place.name },
    error: null,
    loading: false,
  };
}

/**
 * Fetch weather data for a specific city
 */
export async function fetchWeatherByCity(
  cityName: string
): Promise<ApiResponse<CurrentWeather>> {
  const place = await geocodeCity(cityName);
  if (!place.data) {
    return { data: null, error: place.error, loading: false };
  }
  return fetchCurrentWeather(place.data.coordinates, place.data.name);
}

/**
 * Fetch forecast data for a specific city
 */
export async function fetchForecastByCity(
  cityName: string
): Promise<ApiResponse<WeatherForecast>> {
  const place = await geocodeCity(cityName);
  if (!place.data) {
    return { data: null, error: place.error, loading: false };
  }
  return fetchWeatherForecast(place.data.coordinates);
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