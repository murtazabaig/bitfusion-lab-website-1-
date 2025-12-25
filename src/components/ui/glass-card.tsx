import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "blue" | "violet" | "none";
}

export function GlassCard({ children, className, hover = true, glow = "none" }: GlassCardProps) {
  const glowClass = glow === "blue" ? "neon-glow-blue" : glow === "violet" ? "neon-glow-violet" : "";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "glass-card rounded-2xl p-6",
        hover && "cursor-pointer",
        glowClass,
        className
      )}
    >
      {children}
    </motion.div>
  );
}
