export function GridOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-orb-drift absolute left-[6%] top-16 h-44 w-44 rounded-full bg-accent/20 blur-3xl" />
      <div className="animate-pulseSoft absolute right-[10%] top-40 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="animate-orb-drift absolute bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="section-grid absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-radial-mesh opacity-90" />
    </div>
  );
}
