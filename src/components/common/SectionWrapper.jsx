import { motion } from "framer-motion";

function SectionWrapper({
  children,
  className = "",
  id = "",
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.section>
  );
}

export default SectionWrapper;