"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A short console transcript that types itself out once, character by character.
 *
 * The full text is rendered invisibly underneath to reserve its final height,
 * so nothing on the page shifts while it types.
 *
 * Line conventions, applied for colour only:
 *   "$ …"  command    — cyan prompt
 *   "✓ …"  success    — cyan tick
 *   "! …"  attention  — amber marker
 */
function LogLine({ text }: { text: string }) {
  const marker = text.slice(0, 1);
  const isMarked = marker === "$" || marker === "✓" || marker === "!";
  const body = isMarked ? text.slice(1) : text;

  return (
    <>
      {isMarked && (
        <span className={cn("select-none", marker === "!" ? "text-amber" : "text-cyan")}>{marker}</span>
      )}
      <span className={isMarked && marker === "$" ? "text-fg/90" : "text-silver/70"}>{body}</span>
    </>
  );
}

export function TerminalLog({
  lines,
  className,
  /** Milliseconds per character. */
  speed = 15,
  startDelay = 500,
}: {
  lines: string[];
  className?: string;
  speed?: number;
  startDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();

  const full = lines.join("\n");
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    let ticker = 0;
    const begin = window.setTimeout(() => {
      ticker = window.setInterval(() => {
        setCount((current) => {
          if (current >= full.length) {
            window.clearInterval(ticker);
            return current;
          }
          return current + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(begin);
      window.clearInterval(ticker);
    };
  }, [inView, reduceMotion, full.length, speed, startDelay]);

  const shown = reduceMotion ? lines : full.slice(0, count).split("\n");

  return (
    <div
      ref={ref}
      className={cn("relative font-mono text-[0.72rem] leading-[1.85] sm:text-xs", className)}
    >
      {/* Height reservation — keeps the panel from growing while it types. */}
      <div aria-hidden="true" className="invisible">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre">
            {line}
          </div>
        ))}
      </div>

      <div className="absolute inset-0">
        {shown.map((line, i) => (
          <div key={i} className="whitespace-pre">
            <LogLine text={line} />
            {i === shown.length - 1 && <span className="caret" />}
          </div>
        ))}
      </div>
    </div>
  );
}
