import { getCurrentWeather, getForecast } from './api.js';
import { renderError, renderForecast, renderStats, renderWeather, showLoading } from './ui.js';

export function attachSearchHandler(defaultCity = 'London') {
  const form = document.querySelector('[data-search-form]');
  const input = document.querySelector('[data-search-input]');

  const loadWeather = async (city) => {
    if (!city) {
      renderError('Please enter a city name.');
      return;
    }

    showLoading();

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ]);

      renderWeather(weatherData);
      renderStats(weatherData);
      renderForecast(forecastData);
    } catch (error) {
      renderError(error.message || 'Something went wrong while loading weather data.');
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    await loadWeather(input.value.trim());
  });

  input.value = defaultCity;
  loadWeather(defaultCity);
}
