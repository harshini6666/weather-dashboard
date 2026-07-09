import {
  createIconUrl,
  formatDay,
  formatHumidity,
  formatPressure,
  formatTemperature,
  formatTime,
  formatVisibility,
  formatWind,
} from './helpers.js';

const weatherCard = document.getElementById('weather-card');
const loadingState = document.getElementById('loading-state');
const statusBanner = document.getElementById('status');
const statsGrid = document.getElementById('stats-grid');
const hourlyForecast = document.getElementById('hourly-forecast');
const dailyForecast = document.getElementById('daily-forecast');

export function showLoading() {
  loadingState.hidden = false;
  weatherCard.innerHTML = '';
  weatherCard.appendChild(loadingState);
  statusBanner.textContent = '';
  statusBanner.className = 'status-banner';
}

export function renderWeather(data) {
  const timezoneOffset = data.timezone || 0;
  const main = data.main;
  const weather = data.weather?.[0];

  const markup = `
    <div class="hero-main fade-in">
      <div class="hero-title">
        <p class="eyebrow">${data.name}, ${data.sys?.country || ''}</p>
        <h2>${Math.round(main.temp)}°C</h2>
        <p>${weather?.description?.replace(/(^\w|\s+\w)/g, (m) => m.toUpperCase()) || 'Weather conditions'}</p>
      </div>
      <img class="weather-icon" src="${createIconUrl(weather.icon)}" alt="${weather.description}" />
    </div>
    <div class="hero-meta">
      <div class="meta-box">
        <strong>${formatHumidity(main.humidity)}</strong>
        <span>Humidity</span>
      </div>
      <div class="meta-box">
        <strong>${formatWind(data.wind.speed)}</strong>
        <span>Wind</span>
      </div>
      <div class="meta-box">
        <strong>${formatPressure(main.pressure)}</strong>
        <span>Pressure</span>
      </div>
      <div class="meta-box">
        <strong>${formatVisibility(data.visibility)}</strong>
        <span>Visibility</span>
      </div>
    </div>
  `;

  weatherCard.innerHTML = markup;
  weatherCard.querySelector('.hero-main').classList.add('fade-in');
}

export function renderStats(data) {
  const items = [
    { label: 'Feels like', value: formatTemperature(data.main.feels_like) },
    { label: 'Min temp', value: formatTemperature(data.main.temp_min) },
    { label: 'Max temp', value: formatTemperature(data.main.temp_max) },
    { label: 'Sunrise', value: formatTime(data.sys.sunrise, data.timezone) },
  ];

  statsGrid.innerHTML = items
    .map(
      (item) => `
        <article class="stat-card fade-in">
          <div class="value">${item.value}</div>
          <div class="label">${item.label}</div>
        </article>
      `,
    )
    .join('');
}

export function renderForecast(data) {
  const hourlyItems = (data.hourly || data.list || []).slice(0, 6);
  const hourly = hourlyItems.map((item, index) => {
    const weather = item.weather?.[0];
    return `
      <li class="forecast-item">
        <div class="left">
          <img class="icon" src="${createIconUrl(weather.icon)}" alt="${weather.description}" />
          <div>
            <div>${index === 0 ? 'Now' : formatTime(item.dt, data.city.timezone)}</div>
            <div class="muted">${weather.description}</div>
          </div>
        </div>
        <div>${formatTemperature(item.main.temp)}</div>
      </li>
    `;
  });

  hourlyForecast.innerHTML = hourly.join('');

  const dailyItems = (data.daily || data.list || []).slice(0, 5);
  const daily = dailyItems.map((item) => {
    const weather = item.weather?.[0];
    return `
      <li class="forecast-item">
        <div class="left">
          <img class="icon" src="${createIconUrl(weather.icon)}" alt="${weather.description}" />
          <div>
            <div>${formatDay(item.dt, data.city.timezone)}</div>
            <div class="muted">${weather.description}</div>
          </div>
        </div>
        <div>${formatTemperature(item.main.temp)}</div>
      </li>
    `;
  });

  dailyForecast.innerHTML = daily.join('');
}

export function renderError(message) {
  statusBanner.textContent = message;
  statusBanner.className = 'status-banner error';
  weatherCard.innerHTML = `
    <div class="loading-state">
      <p>${message}</p>
    </div>
  `;
  statsGrid.innerHTML = '';
  hourlyForecast.innerHTML = '';
  dailyForecast.innerHTML = '';
}
