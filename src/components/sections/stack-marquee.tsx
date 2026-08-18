import { Marquee } from "@/components/fx/marquee";
import { Reveal } from "@/components/fx/reveal";
import { services } from "@/content/services";

/** Every distinct tool named across the seven disciplines, de-duplicated. */
const stack = Array.from(new Set(services.flatMap((service) => service.stack)));
const half = Math.ceil(stack.length / 2);
const rows = [stack.slice(0, half), stack.slice(half)];

function Row({ items, reverse, speed }: { items: string[]; reverse?: boolean; speed: number }) {
  return (
    <Marquee reverse={reverse} speed={speed} className="py-4">
      {items.map((item) => (
        <span key={item} className="flex items-center gap-8 pr-8">
          <span className="font-mono text-[0.78rem] tracking-[0.12em] whitespace-nowrap text-silver/70 uppercase">
            {item}
          </span>
          <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-line-2" />
        </span>
      ))}
    </Marquee>
  );
}

export function StackMarquee() {
  return (
    <section className="relative overflow-hidden border-t border-line py-16 sm:py-20">
      <div className="shell">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-4" y={10}>
          <p className="eyebrow">Tools we build with</p>
          <p className="font-mono text-[0.68rem] tracking-wider text-faint">
            {stack.length} technologies · chosen per project, never by default
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-10 border-y border-line divide-y divide-line">
        <Row items={rows[0]} speed={54} />
        <Row items={rows[1]} speed={64} reverse />
      </Reveal>
    </section>
  );
}
