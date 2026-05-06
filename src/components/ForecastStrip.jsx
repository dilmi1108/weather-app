import { DAYS } from "../constants/weather";

function ForecastStrip({ title, items, accentStyle, daily = false }) {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
      <div className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45">{title}</div>
      <div className={daily ? "grid gap-3 md:grid-cols-5" : "grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8"}>
        {items.map((item, index) => {
          const date = new Date(item.dt * 1000);
          const label = daily ? (index === 0 ? "Today" : DAYS[date.getDay()]) : date.toLocaleTimeString("en-US", { hour: "2-digit", hour12: true });

          return (
            <div key={`${item.dt}-${index}`} className="rounded-2xl border border-white/10 bg-black/10 p-3 text-center transition hover:-translate-y-1 hover:bg-white/10">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">{label}</div>
              <img className="mx-auto my-2 h-11 w-11" src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} alt={item.weather[0].description} />
              <div className="font-[Outfit] text-lg font-bold" style={accentStyle}>{Math.round(item.main.temp)}°</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export { ForecastStrip };