"use client";

import { cn } from "@/lib/utils";

type BlueprintGridProps = {
  className?: string;
  /** Show the corner ticks that reference the grid */
  withTicks?: boolean;
};

/**
 * Blueprint-style grid decoration for construction estimation sections.
 * Evokes architectural drawings and technical plans.
 */
export function BlueprintGrid({ className, withTicks = true }: BlueprintGridProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden opacity-[0.03]",
        className,
      )}
      aria-hidden="true"
    >
      {/* Main grid */}
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="blueprint-grid-small"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan"
            />
          </pattern>
          <pattern
            id="blueprint-grid-large"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <rect width="100" height="100" fill="url(#blueprint-grid-small)" />
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-cyan"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#blueprint-grid-large)" />
      </svg>

      {/* Corner ticks - architectural reference marks */}
      {withTicks && (
        <>
          {/* Top left */}
          <svg
            className="absolute left-4 top-4 h-6 w-6 text-cyan"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 3h6M3 3v6" />
          </svg>

          {/* Top right */}
          <svg
            className="absolute right-4 top-4 h-6 w-6 text-cyan"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M21 3h-6M21 3v6" />
          </svg>

          {/* Bottom left */}
          <svg
            className="absolute bottom-4 left-4 h-6 w-6 text-cyan"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 21h6M3 21v-6" />
          </svg>

          {/* Bottom right */}
          <svg
            className="absolute bottom-4 right-4 h-6 w-6 text-cyan"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M21 21h-6M21 21v-6" />
          </svg>
        </>
      )}
    </div>
  );
}
