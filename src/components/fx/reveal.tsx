"use client";

import type { ElementType, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO, VIEWPORT } from "./motion-config";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  /** Travel distance in px. Negative moves down. */
  y?: number;
  x?: number;
  duration?: number;
  as?: ElementType;
};

/**
 * The workhorse scroll reveal: a short rise and fade, once, on enter.
 * Kept modest on purpose — the movement should be noticed only in aggregate.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  x = 0,
  duration = 0.75,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as as keyof typeof motion] as typeof motion.div;

  if (reduceMotion) {
    const Plain = as as ElementType;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </Component>
  );
}

/**
 * Staggers its direct children through the same reveal.
 * Use for card grids and lists rather than wrapping each item by hand.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** A child of RevealGroup. */
export function RevealItem({
  children,
  className,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A hairline that draws itself out from the left as it scrolls into view.
 * Used to close sections without another block of text.
 */
export function DrawRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={cn("h-px w-full bg-line", className)} />;

  return (
    <motion.div
      className={cn("h-px w-full origin-left bg-line-2", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, delay, ease: EASE_OUT_EXPO }}
    />
  );
}
