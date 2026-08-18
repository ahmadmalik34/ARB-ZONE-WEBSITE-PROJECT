import type { Metadata } from "next";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/fx/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { Engagement } from "@/components/sections/engagement";
import { IconArrowRight, IconCheck, ServiceIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom development, web, mobile, cybersecurity, AI and automation, digital transformation and SEO — seven disciplines delivered by one engineering team.",
  alternates: { canonical: "/services" },
};

/** What a client gets no matter which discipline they engage. */
const universal = [
  { label: "Written architecture", note: "Reviewed with you before code starts" },
  { label: "Fixed estimates", note: "Change priced before it is built" },
  { label: "Security review", note: "Our own team tests what we ship" },
  { label: "Full ownership", note: "Repos, accounts and docs are yours" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="00"
        eyebrow="Services"
        title="Seven disciplines. *One delivery team.*"
        lead="Every project needs building, securing and eventually finding. Keeping those under one roof removes the handoffs where budgets and accountability usually go missing."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        meta={[
          { label: "Disciplines", value: "07" },
          { label: "Engagement models", value: "Fixed · Embedded · Advisory" },
          { label: "Discovery", value: "1 – 2 weeks, fixed fee" },
          { label: "First reply", value: "One business day" },
        ]}
      />

      <Section divided={false} tight>
        <div className="shell">
          <RevealGroup className="grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-3" stagger={0.07}>
            {services.map((service, i) => {
              // The odd one out spans the full row rather than leaving a gap.
              const isWide = i === services.length - 1 && services.length % 3 === 1;

              return (
                <RevealItem
                  key={service.slug}
                  y={18}
                  className={cn("group bg-ink relative overflow-hidden", isWide && "lg:col-span-3")}
                >
                  {/* Solid color overlay on hover */}
                  <div 
                    aria-hidden="true" 
                    className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ 
                      background: i % 3 === 0 
                        ? 'rgba(0, 229, 255, 0.08)'
                        : i % 3 === 1
                        ? 'rgba(0, 255, 163, 0.08)'
                        : 'rgba(255, 77, 210, 0.08)'
                    }}
                  />
                  
                  <Link
                    href={`/services/${service.slug}`}
                    className={cn(
                      "flex h-full flex-col p-7 transition-colors duration-500 group-hover:bg-panel/70 lg:p-9 relative z-10",
                      isWide && "lg:grid lg:grid-cols-3 lg:items-start lg:gap-10",
                    )}
                  >
                    <div className={cn(isWide && "lg:col-span-1")}>
                      <div className="flex items-center justify-between gap-4">
                        <ServiceIcon
                          name={service.icon}
                          className="h-6 w-6 text-muted transition-colors duration-400 group-hover:text-cyan"
                        />
                        <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                          {service.index}
                        </span>
                      </div>

                      <h2 className="mt-8 text-h3 font-medium text-fg transition-all duration-400 group-hover:text-cyan-purple">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-[0.9rem] leading-snug text-green-cyan font-medium">{service.tagline}</p>
                    </div>

                    <div className={cn("flex flex-1 flex-col", isWide && "lg:col-span-2 lg:mt-0")}>
                      <p
                        className={cn(
                          "text-[0.9rem] leading-relaxed text-muted",
                          isWide ? "mt-6 lg:mt-0" : "mt-5",
                        )}
                      >
                        {service.excerpt}
                      </p>

                      <ul
                        className={cn(
                          "mt-7 space-y-2.5 border-t border-line pt-6",
                          isWide && "lg:grid lg:grid-cols-2 lg:gap-x-8 lg:space-y-0 lg:gap-y-2.5",
                        )}
                      >
                        {service.deliverables.slice(0, isWide ? 4 : 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <IconCheck className="mt-[0.28rem] h-3 w-3 shrink-0 text-cyan-3 transition-colors duration-400 group-hover:text-cyan-2" />
                            <span className="text-[0.82rem] leading-snug text-silver/80">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <span className="mt-8 flex items-center gap-2.5 font-mono text-[0.7rem] tracking-[0.16em] uppercase text-faint transition-colors duration-400 group-hover:text-cyan">
                        Explore discipline
                        <IconArrowRight className="h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                      </span>
                    </div>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Section>

      <Section>
        <div className="shell">
          <SectionHeading
            index="08"
            eyebrow="Included as standard"
            title="Four things in *every* engagement."
            lead="Regardless of which discipline you engage, these are not optional extras and they are not line items you can be talked out of."
          />

          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {universal.map((item, i) => (
              <RevealItem key={item.label} className="bg-ink px-6 py-8" y={14}>
                <span className="font-mono text-[0.68rem] text-amber">{`0${i + 1}`}</span>
                <p className="mt-5 text-[1.02rem] leading-snug text-fg">{item.label}</p>
                <p className="mt-2.5 text-[0.82rem] leading-relaxed text-faint">{item.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Engagement />
      <CtaBand
        title="Not sure which discipline you need?"
        lead="Describe the problem rather than the solution. We will tell you which of the seven applies, or tell you honestly that none of them do."
      />
    </>
  );
}
