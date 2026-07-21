function GlassCard({ children }) {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-800/60 p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400">
      {children}
    </div>
  );
}

export default GlassCard;