export function formatTemperature(value) {
  return `${Math.round(value)}°C`;
}

export function formatWind(value) {
  return `${Math.round(value)} m/s`;
}

export function formatHumidity(value) {
  return `${Math.round(value)}%`;
}

export function formatPressure(value) {
  return `${Math.round(value)} hPa`;
}

export function formatVisibility(value) {
  return `${(value / 1000).toFixed(1)} km`;
}

export function formatTime(timestamp, timezoneOffset) {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function formatDay(timestamp, timezoneOffset) {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleDateString([], { weekday: 'short' });
}

export function createIconUrl(icon) {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}
