import { useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h2>Weather App</h2>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Get Weather</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h1>{Math.round(weather.main.temp)}°C</h1>
            <p className="desc">{weather.weather[0].description}</p>

            <div className="details">
              <div>
                <p>Feels like</p>
                <span>{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div>
                <p>Humidity</p>
                <span>{weather.main.humidity}%</span>
              </div>
              <div>
                <p>Wind</p>
                <span>{weather.wind.speed} m/s</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;

