import { motion } from "framer-motion";
import { FaJava, FaReact, FaGitAlt } from "react-icons/fa";
import { SiSpringboot, SiMysql } from "react-icons/si";

function TechChip({ icon, color, name }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 rounded-xl border border-transparent bg-slate-900/70 px-3 py-3 transition-all duration-300 hover:border-cyan-500/40 hover:bg-cyan-500/10"
    >
      <span className={`text-xl ${color}`}>
        {icon}
      </span>

      <span className="text-sm font-medium text-slate-200">
        {name}
      </span>
    </motion.div>
  );
}

const technologies = [
  {
    icon: <FaJava />,
    color: "text-orange-400",
    name: "Java",
  },
  {
    icon: <SiSpringboot />,
    color: "text-green-400",
    name: "Spring Boot",
  },
  {
    icon: <FaReact />,
    color: "text-cyan-400",
    name: "React",
  },
  {
    icon: <SiMysql />,
    color: "text-blue-400",
    name: "MySQL",
  },
  {
    icon: <FaGitAlt />,
    color: "text-red-500",
    name: "Git",
  },
  {
    icon: "🔗",
    color: "",
    name: "REST APIs",
  },
];

function HeroTechStack() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7 }}
      className="w-full max-w-[340px] rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl"
    >
      <div className="mb-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
          Core Skills
        </p>

        <h3 className="mt-2 text-xl font-bold text-cyan-300">
          Tech Stack
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {technologies.map((tech) => (
          <TechChip
            key={tech.name}
            icon={tech.icon}
            color={tech.color}
            name={tech.name}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default HeroTechStack;