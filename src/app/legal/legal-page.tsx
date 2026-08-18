import type { ReactNode } from "react";
import { Reveal } from "@/components/fx/reveal";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";

/**
 * Shared shell for the legal pages: hero, an on-page index, and the prose column.
 *
 * These documents are written to describe what this site and studio actually do.
 * They are not a substitute for advice from a qualified lawyer in your
 * jurisdiction — have counsel review them before you rely on them.
 */
export function LegalPage({
  title,
  eyebrow,
  lead,
  updated,
  sections,
  children,
}: {
  title: string;
  eyebrow: string;
  lead: string;
  updated: string;
  /** Anchors rendered as the sidebar index; ids must exist in `children`. */
  sections: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        index="00"
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        crumbs={[{ label: "Home", href: "/" }, { label: eyebrow }]}
        meta={[
          { label: "Last updated", value: updated },
          { label: "Applies to", value: "arb-zone.com" },
          { label: "Questions", value: "hello@arb-zone.com" },
        ]}
      />

      <Section divided={false} tight>
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">On this page</p>
              <nav className="mt-5 border-t border-line">
                {sections.map((section, i) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-baseline gap-4 border-b border-line py-3.5 transition-colors duration-300 hover:border-cyan/30"
                  >
                    <span className="font-mono text-[0.66rem] text-faint transition-colors duration-300 group-hover:text-amber">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.88rem] text-muted transition-colors duration-300 group-hover:text-cyan">
                      {section.label}
                    </span>
                  </a>
                ))}
              </nav>

              <p className="mt-8 rounded-lg border border-line bg-panel px-5 py-4 text-[0.78rem] leading-relaxed text-faint">
                Written to describe what we actually do rather than to cover every eventuality. If
                something here is unclear, ask and we will answer plainly.
              </p>
            </div>
          </aside>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="prose-legal">{children}</div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
