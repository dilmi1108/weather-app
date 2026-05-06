function LoadingState() {
  return (
    <div className="flex items-center justify-center rounded-[1.75rem] border border-white/10 bg-white/8 px-6 py-16 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
      <div className="h-11 w-11 animate-spin rounded-full border-4 border-white/15 border-t-white/80" />
    </div>
  );
}

export { LoadingState };