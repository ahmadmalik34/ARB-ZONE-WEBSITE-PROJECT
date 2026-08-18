import { RevealGroup, RevealItem } from "@/components/fx/reveal";
import { IconCheck } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/section";
import { engagementModels } from "@/content/company";
import { pad2 } from "@/lib/utils";

/** Three ways to engage, side by side, so the commercial shape is never a mystery. */
export function Engagement() {
  return (
    <Section id="engagement">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Engagement models"
          title="Three ways to work with us."
          lead="Pick the shape that fits the problem. If you are not sure which applies, say so on the brief and we will recommend one."
        />

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-3" stagger={0.09}>
          {engagementModels.map((model, i) => (
            <RevealItem key={model.name} className="group bg-ink" y={18}>
              <div className="flex h-full flex-col p-7 transition-colors duration-500 group-hover:bg-panel/60 lg:p-9">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {pad2(i + 1)}
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-wider text-faint uppercase">
                    {model.commercial}
                  </span>
                </div>

                <h3 className="mt-7 text-h3 font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                  {model.name}
                </h3>
                <p className="mt-3 font-mono text-[0.7rem] tracking-wider text-cyan-2 uppercase">
                  {model.best}
                </p>

                <p className="mt-5 text-[0.9rem] leading-relaxed text-muted">{model.summary}</p>

                <ul className="mt-8 space-y-3 border-t border-line pt-7">
                  {model.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <IconCheck className="mt-[0.3rem] h-3 w-3 shrink-0 text-cyan-2" />
                      <span className="text-[0.85rem] leading-snug text-silver">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
