import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/fx/reveal";
import { SplitText } from "@/components/fx/split-text";
import { TerminalLog } from "@/components/fx/terminal-log";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight } from "@/components/ui/icons";
import { services } from "@/content/services";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const LOG = [
  "$ arb resolve --path requested",
  "",
  "! 404  no route matched",
  "✓ 200  the rest of the site is fine",
];

const destinations = [
  { href: "/services", label: "Services", note: "All seven disciplines" },
  { href: "/project-estimation", label: "Project Estimation", note: "Software estimation services" },
  { href: "/process", label: "Process", note: "How we deliver" },
  { href: "/contact", label: "Contact", note: "Talk to an engineer" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44">
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 opacity-50"
        style={{ maskImage: "radial-gradient(110% 80% at 30% 15%, black 10%, transparent 75%)" }}
      />

      <div className="shell relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal y={10}>
            <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.2em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              <span className="text-amber">Error 404</span>
              <span className="text-line-2">/</span>
              <span className="text-faint">Route not found</span>
            </p>
          </Reveal>

          <SplitText
            as="h1"
            text="This page isn't *in the zone*."
            className="mt-8 max-w-2xl text-h1 text-fg"
            immediate
            delay={0.12}
          />

          <Reveal delay={0.4}>
            <p className="mt-8 max-w-xl text-lead leading-relaxed text-muted">
              The address you followed does not match anything we serve. It may have moved, or it may
              never have existed. Either way, here is the way back.
            </p>
          </Reveal>

          <Reveal delay={0.5} className="mt-11 flex flex-wrap items-center gap-4">
            <ButtonLink href="/" size="lg" withArrow>
              Back to home
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Report a broken link
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.6} className="mt-14">
            <p className="eyebrow">Or jump to a discipline</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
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

        <Reveal delay={0.25} y={22} className="lg:col-span-5">
          <div className="panel ticked">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="font-mono text-[0.68rem] tracking-wider text-faint">
                arb-zone@router ~ %
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            </div>

            <div className="dotfield px-4 py-5 sm:px-5">
              <TerminalLog lines={LOG} startDelay={600} />
            </div>
          </div>

          <div className="mt-6 grid gap-px overflow-hidden rounded-lg bg-line">
            {destinations.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 bg-ink px-5 py-4 transition-colors duration-400 hover:bg-panel"
              >
                <span>
                  <span className="block text-[0.92rem] text-fg transition-colors duration-300 group-hover:text-cyan">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[0.75rem] text-faint">{item.note}</span>
                </span>
                <IconArrowRight className="h-3.5 w-3.5 shrink-0 text-line-2 transition-all duration-400 group-hover:translate-x-1 group-hover:text-cyan" />
              </Link>
            ))}
          </div>

          <p className="mt-6 font-mono text-[0.7rem] leading-relaxed text-faint">
            Stuck?{" "}
            <a href={`mailto:${contact.email}`} className="text-silver transition-colors hover:text-cyan">
              {contact.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
