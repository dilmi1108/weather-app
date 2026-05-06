import { getWeatherPresentation } from "../constants/weatherPresentation";

function CurrentWeatherCard({ weather, accentStyle }) {
  const presentation = getWeatherPresentation(weather?.weather?.[0]?.main);

  return (
    <section className={`relative overflow-hidden rounded-4xl border border-white/10 bg-white/8 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:p-8 ${presentation.cardClass}`}>
      <style>{`
        @keyframes iconFloat { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-8px) rotate(3deg); } }
        @keyframes iconPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
        @keyframes iconShake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-2px); } 40% { transform: translateX(3px); } 60% { transform: translateX(-2px); } 80% { transform: translateX(2px); } }
        @keyframes rainDrop { 0% { transform: translateY(-20px); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(260px); opacity: 0; } }
        @keyframes snowFall { 0% { transform: translateY(-30px) translateX(0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translateY(260px) translateX(18px); opacity: 0; } }
        @keyframes stormFlash { 0%, 92%, 100% { opacity: 0; } 94% { opacity: 0.8; } 96% { opacity: 0.15; } 98% { opacity: 0.75; } }
      `}</style>
      <div className={`absolute -right-10 -top-10 h-56 w-56 rounded-full blur-3xl ${presentation.glowClass}`} style={{ background: presentation.glow }} />
      {presentation.particles?.map((particle, index) => (
        <span
          key={index}
          className={particle.className}
          style={particle.style}
        />
      ))}
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-[Outfit] text-[1.7rem] font-bold leading-none tracking-tight sm:text-[2.1rem]">{weather.name}</h1>
            <span className="text-sm font-medium text-white/45">{weather.sys.country}</span>
          </div>
          <p className="mt-2 text-sm capitalize text-white/55">{presentation.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-white/35">{presentation.subtitle}</p>
        </div>
        <img
          className={`h-20 w-20 drop-shadow-[0_10px_28px_rgba(255,255,255,0.18)] sm:h-24 sm:w-24 ${presentation.iconClass}`}
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />
      </div>
      <div className="mt-6 flex items-start gap-3 sm:mt-8">
        <span className={`font-[Outfit] text-[5rem] font-extrabold leading-none tracking-[-0.08em] sm:text-[6.5rem] ${presentation.tempClass}`} style={accentStyle}>{Math.round(weather.main.temp)}</span>
        <span className="mt-3 text-4xl font-light text-white/45 sm:mt-5 sm:text-5xl">°C</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/55">
        <span>Feels like {Math.round(weather.main.feels_like)}°</span>
        <span className="opacity-50">•</span>
        <span>H: {Math.round(weather.main.temp_max)}°</span>
        <span>L: {Math.round(weather.main.temp_min)}°</span>
      </div>
    </section>
  );
}

export { CurrentWeatherCard };