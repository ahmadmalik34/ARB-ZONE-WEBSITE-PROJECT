"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * Leans the wrapped element a few pixels toward the pointer.
 *
 * Kept to single-digit pixels: enough that a button feels responsive under the
 * cursor, not enough to look like a toy. Ignored on touch and reduced motion.
 */
export function Magnetic({
  children,
  strength = 7,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 22, mass: 0.4 });

  if (reduceMotion) return <span className={className}>{children}</span>;

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ x, y, display: "inline-flex" }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !ref.current) return;
        const box = ref.current.getBoundingClientRect();
        const offsetX = (event.clientX - (box.left + box.width / 2)) / (box.width / 2);
        const offsetY = (event.clientY - (box.top + box.height / 2)) / (box.height / 2);
        rawX.set(Math.max(-1, Math.min(1, offsetX)) * strength);
        rawY.set(Math.max(-1, Math.min(1, offsetY)) * strength);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
