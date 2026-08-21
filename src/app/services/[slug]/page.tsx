import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { IconArrowRight, IconCheck, ServiceIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { adjacentServices, getService, services } from "@/content/services";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.excerpt,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — ${site.name}`,
      description: service.excerpt,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const { previous, next } = adjacentServices(service.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.excerpt,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHero
        index={service.index}
        eyebrow="Service"
        title={service.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.short },
        ]}
      >
        <div className="mt-7 flex items-start gap-5">
          <ServiceIcon name={service.icon} className="mt-1 hidden h-8 w-8 shrink-0 text-cyan sm:block" />
          <p className="max-w-2xl text-h3 leading-snug font-normal text-silver">{service.tagline}</p>
        </div>
      </PageHero>

      {/* Summary + "you need this if" */}
      <Section divided={false} tight>
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <RevealGroup stagger={0.1}>
              {service.summary.map((paragraph, i) => (
                <RevealItem key={i} y={16}>
                  <p className="mb-6 text-lead leading-relaxed text-muted last:mb-0">{paragraph}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.15} y={20} className="lg:col-span-5">
            <div className="panel ticked p-7">
              <p className="eyebrow">You probably need this if</p>
              <ul className="mt-6 space-y-5">
                {service.signals.map((signal, i) => (
                  <li key={signal} className="flex items-start gap-4">
                    <span className="mt-[0.15rem] font-mono text-[0.68rem] text-amber">
                      {`0${i + 1}`}
                    </span>
                    <span className="text-[0.92rem] leading-relaxed text-silver">{signal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Approach */}
      <Section>
        <div className="shell">
          <SectionHeading index="A" eyebrow="Approach" title="How we run this work." />

          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-3" stagger={0.08}>
            {service.pillars.map((pillar, i) => (
              <RevealItem key={pillar.title} className="group bg-ink" y={16}>
                <div className="h-full p-7 transition-colors duration-500 group-hover:bg-panel/60 lg:p-8">
                  <span className="font-mono text-[0.68rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {`0${i + 1}`}
                  </span>
                  <h3 className="mt-6 text-[1.2rem] leading-snug font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">{pillar.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Deliverables + stack */}
      <Section>
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="B"
              eyebrow="Deliverables"
              title="What you actually receive."
              lead="Not a summary of activity. These are artefacts that exist, that you own, and that another engineer could pick up."
            />

            <RevealGroup className="mt-12 border-t border-line" stagger={0.045}>
              {service.deliverables.map((item, i) => (
                <RevealItem key={item} y={10}>
                  <div className="group flex items-baseline gap-5 border-b border-line py-4 transition-colors duration-400 hover:border-cyan/30">
                    <span className="font-mono text-[0.68rem] text-faint transition-colors duration-300 group-hover:text-cyan-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[0.95rem] leading-snug text-silver transition-colors duration-300 group-hover:text-fg">
                      {item}
                    </span>
                    <IconCheck className="h-3.5 w-3.5 shrink-0 text-line-2 transition-colors duration-400 group-hover:text-cyan" />
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={18}>
              <p className="eyebrow">Typical stack</p>
              <p className="mt-5 text-[0.88rem] leading-relaxed text-faint">
                Chosen per project against your constraints, your team&rsquo;s existing skills and what
                you already run in production — never from habit.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {service.stack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-sm border border-line bg-panel px-3 py-1.5 font-mono text-[0.72rem] tracking-wide text-silver/80 transition-colors duration-300 hover:border-cyan/40 hover:text-cyan"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15} y={18} className="mt-12">
              <div className="panel p-6">
                <p className="eyebrow">Next step</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-silver">
                  Send a short brief and we will come back with a cost range for exactly this scope,
                  plus the assumptions behind it.
                </p>
                <Link
                  href="/construction-estimation"
                  className="group mt-6 inline-flex items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.16em] uppercase text-cyan"
                >
                  Get an estimate
                  <IconArrowRight className="h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Adjacent disciplines */}
      <Section>
        <div className="shell">
          <p className="eyebrow">Adjacent disciplines</p>
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2">
            {[previous, next]
              .filter((item): item is NonNullable<typeof item> => Boolean(item))
              .map((item, i) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex items-center justify-between gap-6 bg-ink p-7 transition-colors duration-500 hover:bg-panel/70"
                >
                  <span className="min-w-0">
                    <span className="font-mono text-[0.66rem] tracking-wider text-faint">
                      {i === 0 ? "PREVIOUS" : "NEXT"} · {item.index}
                    </span>
                    <span className="mt-3 block text-h3 font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-[0.85rem] leading-snug text-muted">
                      {item.tagline}
                    </span>
                  </span>
                  <ServiceIcon
                    name={item.icon}
                    className="h-6 w-6 shrink-0 text-line-2 transition-colors duration-400 group-hover:text-cyan"
                  />
                </Link>
              ))}
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow={service.short}
        title={`Ready to scope your *${service.short.toLowerCase()}* work?`}
        lead="Two lines about the problem is enough. You will get a range, the assumptions it rests on, and a recommendation on how to phase it."
      />
    </>
  );
}
