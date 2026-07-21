import { motion } from "framer-motion";
import { FaCertificate } from "react-icons/fa";
import certifications from "../../data/certifications";

function Certifications() {
  return (
    <section id="certifications" className="bg-slate-900 py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-5xl font-bold text-cyan-400"
        >
          Certifications
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="rounded-3xl border border-slate-700 bg-slate-800/60 p-8 backdrop-blur-sm hover:border-cyan-400 transition"
            >
              <FaCertificate className="mb-4 text-4xl text-cyan-400" />

              <h3 className="text-2xl font-bold">
                {cert.title}
              </h3>

              <p className="mt-2 text-slate-300">
                {cert.issuer}
              </p>

              <p className="mt-2 text-cyan-400">
                {cert.year}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;