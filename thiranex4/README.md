# Weather Dashboard

A simple real-time weather dashboard built with vanilla HTML, CSS, and JavaScript. It uses the OpenWeatherMap API through the Fetch API and async/await to display current weather, key metrics, and short-term forecasts for a searched city.

## Features

- Search weather by city name
- Display current temperature, humidity, wind, pressure, and visibility
- Show a short hourly and daily forecast
- Handle network and API errors gracefully
- Responsive layout for desktop and mobile

## Setup

1. Replace the placeholder API key in [js/config.js](js/config.js) with your own OpenWeatherMap API key.
2. Open [index.html](index.html) in a browser, or serve the folder with a simple local server.

### Run locally with a static server

If you have Python installed, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Project Structure

- [index.html](index.html) — Main page structure
- [css/](css/) — Styling files
- [js/](js/) — Application logic, API calls, UI rendering, and event handlers

## Notes

- The app uses the OpenWeatherMap API, which requires an API key.
- The free tier has request limits, so use your key responsibly.
