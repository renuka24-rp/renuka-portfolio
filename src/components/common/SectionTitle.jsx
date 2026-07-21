import { motion } from "framer-motion";

function SectionTitle({ title }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-16 text-center text-5xl font-bold text-cyan-400"
    >
      {title}
    </motion.h2>
  );
}

export default SectionTitle;