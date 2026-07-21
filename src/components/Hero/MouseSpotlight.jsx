import { useState } from "react";
import { motion } from "framer-motion";

function MouseSpotlight() {
  const [position, setPosition] = useState({
    x: -200,
    y: -200,
  });

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        setPosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
    >
      <motion.div
        animate={{
          x: position.x - 150,
          y: position.y - 150,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 20,
        }}
        className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-cyan-400/10 blur-3xl"
      />
    </div>
  );
}

export default MouseSpotlight;