import { useEffect, useState } from 'react';
import WeatherCard from './components/WeatherCard';
import { getWeather } from './services/weatherService';
import './App.css';

export default function App() {
  const [inputCity, setInputCity] = useState('');
  const [city, setCity] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setWeather(null);

    const subscription = getWeather(city).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        setError(
          err.response?.data?.message || 'Unable to load weather.'
        );
        setLoading(false);
      },
    });

    return () => subscription.unsubscribe();
  }, [city]);

  function handleSearch(event) {
    event.preventDefault();

    const trimmedCity = inputCity.trim();

    if (trimmedCity) {
      setCity(trimmedCity);
    }
  }

  return (
    <main>
      <h1>Weather App</h1>

      <form onSubmit={handleSearch}>
        <label htmlFor="city">City name</label>

        <input
          id="city"
          type="text"
          placeholder="Enter a city"
          value={inputCity}
          onChange={(event) => setInputCity(event.target.value)}
          required
        />

        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading weather...</p>}
      {error && <p role="alert">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </main>
  );
}