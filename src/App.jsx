import { useClock } from "./hooks/useClock";
import { useWeather } from "./hooks/useWeather";
import { getTheme, windDir } from "./constants/weather";
import { WeatherBackground } from "./components/WeatherBackground";
import { WeatherHeader } from "./components/WeatherHeader";
import { SearchBar } from "./components/SearchBar";
import { LoadingState } from "./components/LoadingState";
import { ErrorState } from "./components/ErrorState";
import { WelcomeState } from "./components/WelcomeState";
import { CurrentWeatherCard } from "./components/CurrentWeatherCard";
import { WeatherStatCard } from "./components/WeatherStatCard";
import { WeatherInsightCard } from "./components/WeatherInsightCard";
import { ForecastStrip } from "./components/ForecastStrip";

export default function App() {
  const { time } = useClock();
  const { city, setCity, weather, forecast, hourly, loading, error, visible, search } = useWeather();
  const weatherMain = weather?.weather?.[0]?.main;

  const theme = getTheme(weatherMain);
  const accentStyle = { color: theme.accent, transition: "color 0.8s ease" };

  const stats = weather
    ? [
        { icon: "💧", label: "Humidity", value: `${weather.main.humidity}%` },
        { icon: "💨", label: "Wind", value: `${weather.wind.speed} m/s ${windDir(weather.wind.deg)}` },
        { icon: "👁️", label: "Visibility", value: `${(weather.visibility / 1000).toFixed(1)} km` },
        { icon: "🌡️", label: "Pressure", value: `${weather.main.pressure} hPa` },
      ]
    : [];

  const quickFacts = weather
    ? [
        { label: "Feels like", value: `${Math.round(weather.main.feels_like)}°` },
        { label: "High", value: `${Math.round(weather.main.temp_max)}°` },
        { label: "Low", value: `${Math.round(weather.main.temp_min)}°` },
        { label: "Cloud cover", value: `${weather.clouds.all}%` },
      ]
    : [];

  return (
    <div className="min-h-screen overflow-hidden text-white transition-[background] duration-700" style={{ background: theme.gradient, fontFamily: "'Nunito',sans-serif" }}>
      <WeatherBackground theme={theme} weatherMain={weatherMain} />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <section className="space-y-6">
            <WeatherHeader time={time} />
            <SearchBar city={city} setCity={setCity} onSearch={search} accent={theme.accent} />

            {loading ? <LoadingState /> : null}
            {error ? <ErrorState error={error} /> : null}
            {!weather && !loading && !error ? <WelcomeState /> : null}

            {weather && !loading ? (
              <div className={visible ? "space-y-6" : "invisible space-y-6"}>
                <CurrentWeatherCard weather={weather} accentStyle={accentStyle} />

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {stats.map((item) => (
                    <WeatherStatCard key={item.label} item={item} accentStyle={accentStyle} />
                  ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_0.72fr]">
                  <WeatherInsightCard weather={weather} />
                  <WeatherInsightCard weather={weather} sunrise sunset />
                </div>

                {hourly.length ? <ForecastStrip title="Hourly Forecast" items={hourly} accentStyle={accentStyle} /> : null}
                {forecast.length ? <ForecastStrip title="5-Day Forecast" items={forecast} accentStyle={accentStyle} daily /> : null}
              </div>
            ) : null}
          </section>

          <aside className="space-y-4">
            <div className="rounded-[28px] border border-white/10 bg-white/8 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">MSN style overview</div>
              <div className="text-2xl font-extrabold tracking-tight">WeatherLens</div>
              <p className="mt-3 text-sm leading-6 text-white/60">
                A compact dashboard for live weather, hourly context, and quick-glance details.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/8 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
              <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">Quick facts</div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                {quickFacts.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/6 p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-white/40">{item.label}</div>
                    <div className="mt-2 text-xl font-bold" style={accentStyle}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/8 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
              <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">Next steps</div>
              <div className="space-y-3 text-sm text-white/68">
                <p>Add saved cities, geolocation, and alerts.</p>
                <p>Split the forecast and insights into separate routes if the app grows further.</p>
                <p>Move the API key to an environment variable for production use.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}