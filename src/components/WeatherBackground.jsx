import { getWeatherPresentation } from "../constants/weatherPresentation";

function WeatherBackground({ theme, weatherMain }) {
  const presentation = getWeatherPresentation(weatherMain);
  const orbs = [
    { className: "-left-24 -top-24 h-[26rem] w-[26rem]", background: theme.orb1, blur: 90, animation: "float1 18s ease-in-out infinite" },
    { className: "-bottom-24 -right-16 h-[22rem] w-[22rem]", background: theme.orb2, blur: 80, animation: "float2 14s ease-in-out infinite" },
    { className: "left-[60%] top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2", background: theme.orb1, blur: 72, opacity: 0.45, animation: "float3 22s ease-in-out infinite" },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <style>{`@keyframes float1 { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(36px, -46px) scale(1.06); } 66% { transform: translate(-26px, 26px) scale(0.95); } } @keyframes float2 { 0%, 100% { transform: translate(0, 0) scale(1); } 33% { transform: translate(-34px, 30px) scale(0.93); } 66% { transform: translate(26px, -22px) scale(1.05); } } @keyframes float3 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(18px, -28px) scale(1.03); } } @keyframes rainFall { 0% { transform: translateY(-20vh); opacity: 0; } 10% { opacity: 0.8; } 100% { transform: translateY(120vh); opacity: 0; } } @keyframes snowFall { 0% { transform: translateY(-20vh) translateX(0); opacity: 0; } 15% { opacity: 0.85; } 100% { transform: translateY(120vh) translateX(18px); opacity: 0; } } @keyframes fogDrift { 0%, 100% { transform: translateX(-4%) scale(1); opacity: 0.2; } 50% { transform: translateX(4%) scale(1.03); opacity: 0.35; } } @keyframes stormFlash { 0%, 92%, 100% { opacity: 0; } 94% { opacity: 0.75; } 96% { opacity: 0.1; } 98% { opacity: 0.7; } }`}</style>
      {presentation.overlay === "storm" ? <div className="absolute inset-0 bg-white/5" style={{ animation: "stormFlash 8s linear infinite" }} /> : null}
      {presentation.overlay === "fog" ? <div className="absolute inset-x-[-10%] top-1/3 h-56 rounded-full bg-white/10 blur-3xl" style={{ animation: "fogDrift 10s ease-in-out infinite" }} /> : null}
      {presentation.particles?.map((particle) => (
        <span
          key={particle.key}
          className="absolute rounded-full"
          style={particle.style}
        />
      ))}
      {orbs.map((orb) => (
        <div
          key={orb.className}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          style={{ background: orb.background, opacity: orb.opacity ?? 1, filter: `blur(${orb.blur}px)`, animation: orb.animation }}
        />
      ))}
    </div>
  );
}

export { WeatherBackground };