function WeatherInsightCard({ weather, sunrise = false, sunset = false }) {
  const items = sunrise && sunset
    ? [
        { icon: "🌅", label: "Sunrise", value: new Date(weather.sys.sunrise * 1000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) },
        { icon: "🌇", label: "Sunset", value: new Date(weather.sys.sunset * 1000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) },
        { icon: "⛅", label: "Clouds", value: `${weather.clouds.all}%` },
      ]
    : [
        { icon: "🧭", label: "Wind dir", value: weather.wind.deg ? `${weather.wind.deg}°` : "Calm" },
        { icon: "🌬️", label: "Wind speed", value: `${weather.wind.speed} m/s` },
        { icon: "📍", label: "Pressure", value: `${weather.main.pressure} hPa` },
      ];

  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
      <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">{sunrise && sunset ? "Sun & sky" : "Atmosphere"}</div>
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/10 bg-white/6 p-4 text-center">
            <div className="text-2xl">{item.icon}</div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/40">{item.label}</div>
            <div className="mt-2 font-[Outfit] text-lg font-bold text-white/90">{item.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export { WeatherInsightCard };