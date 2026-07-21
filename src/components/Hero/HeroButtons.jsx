import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";

import portfolio from "../../data/portfolio";

function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-5">
      {/* Resume Button */}
      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        href={portfolio.resume}
        download
        className="group relative flex h-14 items-center overflow-hidden rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-8 font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-cyan-500/40"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>

        <span className="relative flex items-center gap-2">
          <Download size={18} />
          Download Resume
        </span>
      </motion.a>

      {/* Contact Button */}
      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        href="#contact"
        className="group flex h-14 items-center rounded-full border border-cyan-500 bg-white/5 px-8 font-semibold backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500 hover:text-black hover:shadow-lg hover:shadow-cyan-500/30"
      >
        <span className="flex items-center gap-2">
          <Mail
            size={18}
            className="transition-transform duration-300 group-hover:rotate-12"
          />
          Contact Me
        </span>
      </motion.a>
    </div>
  );
}

export default HeroButtons;