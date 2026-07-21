import { motion } from "framer-motion";
import experience from "../../data/experience";

function Experience() {
  return (
    <section id="experience" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center text-5xl font-bold text-cyan-400"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="rounded-3xl border border-slate-700 bg-slate-900/60 p-8 shadow-lg backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-cyan-400">
                {exp.role}
              </h3>

              <p className="mt-2 text-lg font-medium text-slate-300">
                {exp.company}
              </p>

              <p className="mb-6 text-sm text-slate-400">
                {exp.duration} • {exp.location}
              </p>

              <ul className="list-disc space-y-3 pl-5 text-slate-300">
                {exp.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;