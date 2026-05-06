import { API_KEY } from "../constants/weather";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

async function fetchWeather(city) {
  const response = await fetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);

  if (!response.ok) {
    throw new Error("City not found. Please try again.");
  }

  return response.json();
}

async function fetchForecast(city) {
  const response = await fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);

  if (!response.ok) {
    throw new Error("Forecast is unavailable for this city.");
  }

  return response.json();
}

async function fetchWeatherBundle(city) {
  const [weather, forecast] = await Promise.all([fetchWeather(city), fetchForecast(city)]);
  return { weather, forecast };
}

export { fetchForecast, fetchWeather, fetchWeatherBundle };