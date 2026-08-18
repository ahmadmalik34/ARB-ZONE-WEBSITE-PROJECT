import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Continuous horizontal scroll. The track holds two identical copies and
 * translates by exactly -50%, so the loop is seamless with no JS involved.
 * Pauses on hover; the edges are masked rather than faded to a colour.
 */
export function Marquee({
  children,
  className,
  /** Seconds for one full pass. */
  speed = 42,
  /** Scroll right-to-left by default; set to travel the other way. */
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn("group relative overflow-hidden", className)}
      style={{
        maskImage: "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
      }}
    >
      <div
        className="marquee-track flex w-max items-center"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}
