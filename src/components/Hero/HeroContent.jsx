import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { MapPin, Mail, Sparkles } from "lucide-react";

import portfolio from "../../data/portfolio";

import HeroButtons from "./HeroButtons";
import HeroSocial from "./HeroSocial";
import HeroStats from "./HeroStats";

function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">

        {/* Background Glow */}
        <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

        <div className="relative z-10">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300"
          >
            <Sparkles size={16} />
            Available for Full Stack Opportunities
          </motion.div>

          {/* Greeting */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            👋 Hello, I'm
          </div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-5xl font-extrabold text-transparent md:text-7xl"
          >
            {portfolio.name}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 text-lg text-slate-400"
          >
            Building scalable applications with Java, Spring Boot & React
          </motion.p>

          {/* Typewriter */}
          <div className="mt-5 h-10 text-2xl font-semibold text-cyan-400">
            <Typewriter
              words={portfolio.role}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={45}
            />
          </div>

          {/* Description */}
          <p className="mt-8 max-w-xl leading-8 text-slate-300">
            {portfolio.tagline}
          </p>

          {/* Pills */}
          <div className="mt-8 flex flex-wrap gap-4">

            <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm">
              <MapPin size={16} className="text-cyan-400" />
              Maharashtra, India
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm">
              <Mail size={16} className="text-cyan-400" />
              {portfolio.email}
            </div>

          </div>

          <HeroButtons />

          <HeroSocial />

          <div className="my-8 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          <HeroStats />

        </div>
      </div>
    </motion.div>
  );
}

export default HeroContent;