import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/fx/reveal";
import { SplitText } from "@/components/fx/split-text";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

/**
 * Header band for every page other than the home page.
 * Blueprint grid behind, breadcrumb above, masked headline, optional meta row.
 */
export function PageHero({
  index,
  eyebrow,
  title,
  lead,
  crumbs,
  meta,
  children,
}: {
  index?: string;
  eyebrow: string;
  /** *Asterisks* accent a phrase. */
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  meta?: { label: string; value: string }[];
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44">
      {/* Grid fades out downward so it never fights the content below. */}
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 opacity-45"
        style={{ maskImage: "linear-gradient(to bottom, black, transparent 88%)" }}
      />

      <div className="shell relative">
        {crumbs && crumbs.length > 0 && (
          <Reveal y={8}>
            <nav aria-label="Breadcrumb" className="mb-9">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] tracking-wider text-faint">
                {crumbs.map((crumb, i) => (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {i > 0 && <span className="text-line-2">/</span>}
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition-colors hover:text-cyan">
                        {crumb.label.toUpperCase()}
                      </Link>
                    ) : (
                      <span className="text-silver">{crumb.label.toUpperCase()}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        )}

        <Reveal className="flex items-center gap-3.5" y={10}>
          {index && <span className="font-mono text-[0.7rem] tracking-widest text-amber">{index}</span>}
          <span className="h-px w-7 bg-line-2" />
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>

        <SplitText as="h1" text={title} className="mt-6 max-w-5xl text-h1 text-fg" immediate />

        {lead && (
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-2xl text-lead leading-relaxed text-muted">{lead}</p>
          </Reveal>
        )}

        {children && <Reveal delay={0.3}>{children}</Reveal>}

        {meta && meta.length > 0 && (
          <Reveal delay={0.35} className="mt-14">
            <dl
              className={cn(
                "grid gap-px overflow-hidden rounded-lg border border-line bg-line",
                meta.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3",
              )}
            >
              {meta.map((item) => (
                <div key={item.label} className="bg-panel px-5 py-4">
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="mt-2 font-mono text-sm text-silver">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </header>
  );
}
