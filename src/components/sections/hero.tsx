import Link from "next/link";
import { Reveal } from "@/components/fx/reveal";
import { RotatingWords } from "@/components/fx/rotating-words";
import { SplitText } from "@/components/fx/split-text";
import { TerminalLog } from "@/components/fx/terminal-log";
import { Magnetic } from "@/components/fx/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight } from "@/components/ui/icons";
import { services } from "@/content/services";
import { contact } from "@/lib/site";

const BOOT_LOG = [
  "$ arb scope --project your-platform",
  "",
  "✓ discovery      1–2 weeks, fixed fee",
  "✓ architecture   written before any code",
  "✓ delivery       2-week slices, demo each",
  "✓ hardening      our security team tests it",
  "✓ handover       repos, docs, accounts — yours",
  "",
  "! estimate returned in one business day",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-48 lg:pb-28">
      {/* Blueprint paper, fading out before it reaches the next section. */}
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 opacity-60"
        style={{ maskImage: "radial-gradient(120% 85% at 25% 20%, black 15%, transparent 78%)" }}
      />

      <div className="shell relative">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          {/* -- Copy -- */}
          <div className="lg:col-span-7">
            <Reveal y={12}>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.68rem] tracking-[0.2em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full pulse-rainbow" />
                <span className="text-gradient-cyan-purple font-medium">Product engineering</span>
                <span className="text-line-2">/</span>
                <span className="text-gradient-magenta-amber font-medium">Cybersecurity</span>
                <span className="text-line-2">/</span>
                <span className="text-muted">
                  {contact.address.city}, {contact.address.region}
                </span>
              </p>
            </Reveal>

            <SplitText
              as="h1"
              text="Engineering the systems your business *runs on*."
              className="mt-8 max-w-[19ch] text-hero font-medium text-gradient-cyan-purple"
              immediate
              delay={0.15}
              stagger={0.055}
            />

            <Reveal delay={0.65} y={14}>
              <p className="mt-8 flex flex-wrap items-baseline gap-x-2.5 font-mono text-[0.8rem] text-faint sm:text-sm">
                <span className="text-cyan-2">▸</span>
                <span>currently shipping</span>
                <RotatingWords
                  words={[
                    "custom platforms",
                    "secure APIs",
                    "mobile apps",
                    "AI automation",
                    "cloud migrations",
                  ]}
                />
              </p>
            </Reveal>

            <Reveal delay={0.75}>
              <p className="mt-8 max-w-xl text-lead leading-relaxed text-muted">
                Seven disciplines under one delivery team — build, secure, migrate and grow without
                handing your project between vendors. Written architecture, fixed estimates, and code
                that stays yours.
              </p>
            </Reveal>

            <Reveal delay={0.85} className="mt-11 flex flex-wrap items-center gap-4">
              <Magnetic strength={5}>
                <ButtonLink href="/project-brief" size="lg" withArrow>
                  Get a free estimate
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="/services" variant="outline" size="lg">
                Explore services
              </ButtonLink>
            </Reveal>

            {/* Discipline index — doubles as a quick jump list. */}
            <Reveal delay={0.95} className="mt-14">
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-baseline gap-2 font-mono text-[0.7rem] tracking-wider text-faint transition-colors duration-300 hover:text-cyan"
                  >
                    <span className="text-line-2 transition-colors duration-300 group-hover:text-amber">
                      {service.index}
                    </span>
                    <span className="link-underline uppercase">{service.short}</span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>

          {/* -- Console -- */}
          <Reveal delay={0.4} y={26} duration={1} className="lg:col-span-5 lg:pt-4">
            <div className="panel ticked p-0 relative overflow-hidden">
              {/* Solid color overlay */}
              <div 
                aria-hidden="true" 
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{ 
                  background: 'rgba(0, 229, 255, 0.15)'
                }}
              />
              
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-line px-4 py-3 relative z-10">
                <span className="font-mono text-[0.68rem] tracking-wider text-faint">
                  arb-zone@delivery ~ %
                </span>
                <span className="flex gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-magenta dot-magenta" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber dot-amber" />
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan dot-cyan" />
                </span>
              </div>

              <div className="dotfield px-4 py-5 sm:px-5 relative z-10">
                <TerminalLog lines={BOOT_LOG} startDelay={1100} />
              </div>

              {/* Status bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 font-mono text-[0.65rem] tracking-wider text-faint">
                <span className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full pulse-rainbow" />
                  <span className="text-gradient-green-cyan font-medium">ACCEPTING PROJECTS</span>
                </span>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-cyan">
                  {contact.email}
                </a>
              </div>
            </div>

            {/* Aside under the console. */}
            <div className="mt-6 flex items-start gap-3 pl-1">
              <span className="mt-[0.45rem] h-px w-6 shrink-0 bg-line-2" />
              <p className="text-[0.8rem] leading-relaxed text-faint">
                <span className="text-silver">ARB</span> — Architecture, Resilience, Build. The three
                things we insist on, in that order.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Scroll cue */}
        <Reveal delay={1.1} className="mt-20 hidden lg:block">
          <a
            href="#disciplines"
            className="group inline-flex items-center gap-3 font-mono text-[0.68rem] tracking-[0.2em] uppercase text-faint transition-colors duration-300 hover:text-cyan"
          >
            <span className="h-px w-10 bg-line-2 transition-all duration-500 group-hover:w-16 group-hover:bg-cyan" />
            Scroll to explore
            <IconArrowRight className="h-3 w-3 rotate-90" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
