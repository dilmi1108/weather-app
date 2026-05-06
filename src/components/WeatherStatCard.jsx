function WeatherStatCard({ item, accentStyle }) {
  return (
    <div className="rounded-[1.4rem] border border-white/10 bg-white/7 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.14)] backdrop-blur-2xl transition hover:-translate-y-1 hover:bg-white/10">
      <div className="mb-4 text-2xl">{item.icon}</div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">{item.label}</div>
      <div className="mt-2 font-[Outfit] text-xl font-bold" style={accentStyle}>{item.value}</div>
    </div>
  );
}

export { WeatherStatCard };