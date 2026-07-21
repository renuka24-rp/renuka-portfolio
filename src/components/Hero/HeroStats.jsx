import CountUp from "react-countup";

const stats = [
  {
    number: 5,
    label: "Projects",
  },
  {
    number: 10,
    label: "Technologies",
  },
  {
    number: 8,
    label: "CGPA",
    suffix: "",
  },
  {
    number: 2027,
    label: "Graduate",
    suffix: "",
  },
];
function HeroStats() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-700 bg-slate-800/60 p-6 text-center backdrop-blur-md"
        >
          <h2 className="text-3xl font-bold text-cyan-400">
  {stat.number}
  {stat.suffix}
</h2>

          <p className="mt-2 text-slate-300">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default HeroStats;