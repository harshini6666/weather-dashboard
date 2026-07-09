export const GEOCODING_API_BASE_URL = 'https://geocoding-api.open-meteo.com/v1';
export const WEATHER_API_BASE_URL = 'https://api.open-meteo.com/v1';

export function buildGeocodingUrl(city) {
  const query = encodeURIComponent(city);
  return `${GEOCODING_API_BASE_URL}/search?name=${query}&count=1&language=en&format=json`;
}

export function buildForecastUrl(latitude, longitude) {
  return `${WEATHER_API_BASE_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=5`;
}
