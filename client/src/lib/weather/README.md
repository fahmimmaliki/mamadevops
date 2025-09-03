# Weather API Integration

This module provides a complete weather API integration using OpenWeatherMap API with React hooks for easy consumption in Next.js applications.

## Features

- ✅ Current weather data fetching
- ✅ 5-day weather forecast
- ✅ IP-based geolocation with caching
- ✅ Automatic data refresh
- ✅ Comprehensive error handling
- ✅ Loading states management
- ✅ TypeScript support
- ✅ Modular and reusable architecture
- ✅ Environment variable configuration

## Setup

### 1. Environment Variables

Create a `.env.local` file in your project root and add your OpenWeatherMap API key:

```bash
NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
```

Get your API key from [OpenWeatherMap](https://openweathermap.org/api).

### 2. Installation

The required dependencies are already included in the project:
- React hooks
- TypeScript types
- Fetch API

## Usage

### Basic Weather Data

```tsx
import { useWeatherDataWithLocation } from '@/lib/weather';

function WeatherComponent() {
  const { current, forecast, loading, error } = useWeatherDataWithLocation();

  if (loading) return <div>Loading weather...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Current Weather: {current?.name}</h2>
      <p>Temperature: {current?.main.temp}°C</p>
      <p>Weather: {current?.weather[0].description}</p>
    </div>
  );
}
```

### Weather Data by Coordinates

```tsx
import { useWeatherData } from '@/lib/weather';

function WeatherByCoords() {
  const coordinates = { lat: 40.7128, lon: -74.0060 }; // New York
  const { current, forecast, loading, error } = useWeatherData(coordinates);

  // ... render weather data
}
```

### Weather Data by City Name

```tsx
import { useWeatherData } from '@/lib/weather';

function WeatherByCity() {
  const { current, forecast, loading, error, fetchByCity } = useWeatherData();

  const handleCitySearch = async (cityName: string) => {
    await fetchByCity(cityName);
  };

  // ... render weather data
}
```

### Location Detection

```tsx
import { useLocation } from '@/lib/weather';

function LocationComponent() {
  const { location, loading, error } = useLocation();

  if (loading) return <div>Detecting location...</div>;
  if (error) return <div>Location error: {error}</div>;

  return (
    <div>
      <p>City: {location?.city}</p>
      <p>Country: {location?.country_name}</p>
      <p>Coordinates: {location?.latitude}, {location?.longitude}</p>
    </div>
  );
}
```

### Auto-Updating Weather Data

```tsx
import { useWeatherDataWithAutoUpdate } from '@/lib/weather';

function AutoUpdateWeather() {
  const { current, forecast, loading, error, autoUpdate } = useWeatherDataWithAutoUpdate(
    undefined, // coordinates
    undefined, // cityName
    {
      enabled: true,
      interval: 10 * 60 * 1000, // 10 minutes
      onUpdate: () => console.log('Weather updated!'),
    }
  );

  return (
    <div>
      <button onClick={autoUpdate.forceUpdate}>
        Force Update
      </button>
      <button onClick={autoUpdate.startAutoUpdate}>
        Start Auto Update
      </button>
      <button onClick={autoUpdate.stopAutoUpdate}>
        Stop Auto Update
      </button>
      {/* ... render weather data */}
    </div>
  );
}
```

## API Reference

### Hooks

#### `useWeatherData(coordinates?, cityName?)`

Fetches weather data by coordinates or city name.

**Parameters:**
- `coordinates?: Coordinates` - Optional coordinates object
- `cityName?: string` - Optional city name

**Returns:**
```tsx
{
  current: CurrentWeather | null;
  forecast: WeatherForecast | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  fetchByCity: (city: string) => Promise<void>;
  clearCache: () => void;
}
```

#### `useWeatherDataWithLocation()`

Combines weather data fetching with automatic location detection.

**Returns:** Same as `useWeatherData` plus location-specific properties.

#### `useLocation()`

Fetches user location using IP geolocation.

**Returns:**
```tsx
{
  location: LocationData | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  clearCache: () => void;
}
```

#### `useWeatherAutoUpdate(weatherData, options)`

Provides automatic weather data updates.

**Parameters:**
- `weatherData` - Weather data hook result
- `options` - Auto-update configuration

**Options:**
```tsx
{
  enabled?: boolean;        // Default: true
  interval?: number;        // Update interval in ms, Default: 10 minutes
  onUpdate?: () => void;    // Callback after each update
}
```

### Utility Functions

#### `fetchCurrentWeather(coordinates)`

Fetches current weather for given coordinates.

#### `fetchWeatherForecast(coordinates)`

Fetches 5-day forecast for given coordinates.

#### `fetchWeatherByCity(cityName)`

Fetches current weather for a city.

#### `fetchForecastByCity(cityName)`

Fetches forecast for a city.

#### `clearWeatherCache()`

Clears all cached weather data.

### Types

All TypeScript types are exported from the main module:

- `CurrentWeather` - Current weather data structure
- `WeatherForecast` - 5-day forecast data structure
- `LocationData` - IP geolocation data structure
- `Coordinates` - Latitude/longitude coordinates
- `WeatherDataState` - Weather data state interface
- And many more...

## Configuration

### Environment Variables

- `NEXT_PUBLIC_WEATHER_API_KEY` - Your OpenWeatherMap API key (required)
- `NEXT_PUBLIC_WEATHER_UPDATE_INTERVAL` - Auto-update interval in milliseconds (optional, default: 600000ms)
- `NEXT_PUBLIC_LOCATION_CACHE_DURATION` - Location cache duration in milliseconds (optional, default: 3600000ms)

### Cache Configuration

The module includes intelligent caching:
- Weather data: 10 minutes (configurable)
- Location data: 1 hour (configurable)
- Automatic cache invalidation
- Cache statistics available via `getCacheStats()`

## Error Handling

All hooks include comprehensive error handling:
- API errors are caught and returned as `error` strings
- Loading states are properly managed
- Network failures are handled gracefully
- Invalid API keys are detected and reported

## Best Practices

1. **Always check for API key** before making requests
2. **Handle loading states** in your UI
3. **Display user-friendly error messages**
4. **Use auto-update sparingly** to avoid excessive API calls
5. **Cache location data** to improve user experience
6. **Validate coordinates** before making API calls

## Examples

See the usage examples above for common patterns. The hooks are designed to be composable and can be combined in various ways to fit your application's needs.

## License

This weather integration module is part of the project and follows the same license terms.