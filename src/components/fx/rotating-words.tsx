"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO } from "./motion-config";
import { cn } from "@/lib/utils";

/**
 * Cycles a word in place behind a clipping mask.
 *
 * The longest entry is rendered invisibly to fix the box width, so the rest of
 * the headline never reflows as the word changes.
 */
export function RotatingWords({
  words,
  className,
  /** Milliseconds each word stays put. */
  hold = 2400,
}: {
  words: string[];
  className?: string;
  hold?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, hold);
    return () => window.clearInterval(timer);
  }, [words.length, hold, reduceMotion]);

  if (reduceMotion) {
    return <span className={cn("text-cyan", className)}>{words[0]}</span>;
  }

  return (
    <span
      className={cn(
        "relative inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom text-cyan",
        className,
      )}
    >
      <span aria-hidden="true" className="invisible block">
        {longest}
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="absolute inset-0 block whitespace-nowrap"
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
