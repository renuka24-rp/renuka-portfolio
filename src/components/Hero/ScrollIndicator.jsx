import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

function ScrollIndicator() {
  return (
    <motion.div
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.6,
      }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
    >
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-slate-400">
        Scroll
      </p>

      <ChevronDown
        className="mx-auto text-cyan-400"
        size={30}
      />
    </motion.div>
  );
}

export default ScrollIndicator;