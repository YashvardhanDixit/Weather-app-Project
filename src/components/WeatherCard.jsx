 function WeatherCard({ weather, aqi }) {
  return (
    <div className="card">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <p>🌡 {weather.main.temp}°C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>💨 Wind: {weather.wind.speed} m/s</p>
      {aqi && <p>🌱 Air Quality Index: {aqi}</p>}
    </div>
  );
}
export default WeatherCard;