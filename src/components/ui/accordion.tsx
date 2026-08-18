"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO } from "@/components/fx/motion-config";
import { cn } from "@/lib/utils";

type Item = { question: string; answer: string };

/** One-open-at-a-time FAQ list. Rows are hairline-separated, never boxed. */
export function Accordion({ items, className }: { items: Item[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;

        return (
          <div key={item.question} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-cyan"
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className={cn(
                      "font-mono text-[0.7rem] transition-colors duration-300",
                      isOpen ? "text-cyan" : "text-faint",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.02rem] leading-snug text-fg transition-colors duration-300 group-hover:text-cyan">
                    {item.question}
                  </span>
                </span>

                {/* Plus that rotates into a minus. */}
                <span
                  aria-hidden="true"
                  className="relative mt-1.5 h-3 w-3 shrink-0 text-muted transition-colors duration-300 group-hover:text-cyan"
                >
                  <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isOpen ? "scale-y-0" : "scale-y-100",
                    )}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pr-10 pb-7 pl-[2.15rem] text-[0.95rem] leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
