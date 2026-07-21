import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaFileDownload } from "react-icons/fa";
import portfolio from "../../data/portfolio";

function Contact() {
  return (
    <section id="contact" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-5xl font-bold text-cyan-400"
        >
          Let's Connect
        </motion.h2>

        <p className="mb-12 text-lg text-slate-300">
          I'm always open to internship and full-time opportunities. Feel free to reach out!
        </p>

        <div className="space-y-6 text-lg">

          <a href={`mailto:${portfolio.email}`} className="flex items-center justify-center gap-3 hover:text-cyan-400">
            <FaEnvelope />
            {portfolio.email}
          </a>

          <a href={portfolio.github} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 hover:text-cyan-400">
            <FaGithub />
            GitHub
          </a>

          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 hover:text-cyan-400">
            <FaLinkedin />
            LinkedIn
          </a>

          <div className="flex items-center justify-center gap-3">
            <FaMapMarkerAlt />
            {portfolio.location}
          </div>

          <a
            href={portfolio.resume}
            download
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400"
          >
            <FaFileDownload />
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;