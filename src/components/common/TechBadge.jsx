function TechBadge({ text }) {
  return (
    <span className="rounded-full bg-slate-700 px-4 py-2 text-sm transition hover:bg-cyan-500 hover:text-black">
      {text}
    </span>
  );
}

export default TechBadge;