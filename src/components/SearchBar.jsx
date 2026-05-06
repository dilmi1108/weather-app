function SearchBar({ city, setCity, onSearch, accent }) {
  return (
    <div className="flex flex-col gap-3 rounded-[1.5rem] border border-white/10 bg-white/8 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-3 rounded-[1.1rem] border border-white/10 bg-black/10 px-4 py-3">
        <svg className="h-4 w-4 shrink-0 text-white/45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          className="w-full bg-transparent text-[15px] text-white outline-none placeholder:text-white/35"
          placeholder="Search for a city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && onSearch()}
        />
      </div>
      <button className="rounded-[1rem] px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-105 active:scale-[0.98]" style={{ background: accent }} onClick={onSearch}>
        Search
      </button>
    </div>
  );
}

export { SearchBar };