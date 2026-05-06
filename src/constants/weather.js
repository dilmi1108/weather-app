const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || "8017c644f3136ed23b430790269c5251";

const THEMES = {
  Clear: { gradient: "linear-gradient(135deg,#08111f 0%,#0f4c75 45%,#1f2937 100%)", orb1: "rgba(251,191,36,0.22)", orb2: "rgba(56,189,248,0.18)", accent: "#fde68a", rgb: "253,230,138" },
  Clouds: { gradient: "linear-gradient(135deg,#0f172a 0%,#1e293b 55%,#111827 100%)", orb1: "rgba(148,163,184,0.22)", orb2: "rgba(71,85,105,0.22)", accent: "#cbd5e1", rgb: "203,213,225" },
  Rain: { gradient: "linear-gradient(135deg,#020617 0%,#082f49 55%,#0f172a 100%)", orb1: "rgba(96,165,250,0.2)", orb2: "rgba(29,78,216,0.2)", accent: "#93c5fd", rgb: "147,197,253" },
  Drizzle: { gradient: "linear-gradient(135deg,#08111f 0%,#1e3a8a 55%,#0f172a 100%)", orb1: "rgba(96,165,250,0.18)", orb2: "rgba(59,130,246,0.18)", accent: "#bfdbfe", rgb: "191,219,254" },
  Snow: { gradient: "linear-gradient(135deg,#0b1220 0%,#1d4ed8 45%,#0f172a 100%)", orb1: "rgba(191,219,254,0.2)", orb2: "rgba(96,165,250,0.16)", accent: "#e0f2fe", rgb: "224,242,254" },
  Thunderstorm: { gradient: "linear-gradient(135deg,#020617 0%,#4c1d95 50%,#111827 100%)", orb1: "rgba(192,132,252,0.2)", orb2: "rgba(124,58,237,0.2)", accent: "#ddd6fe", rgb: "221,214,254" },
  Mist: { gradient: "linear-gradient(135deg,#111827 0%,#374151 50%,#0f172a 100%)", orb1: "rgba(156,163,175,0.16)", orb2: "rgba(75,85,99,0.22)", accent: "#e5e7eb", rgb: "229,231,235" },
  Haze: { gradient: "linear-gradient(135deg,#111827 0%,#374151 50%,#0f172a 100%)", orb1: "rgba(156,163,175,0.16)", orb2: "rgba(75,85,99,0.22)", accent: "#e5e7eb", rgb: "229,231,235" },
  Fog: { gradient: "linear-gradient(135deg,#111827 0%,#374151 50%,#0f172a 100%)", orb1: "rgba(156,163,175,0.16)", orb2: "rgba(75,85,99,0.22)", accent: "#e5e7eb", rgb: "229,231,235" },
  default: { gradient: "linear-gradient(135deg,#0f172a 0%,#312e81 50%,#111827 100%)", orb1: "rgba(129,140,248,0.16)", orb2: "rgba(168,85,247,0.16)", accent: "#c4b5fd", rgb: "196,181,253" },
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const windDir = (deg = 0) => ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.round(deg / 45) % 8];

const getTheme = (main) => THEMES[main] || THEMES.default;

export { API_KEY, DAYS, THEMES, getTheme, windDir };