# MAMADEVOPS SITE

## Project Description

MAMADEVOPS SITE is a comprehensive desktop-like web application featuring a blog system with dev.to integration, system monitoring tools, weather widgets, and performance optimizations. It provides a unique user experience with a book-like UI for blogs, real-time system monitoring for CPU, RAM, and network, and an intuitive settings app.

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

## Blog Feature

The comprehensive blog feature integrates with dev.to to fetch and display blog posts in a book-like UI. It includes navigation, post cards, and a rich reading experience.

## Settings App

The settings app provides configuration options with a close button for easy navigation.

## Desktop Background Customization

The desktop environment now supports dynamic background customization through an intuitive right-click context menu.

### Features

- **Right-Click Context Menu**: Right-click anywhere on the desktop background to access the background selection menu
- **Multiple Background Options**: Choose from 5 beautiful background images:
  - Mama DevOps (default)
  - Mama Background
  - Butterfly
  - Arch UWU
  - Debian UWU
- **Persistent Settings**: Your background choice is automatically saved and restored on page reload
- **Realistic Desktop Experience**: Context menu appears exactly where you right-click with proper desktop styling
- **Keyboard Navigation**: Press Escape to close the menu
- **Visual Feedback**: Current background shows a checkmark in the menu

### Usage

1. Right-click anywhere on the desktop background
2. Select your preferred background from the context menu
3. The background changes immediately and is saved for future sessions
4. Click outside the menu or press Escape to cancel

## System Monitoring Widgets

Real-time monitoring widgets for CPU usage, RAM consumption, and network activity, displayed in the taskbar for quick access.

## Weather Widget

Enhanced weather widget with location detection and auto-update functionality, providing current conditions and forecasts.

## Performance Optimizations

Implemented bundle size optimizations and lazy loading to improve application performance and load times.