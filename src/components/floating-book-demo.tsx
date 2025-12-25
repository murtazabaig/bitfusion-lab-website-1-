import { motion } from "motion/react";
import { Calendar } from "lucide-react";

export function FloatingBookDemo() {
  return (
    <motion.a
      href="#book-demo"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 left-6 z-40 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold neon-glow-blue shadow-2xl flex items-center gap-2 hidden lg:flex"
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <Calendar size={20} />
      <span>Book a Demo</span>
    </motion.a>
  );
}
