import React, { useState } from "react";
import "./Weather.css";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("");

  const showData = async () => {
    if (!city) return;

    setStatus("loading");
    setWeather(null);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7a91ddab8f64ba25f248f2152ec02956&units=metric`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("City not found");
      const result = await res.json();

      setWeather({
        name: result.name,
        country: result.sys.country,
        temp: result.main.temp,
        condition: result.weather[0].description,
        wind: result.wind.speed,
      });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter a city name"
      />
      <button onClick={showData}>Get Weather</button>

      <div className="result">
        {status === "loading" && <p className="loading">Loading...</p>}
        {status === "error" && <p className="error">❌ City not found or invalid API key</p>}
        {status === "success" && weather && (
          <>
            <h3>
              {weather.name}, {weather.country}
            </h3>
            <p>🌡️ Temp: {weather.temp} °C</p>
            <p>☁️ Condition: {weather.condition}</p>
            <p>💨 Wind: {weather.wind} m/s</p>
          </>
        )}
      </div>
    </div>
  );
}
