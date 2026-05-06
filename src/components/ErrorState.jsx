function ErrorState({ error }) {
  return <div className="rounded-[1.1rem] border border-red-400/25 bg-red-500/10 px-5 py-4 text-sm text-red-200 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">{error}</div>;
}

export { ErrorState };