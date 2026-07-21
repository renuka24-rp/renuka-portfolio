import { motion } from "framer-motion";
import education from "../../data/education";

function Education() {
  return (
    <section id="education" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-5xl px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center text-5xl font-bold text-cyan-400"
        >
          Education
        </motion.h2>

        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="rounded-3xl border border-slate-700 bg-slate-900/60 p-8 shadow-lg backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-cyan-400">
              {edu.degree}
            </h3>

            <p className="mt-3 text-lg text-slate-300">
              {edu.institute}
            </p>

            <div className="mt-4 flex flex-wrap gap-6 text-slate-400">
              <span>📅 {edu.duration}</span>
              <span>🎓 CGPA: {edu.cgpa}</span>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Education;