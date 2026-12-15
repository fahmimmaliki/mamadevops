import { toCurrentWeather, toForecast, toWeatherCondition } from '../api';

const sample = {
  current: {
    temperature_2m: 28.4,
    apparent_temperature: 31.2,
    relative_humidity_2m: 74,
    weather_code: 61,
    wind_speed_10m: 3.1,
    is_day: 0,
  },
  daily: {
    time: ['2026-12-15', '2026-12-16'],
    weather_code: [3, 95],
    temperature_2m_max: [30, 31],
    temperature_2m_min: [24, 25],
  },
};

describe('Open-Meteo mapping', () => {
  it('maps WMO codes to description and day/night icon', () => {
    expect(toWeatherCondition(0)).toMatchObject({ description: 'clear sky', icon: '01d' });
    expect(toWeatherCondition(61, false)).toMatchObject({ description: 'light rain', icon: '10n' });
    expect(toWeatherCondition(1234).description).toBe('unknown');
  });

  it('builds current weather with today min/max', () => {
    const current = toCurrentWeather(sample, 'Jakarta');
    expect(current.name).toBe('Jakarta');
    expect(current.main).toEqual({ temp: 28.4, feels_like: 31.2, temp_min: 24, temp_max: 30, humidity: 74 });
    expect(current.weather[0].icon).toBe('10n');
    expect(current.wind.speed).toBe(3.1);
  });

  it('builds one forecast item per day on the right local date', () => {
    const { list } = toForecast(sample);
    expect(list).toHaveLength(2);
    expect(new Date(list[1].dt * 1000).getDate()).toBe(16);
    expect(list[1].weather[0].description).toBe('thunderstorm');
    expect(list[0].main).toEqual({ temp_min: 24, temp_max: 30 });
  });
});

describe('location fetching', () => {
  const location = { city: 'Bandung', latitude: -6.9, longitude: 107.6 };

  function loadApi() {
    let api!: typeof import('../api');
    jest.isolateModules(() => {
      api = require('../api');
    });
    return api;
  }

  beforeEach(() => {
    localStorage.clear();
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => location }) as jest.Mock;
  });

  it('shares one request between concurrent callers', async () => {
    const api = loadApi();
    const [a, b] = await Promise.all([api.fetchUserLocation(), api.fetchUserLocation()]);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(a.data).toEqual(location);
    expect(b.data).toEqual(location);
  });

  it('reuses the saved location after a reload', async () => {
    await loadApi().fetchUserLocation();
    const reloaded = loadApi();
    const result = await reloaded.fetchUserLocation();
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(result.data).toEqual(location);
  });

  it('fetches again once the saved location is older than an hour', async () => {
    localStorage.setItem('user_location', JSON.stringify({ data: location, timestamp: Date.now() - 2 * 3600 * 1000 }));
    await loadApi().fetchUserLocation();
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
