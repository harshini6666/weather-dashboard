import { buildForecastUrl, buildGeocodingUrl } from './config.js';

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || 'Unable to fetch weather data.');
  }

  return response.json();
}

function mapWeatherCode(code) {
  const weatherMap = {
    0: { description: 'Clear sky', icon: '01d' },
    1: { description: 'Mostly clear', icon: '02d' },
    2: { description: 'Partly cloudy', icon: '03d' },
    3: { description: 'Overcast', icon: '04d' },
    45: { description: 'Fog', icon: '50d' },
    48: { description: 'Rime fog', icon: '50d' },
    51: { description: 'Light drizzle', icon: '09d' },
    53: { description: 'Drizzle', icon: '09d' },
    55: { description: 'Heavy drizzle', icon: '09d' },
    61: { description: 'Light rain', icon: '10d' },
    63: { description: 'Rain', icon: '10d' },
    65: { description: 'Heavy rain', icon: '10d' },
    71: { description: 'Light snow', icon: '13d' },
    73: { description: 'Snow', icon: '13d' },
    75: { description: 'Heavy snow', icon: '13d' },
    95: { description: 'Thunderstorm', icon: '11d' },
    96: { description: 'Thunderstorm with hail', icon: '11d' },
    99: { description: 'Thunderstorm with hail', icon: '11d' },
  };

  return weatherMap[code] || { description: 'Weather conditions', icon: '01d' };
}

function toUnixTime(value) {
  return Math.floor(new Date(value).getTime() / 1000);
}

export async function getCurrentWeather(city) {
  const geocodingUrl = buildGeocodingUrl(city);
  const geocodingData = await fetchJson(geocodingUrl);
  const location = geocodingData.results?.[0];

  if (!location) {
    throw new Error(`No city found for "${city}".`);
  }

  const forecastUrl = buildForecastUrl(location.latitude, location.longitude);
  const forecastData = await fetchJson(forecastUrl);
  const current = forecastData.current;
  const daily = forecastData.daily;
  const weather = mapWeatherCode(current.weather_code);

  return {
    name: location.name,
    timezone: forecastData.utc_offset_seconds || 0,
    sys: {
      country: location.country_code,
      sunrise: toUnixTime(daily.sunrise[0]),
      sunset: toUnixTime(daily.sunset[0]),
    },
    main: {
      temp: current.temperature_2m,
      feels_like: current.apparent_temperature,
      temp_min: daily.temperature_2m_min[0],
      temp_max: daily.temperature_2m_max[0],
      humidity: current.relative_humidity_2m,
      pressure: current.pressure_msl,
    },
    weather: [{ description: weather.description, icon: weather.icon }],
    wind: { speed: current.wind_speed_10m },
    visibility: 10000,
  };
}

export async function getForecast(city) {
  const geocodingUrl = buildGeocodingUrl(city);
  const geocodingData = await fetchJson(geocodingUrl);
  const location = geocodingData.results?.[0];

  if (!location) {
    throw new Error(`No city found for "${city}".`);
  }

  const forecastUrl = buildForecastUrl(location.latitude, location.longitude);
  const forecastData = await fetchJson(forecastUrl);

  const hourly = forecastData.hourly.time.slice(0, 6).map((time, index) => {
    const weather = mapWeatherCode(forecastData.hourly.weather_code[index]);
    return {
      dt: toUnixTime(time),
      weather: [{ description: weather.description, icon: weather.icon }],
      main: { temp: forecastData.hourly.temperature_2m[index] },
    };
  });

  const daily = forecastData.daily.time.slice(0, 5).map((time, index) => {
    const weather = mapWeatherCode(forecastData.daily.weather_code[index]);
    return {
      dt: toUnixTime(time),
      weather: [{ description: weather.description, icon: weather.icon }],
      main: {
        temp: forecastData.daily.temperature_2m_max[index],
      },
    };
  });

  return {
    city: { timezone: forecastData.utc_offset_seconds || 0 },
    list: hourly,
    hourly,
    daily,
  };
}
