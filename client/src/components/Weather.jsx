import { useState } from "react";
import axios from "axios";

function Weather({ destination }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${destination}&appid=${process.env.REACT_APP_WEATHER_API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      setError("Weather data not found!");
    }
    setLoading(false);
  };

  return (
    <div className="mt-3">
      <button
        onClick={fetchWeather}
        className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-sm hover:bg-blue-200 font-semibold"
      >
        Check Weather
      </button>

      {loading && (
        <p className="text-gray-500 text-sm mt-2">Loading...</p>
      )}

      {error && (
        <p className="text-red-500 text-sm mt-2">{error}</p>
      )}

      {weather && (
        <div className="bg-blue-50 p-3 rounded-lg mt-2">
          <p className="font-semibold text-gray-800">
            {weather.name}, {weather.sys.country}
          </p>
          <p className="text-2xl font-bold text-blue-600">
            {Math.round(weather.main.temp)}°C
          </p>
          <p className="text-gray-500 capitalize">
            {weather.weather[0].description}
          </p>
          <p className="text-gray-400 text-sm">
            Humidity: {weather.main.humidity}%
          </p>
        </div>
      )}
    </div>
  );
}

export default Weather;