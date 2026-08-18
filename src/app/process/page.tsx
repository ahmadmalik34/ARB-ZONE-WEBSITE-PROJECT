import type { Metadata } from "next";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { IconArrowRight, IconCheck, IconClock } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { phases } from "@/content/company";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How ARB-ZONE delivers: six phases from discovery to handover, each with a defined output, a duration and a price you agree before it starts.",
  alternates: { canonical: "/process" },
};

/** What arrives on a schedule, so nobody has to ask for a status update. */
const cadence = [
  { when: "Weekly", what: "Written progress note", detail: "What shipped, what is next, what is blocked." },
  { when: "Fortnightly", what: "Demo of working software", detail: "On a real environment, not slides." },
  { when: "Monthly", what: "Invoice with burn-up", detail: "Spend against estimate, variance explained." },
  { when: "Quarterly", what: "Roadmap review", detail: "What usage data says to build next." },
];

/** The other half of the contract — what delivery needs from the client. */
const fromYou = [
  "One decision-maker reachable each week",
  "Someone who can answer domain questions",
  "Access to the systems we need to integrate with",
  "Feedback on demos within three business days",
  "Early warning of internal deadlines and freezes",
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        index="00"
        eyebrow="Process"
        title="A delivery process you can *audit*."
        lead="Six phases. Each one has a duration, a price and a written output, so you always know which phase you are in and what it is producing."
        crumbs={[{ label: "Home", href: "/" }, { label: "Process" }]}
        meta={[
          { label: "Phases", value: "06" },
          { label: "Delivery cycle", value: "2 weeks" },
          { label: "Discovery", value: "Fixed fee" },
          { label: "Handover", value: "Repos, docs, accounts" },
        ]}
      />

      <Section divided={false} tight>
        <div className="shell">
          <div className="relative">
            {/* Continuous rail behind the phase markers. */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[6.5px] hidden w-px bg-line sm:block"
            />

            <RevealGroup stagger={0.06}>
              {phases.map((phase) => (
                <RevealItem key={phase.index} y={20}>
                  <article className="group relative border-b border-line py-12 sm:pl-16 lg:py-16">
                    {/* Marker sitting on the rail. */}
                    <span
                      aria-hidden="true"
                      className="absolute top-[3.35rem] left-0 hidden h-3.5 w-3.5 rounded-full border border-cyan-3 bg-ink p-[3px] transition-colors duration-500 group-hover:border-cyan sm:block lg:top-[4.35rem]"
                    >
                      <span className="block h-full w-full rounded-full bg-cyan/45 transition-colors duration-500 group-hover:bg-cyan" />
                    </span>

                    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                      <div className="lg:col-span-4">
                        <p className="flex items-center gap-3 font-mono text-[0.68rem] tracking-[0.18em]">
                          <span className="text-amber">{phase.index}</span>
                          <span className="h-px w-5 bg-line-2" />
                          <span className="text-faint">{phase.code}</span>
                        </p>

                        <h2 className="mt-5 text-h2 font-medium text-fg transition-colors duration-500 group-hover:text-cyan">
                          {phase.title}
                        </h2>

                        <p className="mt-5 inline-flex items-center gap-2 rounded-sm border border-line bg-panel px-3 py-1.5 font-mono text-[0.7rem] text-silver">
                          <IconClock className="h-3.5 w-3.5 text-cyan-2" />
                          {phase.duration}
                        </p>
                      </div>

                      <div className="lg:col-span-8">
                        <p className="max-w-2xl text-lead leading-relaxed text-muted">{phase.summary}</p>

                        <div className="mt-9 grid gap-8 sm:grid-cols-2">
                          <div>
                            <p className="eyebrow">What happens</p>
                            <ul className="mt-4 space-y-2.5">
                              {phase.activities.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <span className="mt-[0.55rem] h-px w-2.5 shrink-0 bg-line-2" />
                                  <span className="text-[0.87rem] leading-relaxed text-silver/85">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="eyebrow">What you get</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {phase.outputs.map((output) => (
                                <span
                                  key={output}
                                  className="rounded-sm border border-line bg-panel px-3 py-1.5 font-mono text-[0.7rem] text-cyan-2/90"
                                >
                                  {output}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* Cadence */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="07"
            eyebrow="Cadence"
            title="You should never have to *ask* for a status update."
            lead="Reporting arrives on a schedule whether the news is good or not. Silence is not a delivery strategy."
          />

          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {cadence.map((item) => (
              <RevealItem key={item.when} className="bg-ink px-6 py-8" y={14}>
                <p className="font-mono text-[0.68rem] tracking-[0.18em] uppercase text-amber">
                  {item.when}
                </p>
                <p className="mt-5 text-[1.02rem] leading-snug text-fg">{item.what}</p>
                <p className="mt-2.5 text-[0.82rem] leading-relaxed text-faint">{item.detail}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* What we need from the client */}
      <Section>
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="08"
              eyebrow="The other half"
              title="What we need *from you*."
              lead="Projects rarely fail on engineering. They fail on decisions that take four weeks to make. This is the short list that keeps a build moving."
            />
          </div>

          <Reveal delay={0.12} y={18} className="lg:col-span-7">
            <ul className="border-t border-line">
              {fromYou.map((item, i) => (
                <li
                  key={item}
                  className="group flex items-center gap-5 border-b border-line py-5 transition-colors duration-400 hover:border-cyan/30"
                >
                  <span className="font-mono text-[0.68rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[0.98rem] text-silver transition-colors duration-300 group-hover:text-fg">
                    {item}
                  </span>
                  <IconCheck className="h-3.5 w-3.5 text-line-2 transition-colors duration-400 group-hover:text-cyan" />
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-start gap-3">
              <IconArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-2" />
              <p className="text-[0.88rem] leading-relaxed text-faint">
                If any of these are difficult in your organisation, tell us during discovery. We can
                design the engagement around it — we just cannot design around finding out in month
                three.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand
        eyebrow="Start at phase one"
        title="Discovery is *fixed fee* and starts in two weeks."
        lead="You end it with a written scope, an architecture and an estimate accurate to about 15% — whether or not you build it with us."
      />
    </>
  );
}
