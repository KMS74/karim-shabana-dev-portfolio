"use client";

import { motion } from "motion/react";

interface AnimatedBarProps {
  percentage: number;
  delay?: number;
}

export function AnimatedBar({ percentage, delay = 0 }: AnimatedBarProps) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-muted/80">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ width: `${percentage}%` }}
        className="h-full origin-left rounded-full bg-gradient-to-r from-primary via-cyber-cyan to-cyber-aurora"
      />
    </div>
  );
}
