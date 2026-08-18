import { Counter } from "@/components/fx/counter";
import { RevealGroup, RevealItem } from "@/components/fx/reveal";
import { facts } from "@/content/company";

/** The band under the hero. Each figure is policy or scope, not a claim. */
export function Facts() {
  return (
    <section className="relative border-t border-line">
      <div className="shell">
        <RevealGroup className="grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
          {facts.map((fact) => (
            <RevealItem key={fact.label} className="bg-ink px-6 py-9 lg:px-7 lg:py-11">
              <div className="flex items-baseline gap-0.5">
                <span className="text-4xl font-medium tracking-tight text-fg lg:text-5xl">
                  <Counter value={Number(fact.value)} />
                </span>
                {fact.suffix && (
                  <span className="text-lg font-medium tracking-tight text-cyan lg:text-xl">
                    {fact.suffix}
                  </span>
                )}
              </div>

              <p className="mt-5 text-[0.9rem] leading-snug text-silver">{fact.label}</p>
              <p className="mt-2.5 text-[0.78rem] leading-relaxed text-faint">{fact.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
