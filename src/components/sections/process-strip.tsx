import { DrawRule, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { phases } from "@/content/company";

/**
 * Compact six-phase overview for the home page. The rail draws itself in as the
 * section arrives, then the nodes land on it one at a time.
 */
export function ProcessStrip() {
  return (
    <Section id="process">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="Process"
          title="A delivery process you can *audit*."
          lead="Six phases, each with a defined output. You always know which one you are in, what it produces, and what it costs."
        />

        <div className="relative mt-20">
          {/* The rail — one row only, so it belongs to the large layout. */}
          <div className="absolute inset-x-0 top-[7px] hidden lg:block">
            <DrawRule delay={0.15} />
          </div>

          <RevealGroup
            className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5"
            stagger={0.1}
          >
            {phases.map((phase) => (
              <RevealItem key={phase.index} y={16}>
                <div className="group relative">
                  {/* Node on the rail. */}
                  <span className="relative z-10 block h-3.5 w-3.5 rounded-full border border-cyan-3 bg-ink p-[3px] transition-colors duration-400 group-hover:border-cyan">
                    <span className="block h-full w-full rounded-full bg-cyan/50 transition-colors duration-400 group-hover:bg-cyan" />
                  </span>

                  <p className="mt-6 font-mono text-[0.66rem] tracking-[0.18em] text-amber">
                    {phase.index} <span className="text-faint">{phase.code}</span>
                  </p>
                  <h3 className="mt-2.5 text-[1.02rem] leading-snug font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                    {phase.title}
                  </h3>
                  <p className="mt-2 font-mono text-[0.68rem] text-faint">{phase.duration}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div className="mt-16">
          <ButtonLink href="/process" variant="outline" withArrow>
            See the full process
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
