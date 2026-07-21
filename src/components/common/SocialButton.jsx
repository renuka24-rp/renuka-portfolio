function SocialButton({
  icon,
  href,
  label,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 transition hover:border-cyan-400 hover:text-cyan-400"
    >
      {icon}
      {label}
    </a>
  );
}

export default SocialButton;