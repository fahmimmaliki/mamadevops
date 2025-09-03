# MAMADEVOPS SITE

## Weather API

This project uses [OpenWeatherMap](https://openweathermap.org/) for weather data. OpenWeatherMap provides:

- Current weather conditions
- 5-day weather forecast
- Global coverage
- High accuracy weather data
- Free tier available with API key

### Weather Features

- **Current Weather**: Temperature, conditions, humidity, wind speed
- **5-Day Forecast**: Daily high/low temperatures and weather conditions
- **Auto Location Detection**: Uses IP geolocation to detect your location
- **Unit Conversion**: Support for Celsius/Fahrenheit
- **Auto Updates**: Configurable update intervals (default: 10 minutes)

### Configuration

Get your free API key from [OpenWeatherMap](https://openweathermap.org/api) and add it to your `.env.local` file:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

Weather update intervals can be configured via environment variables:

- `NEXT_PUBLIC_WEATHER_UPDATE_INTERVAL`: Update interval in milliseconds (default: 600000 = 10 minutes)
- `NEXT_PUBLIC_LOCATION_CACHE_DURATION`: Location cache duration in milliseconds (default: 3600000 = 1 hour)