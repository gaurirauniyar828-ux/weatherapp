import axios from "axios";
import { useEffect, useState } from "react";

const CITIES = ["Kathmandu", "Pokhara", "Manang", "Jumla", "Bhaktapur"];

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  useEffect(() => {
    let active = true;

    const fetchWeather = async () => {
      setLoading(true);
      setError("");
      try {
        if (!apiKey) {
          throw new Error("Missing OpenWeatherMap API key");
        }
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${unit}`
        );
        if (active) setWeather(response.data);
      } catch {
        if (active) setError("We couldn't load the weather right now.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchWeather();
    return () => {
      active = false;
    };
  }, [apiKey, city, unit]);

  const handleUnitChange = () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);
    localStorage.setItem("unit", newUnit);
  };

  const temperatureUnit = unit === "metric" ? "C" : "F";
  const speedUnit = unit === "metric" ? "m/s" : "mph";

  const now = new Date();
  const dateLabel = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const toTime = (timestamp) =>
    timestamp
      ? new Date(timestamp * 1000).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      : "--";

  const weatherIcon = weather?.weather?.[0]?.icon;
  const condition = weather?.weather?.[0]?.main || "Clear";
  const description = weather?.weather?.[0]?.description || "Clear sky";

  // Hero colour changes with the weather
  const getMood = () => {
    const c = condition.toLowerCase();
    if (c === "clear") return "clear";
    if (c === "clouds") return "clouds";
    if (["rain", "drizzle", "thunderstorm"].includes(c)) return "rain";
    if (c === "snow") return "snow";
    return "mist";
  };

  // A short friendly tip
  const getTip = () => {
    const c = condition.toLowerCase();
    const temp = weather?.main?.temp ?? 20;
    const tempC = unit === "metric" ? temp : ((temp - 32) * 5) / 9;
    if (["rain", "drizzle", "thunderstorm"].includes(c)) return "☔ Take an umbrella with you.";
    if (c === "snow") return "🧤 It is snowing. Dress warmly.";
    if (tempC < 10) return "🧥 It is cold. Wear a warm jacket.";
    if (tempC > 28) return "💧 It is hot. Drink plenty of water.";
    return "🚶 Nice weather for a walk outside.";
  };

  // How far the day has gone, between sunrise and sunset
  const sunrise = weather?.sys?.sunrise;
  const sunset = weather?.sys?.sunset;
  const nowSeconds = weather?.dt;
  const isDay = sunrise && sunset && nowSeconds >= sunrise && nowSeconds <= sunset;
  const dayProgress =
    sunrise && sunset
      ? Math.min(100, Math.max(0, ((nowSeconds - sunrise) / (sunset - sunrise)) * 100))
      : 0;

  const details = [
    { icon: "💧", label: "Humidity", value: `${weather?.main?.humidity ?? "--"} %` },
    { icon: "💨", label: "Wind", value: `${weather?.wind?.speed ?? "--"} ${speedUnit}` },
    { icon: "🧭", label: "Pressure", value: `${weather?.main?.pressure ?? "--"} hPa` },
    {
      icon: "👁️",
      label: "Visibility",
      value: weather?.visibility ? `${(weather.visibility / 1000).toFixed(1)} km` : "--",
    },
  ];

  return (
    <section className="home">
      <div className="controls">
        <div className="city-chips" role="group" aria-label="Choose a city">
          {CITIES.map((name) => (
            <button
              key={name}
              type="button"
              className={`city-chip ${city === name ? "active" : ""}`}
              aria-pressed={city === name}
              onClick={() => setCity(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <button
          className="unit-button"
          type="button"
          onClick={handleUnitChange}
          aria-label={`Switch to ${unit === "metric" ? "Fahrenheit" : "Celsius"}`}
        >
          <span className={unit === "metric" ? "active" : ""}>°C</span>
          <span className={unit === "imperial" ? "active" : ""}>°F</span>
        </button>
      </div>

      {loading ? (
        <div className="state-box" aria-live="polite">
          <div className="spinner" />
          <p>Loading weather…</p>
        </div>
      ) : error ? (
        <div className="state-box error" role="alert">
          <strong>Something went wrong</strong>
          <p>{error}</p>
        </div>
      ) : (
        <>
          <div className={`hero-card hero-${getMood()}`}>
            <div className="hero-text">
              <h1>{weather?.name || city}</h1>
              <p className="hero-date">{dateLabel}</p>

              <div className="temperature">
                {Math.round(weather?.main?.temp ?? 0)}°{temperatureUnit}
              </div>

              <p className="condition">{description}</p>

              <div className="hero-range">
                <span>Feels like {Math.round(weather?.main?.feels_like ?? 0)}°</span>
                <span>↑ {Math.round(weather?.main?.temp_max ?? 0)}°</span>
                <span>↓ {Math.round(weather?.main?.temp_min ?? 0)}°</span>
              </div>
            </div>

            <div className="hero-icon">
              {weatherIcon ? (
                <img
                  src={`https://openweathermap.org/img/wn/${weatherIcon}@4x.png`}
                  alt={description}
                />
              ) : (
                <span>☀️</span>
              )}
            </div>
          </div>

          <p className="tip">{getTip()}</p>

          <div className="details-grid">
            {details.map((item) => (
              <article className="card detail-card" key={item.label}>
                <span className="detail-emoji">{item.icon}</span>
                <p className="muted">{item.label}</p>
                <strong>{item.value}</strong>
              </article>
            ))}
          </div>

          <div className="card sun-panel">
            <div className="sun-row">
              <div className="sun-item">
                <span className="detail-emoji">🌅</span>
                <div>
                  <p className="muted">Sunrise</p>
                  <strong>{toTime(sunrise)}</strong>
                </div>
              </div>

              <span className="day-badge">{isDay ? "☀️ Daytime" : "🌙 Night"}</span>

              <div className="sun-item">
                <span className="detail-emoji">🌇</span>
                <div>
                  <p className="muted">Sunset</p>
                  <strong>{toTime(sunset)}</strong>
                </div>
              </div>
            </div>

            <div
              className="sun-track"
              role="progressbar"
              aria-label="Daylight so far"
              aria-valuenow={Math.round(dayProgress)}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div className="sun-fill" style={{ width: `${dayProgress}%` }} />
              <span className="sun-dot" style={{ left: `${dayProgress}%` }} />
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Home;