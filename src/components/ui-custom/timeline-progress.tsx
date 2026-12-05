"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "motion/react";

interface TimelineProgressProps {
  children: React.ReactNode;
}

export function TimelineProgress({ children }: TimelineProgressProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className="relative space-y-6 pl-6 sm:pl-8">
      {/* Subtle static track */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 bottom-3 left-[7px] w-px bg-border/70"
      />
      {/* Scroll-drawn neon Indigo -> Cyan progress beam */}
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="pointer-events-none absolute top-3 bottom-3 left-[6.5px] w-[2px] origin-top rounded-full bg-gradient-to-b from-primary via-cyber-cyan to-cyber-aurora shadow-[0_0_10px_var(--cyber-primary)]"
      />
      {children}
    </div>
  );
}
