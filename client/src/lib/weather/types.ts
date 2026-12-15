// Weather data shaped like the old OpenWeatherMap responses (only the fields the UI reads),
// filled from Open-Meteo in api.ts.
export interface Coordinates {
  lat: number;
  lon: number;
}

export interface WeatherCondition {
  id: number; // WMO weather code
  main: string;
  description: string;
  icon: string; // OpenWeatherMap icon code, e.g. "10d"
}

export interface MainWeatherData {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
}

export interface CurrentWeather {
  name: string;
  weather: WeatherCondition[];
  main: MainWeatherData;
  wind: { speed: number }; // m/s
}

export interface ForecastItem {
  dt: number; // unix seconds
  main: Pick<MainWeatherData, 'temp_min' | 'temp_max'>;
  weather: WeatherCondition[];
}

export interface WeatherForecast {
  list: ForecastItem[];
}

// Location Types (for IP geolocation)
export interface LocationData {
  ip: string;
  city: string;
  region: string;
  region_code: string;
  country: string;
  country_code: string;
  country_code_iso3: string;
  country_capital: string;
  country_tld: string;
  country_name: string;
  continent_code: string;
  in_eu: boolean;
  postal: string | null;
  latitude: number;
  longitude: number;
  timezone: string;
  utc_offset: string;
  country_calling_code: string;
  currency: string;
  currency_name: string;
  languages: string;
  country_area: number;
  country_population: number;
  asn: string;
  org: string;
}

// Hook return types
export interface WeatherDataState {
  current: CurrentWeather | null;
  forecast: WeatherForecast | null;
  loading: boolean;
  error: string | null;
}

export interface LocationState {
  location: LocationData | null;
  loading: boolean;
  error: string | null;
}

// API Response types
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

// Cache types
export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

export interface WeatherCache {
  current: CacheEntry<CurrentWeather> | null;
  forecast: CacheEntry<WeatherForecast> | null;
  location: CacheEntry<LocationData> | null;
}