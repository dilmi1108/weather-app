function WelcomeState() {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/8 px-6 py-16 text-center shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl text-white">
      <div className="text-6xl">🌍</div>
      <div className="mt-5 font-[Outfit] text-2xl font-bold tracking-tight">Where in the world?</div>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/45">Search any city to see live weather, hourly context, and a five-day forecast in a dashboard layout.</p>
    </div>
  );
}

export { WelcomeState };