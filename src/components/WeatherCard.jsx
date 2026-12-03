export default function WeatherCard({ weather }) {
  return (
    <section>
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <h3>{Math.round(weather.main.temp)} °C</h3>
      <p>{weather.weather[0].description}</p>

      <p>Feels like: {weather.main.feels_like} °C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {weather.wind.speed} m/s</p>
      <p>Pressure: {weather.main.pressure} hPa</p>
    </section>
  );
}