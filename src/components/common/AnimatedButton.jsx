import { motion } from "framer-motion";

function AnimatedButton({
  children,
  href,
  download = false,
  target = "_blank",
}) {
  return (
    <motion.a
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href={href}
      download={download}
      target={target}
      rel="noopener noreferrer"
      className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-black transition hover:bg-cyan-400"
    >
      {children}
    </motion.a>
  );
}

export default AnimatedButton;