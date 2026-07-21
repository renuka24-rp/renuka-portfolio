import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import portfolio from "../../data/portfolio";

function HeroSocial() {
  const socials = [
    {
      icon: <FaGithub />,
      href: portfolio.social.github,
      label: "GitHub",
      rotate: -5,
    },
    {
      icon: <FaLinkedin />,
      href: portfolio.social.linkedin,
      label: "LinkedIn",
      rotate: 5,
    },
  ];

  return (
    <div className="mt-10 flex items-center gap-5">
      {socials.map((social) => (
        <motion.a
          key={social.label}
          whileHover={{
            y: -8,
            scale: 1.08,
            rotate: social.rotate,
          }}
          whileTap={{ scale: 0.95 }}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          className="group relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-4 text-2xl backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <span className="relative z-10 transition-colors duration-300 group-hover:text-cyan-400">
            {social.icon}
          </span>
        </motion.a>
      ))}
    </div>
  );
}

export default HeroSocial;