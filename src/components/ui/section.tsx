import type { ReactNode } from "react";
import { Reveal } from "@/components/fx/reveal";
import { SplitText } from "@/components/fx/split-text";
import { cn } from "@/lib/utils";

/** Vertical rhythm for every band on the site. */
export function Section({
  children,
  className,
  id,
  /** Draws the hairline that separates this band from the one above. */
  divided = true,
  /**
   * Drops the top padding — for the first band after a `PageHero`, which has
   * already paid for that space. A `pt-*` class in `className` cannot do this
   * on its own, because the responsive `sm:py-*` variants outrank it.
   */
  tight = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  divided?: boolean;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        tight ? "pt-2 pb-20 sm:pb-28 lg:pb-32" : "py-20 sm:py-28 lg:py-32",
        divided && "border-t border-line",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * The standard section opener: reference number, eyebrow, masked headline, lead.
 * `title` accepts *asterisks* around any phrase to accent it.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  className,
  align = "left",
  children,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto flex max-w-3xl flex-col items-center text-center", className)}>
      {(index || eyebrow) && (
        <Reveal className={cn("flex items-center gap-3.5", centered && "justify-center")} y={10}>
          {index && <span className="font-mono text-[0.7rem] tracking-widest text-gradient-cyan-purple font-semibold">{index}</span>}
          <span className="h-px w-7 bg-cyan" />
          {eyebrow && <span className="eyebrow text-cyan">{eyebrow}</span>}
        </Reveal>
      )}

      <SplitText
        as="h2"
        text={title}
        className={cn("mt-5 text-h2 text-fg", centered ? "max-w-3xl" : "max-w-4xl")}
      />

      {lead && (
        <Reveal delay={0.12}>
          <p className={cn("mt-6 text-lead leading-relaxed text-muted", centered ? "max-w-2xl" : "max-w-2xl")}>
            {lead}
          </p>
        </Reveal>
      )}

      {children}
    </div>
  );
}

/** A small mono label with a leading tick — used above sub-blocks. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="h-1 w-1 rounded-full bg-cyan" />
      <span className="eyebrow">{children}</span>
    </span>
  );
}
