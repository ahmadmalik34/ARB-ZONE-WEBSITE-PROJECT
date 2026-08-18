"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/** Counts up to `value` once, when it scrolls into view. */
export function Counter({
  value,
  duration = 1100,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduceMotion = useReducedMotion();
  const [counted, setCounted] = useState(0);

  // Reduced motion skips the animation entirely — derived, not stored, so the
  // effect never has to write state on its first pass.
  const shown = reduceMotion ? value : counted;

  useEffect(() => {
    if (!inView || reduceMotion || value === 0) return;

    let raf = 0;
    const started = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      // Ease-out cubic: fast start, gentle landing.
      const eased = 1 - (1 - progress) ** 3;
      setCounted(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, value, duration]);

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
}
