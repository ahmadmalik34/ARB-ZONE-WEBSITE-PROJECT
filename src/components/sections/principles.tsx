import { Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { SplitText } from "@/components/fx/split-text";
import { principles } from "@/content/company";
import { Section } from "@/components/ui/section";

/**
 * Two columns: the heading stays pinned on the left while the principles scroll
 * past on the right. The sticky column is what makes this read as a manifesto
 * rather than another card grid.
 */
export function Principles() {
  return (
    <Section id="principles">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal className="flex items-center gap-3.5" y={10}>
              <span className="font-mono text-[0.7rem] tracking-widest text-amber">02</span>
              <span className="h-px w-7 bg-line-2" />
              <span className="eyebrow">How we work</span>
            </Reveal>

            <SplitText
              as="h2"
              text="Six commitments we *put in writing*."
              className="mt-5 text-h2 text-fg"
            />

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-lead leading-relaxed text-muted">
                None of these are aspirations. They are the terms we work under, and you are welcome
                to hold us to any of them.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 hidden lg:block">
              <div className="panel ticked p-5">
                <p className="font-mono text-[0.68rem] tracking-[0.18em] uppercase text-cyan-2">
                  ARB
                </p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">
                  <span className="text-silver">A</span>rchitecture before code.{" "}
                  <span className="text-silver">R</span>esilience before launch.{" "}
                  <span className="text-silver">B</span>uild that outlives the engagement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <RevealGroup className="lg:col-span-7" stagger={0.07}>
          {principles.map((principle) => (
            <RevealItem key={principle.index} y={18}>
              <div className="group grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-8 transition-colors duration-500 hover:border-cyan/30 sm:grid-cols-[4rem_1fr] sm:gap-x-6">
                <span className="font-mono text-[0.72rem] text-faint transition-colors duration-300 group-hover:text-amber">
                  {principle.index}
                </span>
                <div>
                  <h3 className="text-[1.15rem] font-medium tracking-tight text-fg transition-colors duration-400 group-hover:text-cyan sm:text-[1.3rem]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-muted">
                    {principle.body}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
