import axios from 'axios';
import { defer } from 'rxjs';

const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export function getWeather(city) {
  return defer(() =>
    axios.get(API_URL, {
      params: {
        q: city.trim(),
        appid: import.meta.env.VITE_OPENWEATHER_API_KEY,
        units: 'metric',
      },
    }).then((response) => response.data)
  );
}