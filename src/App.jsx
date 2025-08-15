import { useState } from "react";
import axios from "axios";
import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    try {
      setError("");
      setWeather(null);
      setAqi(null);

      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_WEATHER_KEY}&units=metric`
      );

      setWeather(weatherRes.data);

      const { lon, lat } = weatherRes.data.coord;
      const aqiRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_WEATHER_KEY}`
      );

      setAqi(aqiRes.data.list[0].main.aqi);
    } catch {
      setError("City not found. Try again!");
    }
  };

  return (
    <div className="app">
      <h1>Weather & Air Quality</h1>
      <SearchBar onSearch={fetchWeather} />
      {error && <ErrorMessage message={error} />}
      {weather && <WeatherCard weather={weather} aqi={aqi} />}
    </div>
  );
}
