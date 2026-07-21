import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import profile from "../../assets/images/Renuka_Profile_Photo.jfif";

import HeroTechStack from "./HeroTechStack";

function HeroProfile() {
  return (
    <div className="flex justify-center">
      <div className="grid items-center gap-8 lg:grid-cols-[auto_340px]">

        {/* ================= Profile ================= */}

        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 1.5, 0, -1.5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Tilt
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1400}
            transitionSpeed={1200}
            scale={1.03}
            glareEnable
            glareMaxOpacity={0.18}
            glareColor="#ffffff"
            glarePosition="all"
            className="rounded-full"
          >
            <div className="relative">

              {/* Ambient Glow */}

              <div className="absolute -inset-8 rounded-full bg-cyan-500/20 blur-3xl" />

              {/* Rotating Ring */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 p-[3px]"
              >
                <div className="h-full w-full rounded-full bg-slate-950" />
              </motion.div>

              {/* Profile */}

              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 p-[5px] shadow-[0_0_90px_rgba(34,211,238,0.45)]"
              >
                <img
                  src={profile}
                  alt="Renuka Patil"
                  className="h-72 w-72 rounded-full border-4 border-slate-900 object-cover md:h-80 md:w-80 lg:h-96 lg:w-96"
                />
              </motion.div>

              {/* Status */}

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -6, 0],
                }}
                transition={{
                  opacity: { duration: 0.8 },
                  scale: { duration: 0.8 },
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-cyan-500/30 bg-slate-900/90 px-5 py-2 text-sm font-semibold text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.25)] backdrop-blur-xl"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
                  Available for Internships
                </div>
              </motion.div>

            </div>
          </Tilt>
        </motion.div>

        {/* ================= Tech Stack ================= */}

        <HeroTechStack />

      </div>
    </div>
  );
}

export default HeroProfile;