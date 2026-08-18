import type { Metadata } from "next";
import { DrawRule, Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { EstimateForm } from "@/components/forms/estimate-form";
import { FaqSection } from "@/components/sections/faq-section";
import { IconCheck, IconClock } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  estimateFaqs,
  estimateInputs,
  estimateMethod,
  estimateSteps,
  estimateTiers,
} from "@/content/estimation";
import { contact, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Construction Estimation",
  description:
    "Free ballpark ranges, fixed-fee detailed estimates accurate to ±15%, and full technical proposals for construction projects. Send a brief and get a cost range within one business day.",
  alternates: { canonical: "/estimation-main" },
};

export default function EstimationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Project estimation services",
    description:
      "Cost and duration estimates for construction projects, from a free ballpark range to a full technical proposal.",
    url: `${site.url}/estimation`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Estimation tiers",
      itemListElement: estimateTiers.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        description: tier.summary,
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
        index="00"
        eyebrow="Construction Estimation"
        title="Know what it costs *before* you commit."
        lead="Most software quotes are a single confident number with nothing behind it. Ours arrive with the breakdown, the assumptions, the risks priced separately and a stated accuracy band — so you can tell an estimate from a guess."
        crumbs={[{ label: "Home", href: "/" }, { label: "Estimation" }]}
        meta={[
          { label: "Ballpark", value: "Free · 1–2 days" },
          { label: "Detailed estimate", value: "±15% accuracy" },
          { label: "Fee treatment", value: "Credited against build" },
          { label: "Obligation", value: "None" },
        ]}
      />

      {/* Tiers */}
      <Section divided={false} tight>
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="Three levels of certainty"
            title="Pick how precise you need to be."
            lead="Early conversations do not need a 40-page document. Board approval does. Start wherever you are and step up only if the decision demands it."
          />

          <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-3" stagger={0.1}>
            {estimateTiers.map((tier) => (
              <RevealItem key={tier.name} className="group relative bg-ink" y={20}>
                {/* The recommended tier gets a cyan top edge rather than a badge. */}
                {tier.featured && (
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-cyan" />
                )}

                <div
                  className={cn(
                    "flex h-full flex-col p-7 transition-colors duration-500 group-hover:bg-panel/70 lg:p-9",
                    tier.featured && "bg-panel/40",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                      {tier.index}
                    </span>
                    {tier.featured && (
                      <span className="font-mono text-[0.62rem] tracking-[0.18em] uppercase text-cyan">
                        Most chosen
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-medium text-ink leading-tight">{tier.name}</h3>
                  <p className="text-faint text-[0.875rem] mt-2">{tier.summary}</p>
                  <ul className="mt-4 space-disc text-sm">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <IconCheck className="flex-shrink-0 text-amber-500 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <FaqSection items={estimateFaqs} />
    </>
  );
}