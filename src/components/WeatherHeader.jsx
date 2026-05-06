function WeatherHeader({ time }) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div>
        <div className="font-[Outfit] text-[1.7rem] font-extrabold tracking-tight sm:text-[2rem] text-white">WeatherLens</div>
        <div className="mt-1 text-sm text-white/45">{time.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
      </div>
      <div className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-right font-[Outfit] text-sm font-semibold text-white/60 backdrop-blur-xl">
        {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
      </div>
    </header>
  );
}

export { WeatherHeader };