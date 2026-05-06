import { useState } from "react";
import { fetchWeatherBundle } from "../services/weatherApi";

function useWeather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);

  const search = async () => {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError("Type a city name to search.");
      return;
    }

    setLoading(true);
    setError("");
    setVisible(false);

    try {
      const { weather: weatherData, forecast: forecastData } = await fetchWeatherBundle(trimmedCity);
      const forecastItems = forecastData.list.filter((_, index) => index % 8 === 0).slice(0, 5);
      const hourlyItems = forecastData.list.slice(0, 8);

      setWeather(weatherData);
      setForecast(forecastItems);
      setHourly(hourlyItems);

      window.setTimeout(() => setVisible(true), 50);
    } catch (fetchError) {
      setError(fetchError.message);
      setWeather(null);
      setForecast([]);
      setHourly([]);
    } finally {
      setLoading(false);
    }
  };

  return { city, setCity, weather, forecast, hourly, loading, error, visible, search };
}

export { useWeather };