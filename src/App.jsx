import { useEffect, useState } from 'react';
import WeatherCard from './components/WeatherCard';
import { getWeather } from './services/weatherService';
import './App.css';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const subscription = getWeather('Toronto').subscribe({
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
  }, []);

  return (
    <main>
      <h1>Weather App</h1>

      {loading && <p>Loading weather...</p>}
      {error && <p role="alert">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </main>
  );
}