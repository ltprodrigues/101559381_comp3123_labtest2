# Weather App

**Student ID:** 101559381  
**Course:** COMP3123 – Full Stack Development I  
**Lab Test:** 2

A React application that displays current weather information for a city using the OpenWeatherMap API.

## Live Demo

https://101559381-comp3123-labtest2.vercel.app/

## GitHub Repository

https://github.com/ltprodrigues/101559381_comp3123_labtest2

## Features

- Search for current weather by city name.
- Display location, temperature, weather description, and icon.
- Display feels-like temperature, humidity, wind speed, and pressure.
- Show loading and API error messages.
- Responsive layout for desktop and mobile screens.

## Technologies

- React and Vite
- JavaScript and CSS
- Axios for HTTP requests
- RxJS for observables
- OpenWeatherMap API
- Vercel for hosting

## React Implementation

- `useState` manages the search input, selected city, weather data, loading status, and errors.
- `useEffect` subscribes to weather requests when the selected city changes.
- The `WeatherCard` component receives weather data through props.
- RxJS `defer` creates an observable that starts the Axios request when subscribed to.
- The effect cleanup unsubscribes when the selected city changes or the component unmounts.

## API

This project uses the OpenWeatherMap Current Weather API:

https://openweathermap.org/current

Endpoint:

```text
https://api.openweathermap.org/data/2.5/weather
```

Query parameters:

| Parameter | Purpose |
|---|---|
| `q` | City name |
| `appid` | OpenWeatherMap API key |
| `units` | Set to `metric` for Celsius and wind speed in m/s |

## Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/ltprodrigues/101559381_comp3123_labtest2.git
   ```

2. Enter the project folder:

   ```bash
   cd 101559381_comp3123_labtest2
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root:

   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal.

## Code Checks and Production Build

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Screenshots

### Toronto Weather

Current weather information for Toronto.

![Current weather in Toronto](screenshots/weather-toronto.png)

### Search for Another City

Weather information after searching for Belo Horizonte.

![Current weather in Belo Horizonte](screenshots/weather-belohorizonte.png)

### Error Handling

An error message is displayed when the API cannot find the requested city.

![Error message for an invalid city](screenshots/weather-invalid.png)

## Notes and Assumptions

- Toronto is displayed when the app first loads.
- Temperatures use Celsius, wind speed uses m/s, and pressure uses hPa.
- Weather data requires an internet connection and a valid API key.
- The `.env` file is excluded from Git.
- Vite environment variables used by the frontend are visible in the browser; they are not server-side secrets.
- The app shows current weather. Forecasts are not implemented.