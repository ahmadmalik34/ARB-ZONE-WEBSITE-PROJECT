"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** A one-pixel cyan rule across the top of the viewport tracking page progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-70 h-px origin-left bg-cyan/70"
      style={{ scaleX }}
    />
  );
}
