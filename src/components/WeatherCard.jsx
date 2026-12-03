export default function WeatherCard({ weather }) {
  return (
    <section className="weather-card">
      <div className="weather-overview">
        <div>
          <p className="weather-label">Current weather</p>

          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <p className="temperature">
            {Math.round(weather.main.temp)}°C
          </p>

          <p className="weather-description">
            {weather.weather[0].description}
          </p>
        </div>

        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />
      </div>

      <dl className="weather-details">
        <div className="detail-card">
          <dt>Feels like</dt>
          <dd>{weather.main.feels_like.toFixed(1)}°C</dd>
        </div>

        <div className="detail-card">
          <dt>Humidity</dt>
          <dd>{weather.main.humidity}%</dd>
        </div>

        <div className="detail-card">
          <dt>Wind</dt>
          <dd>{weather.wind.speed} m/s</dd>
        </div>

        <div className="detail-card">
          <dt>Pressure</dt>
          <dd>{weather.main.pressure} hPa</dd>
        </div>
      </dl>
    </section>
  );
}