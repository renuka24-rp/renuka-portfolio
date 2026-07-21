import { motion } from "framer-motion";
import about from "../../data/about";
import SectionWrapper from "../common/SectionWrapper";

function About() {
  return (
    <SectionWrapper
      id="about"
      className="bg-slate-900 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center text-5xl font-bold text-cyan-400"
        >
          {about.title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-slate-700 bg-slate-800/60 p-8 shadow-xl backdrop-blur-sm"
        >
          <p className="whitespace-pre-line text-lg leading-8 text-slate-300">
            {about.description}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {about.highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-slate-700 bg-slate-900 p-5"
              >
                <h3 className="mb-2 text-lg font-semibold text-cyan-400">
                  {item.title}
                </h3>

                <p className="text-slate-300">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </SectionWrapper>
  );
}

export default About;