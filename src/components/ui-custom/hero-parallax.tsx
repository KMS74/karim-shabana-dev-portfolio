"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

interface HeroParallaxCardProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroParallaxCard({
  children,
  className,
}: HeroParallaxCardProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
  });

  const y = useTransform(smoothProgress, [0, 1], [0, -28]);
  const scale = useTransform(smoothProgress, [0, 1], [1, 0.975]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ y, scale }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
