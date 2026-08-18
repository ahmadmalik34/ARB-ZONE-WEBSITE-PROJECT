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
  title: "Project Estimation Services",
  description:
    "Free ballpark ranges, fixed-fee detailed estimates accurate to ±15%, and full technical proposals for software projects. Send a brief and get a cost range within one business day.",
  alternates: { canonical: "/project-estimation" },
};

export default function EstimationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Project estimation services",
    description:
      "Cost and duration estimates for software projects, from a free ballpark range to a full technical proposal.",
    url: `${site.url}/project-estimation`,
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
        eyebrow="Estimation services"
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

                  <h3 className="mt-7 text-h3 font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                    {tier.name}
                  </h3>

                  <p className="mt-4 text-[0.95rem] text-silver">{tier.price}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.7rem] text-faint">
                    <span className="inline-flex items-center gap-2">
                      <IconClock className="h-3.5 w-3.5 text-cyan-2" />
                      {tier.turnaround}
                    </span>
                    <span className="text-cyan-2">{tier.accuracy}</span>
                  </div>

                  <p className="mt-6 text-[0.9rem] leading-relaxed text-muted">{tier.summary}</p>

                  <ul className="mt-8 space-y-3 border-t border-line pt-7">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <IconCheck className="mt-[0.3rem] h-3 w-3 shrink-0 text-cyan-2" />
                        <span className="text-[0.85rem] leading-snug text-silver/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* How it runs */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="How it runs"
            title="Five steps, and you can stop at any of them."
            lead="No sales sequence, no discovery call that turns out to be a pitch. Each step produces something you keep."
          />

          <div className="relative mt-20">
            <div className="absolute inset-x-0 top-[7px] hidden lg:block">
              <DrawRule delay={0.15} />
            </div>

            <RevealGroup
              className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-5"
              stagger={0.1}
            >
              {estimateSteps.map((step) => (
                <RevealItem key={step.index} y={16}>
                  <div className="group">
                    <span className="relative z-10 block h-3.5 w-3.5 rounded-full border border-cyan-3 bg-ink p-[3px] transition-colors duration-400 group-hover:border-cyan">
                      <span className="block h-full w-full rounded-full bg-cyan/50 transition-colors duration-400 group-hover:bg-cyan" />
                    </span>

                    <p className="mt-6 font-mono text-[0.66rem] tracking-[0.18em] text-amber">
                      {step.index}
                    </p>
                    <h3 className="mt-3 text-[1.02rem] leading-snug font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">{step.body}</p>
                    <p className="mt-4 font-mono text-[0.68rem] text-faint">{step.meta}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* Method + inputs */}
      <Section>
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="03"
              eyebrow="Method"
              title="How the number is actually produced."
              lead="This is the part most quotes leave out, which is exactly why they end up wrong."
            />

            <RevealGroup className="mt-12 border-t border-line" stagger={0.07}>
              {estimateMethod.map((item, i) => (
                <RevealItem key={item.title} y={14}>
                  <div className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-7 transition-colors duration-400 hover:border-cyan/30 sm:gap-x-6">
                    <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[1.08rem] font-medium tracking-tight text-fg transition-colors duration-400 group-hover:text-cyan">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[0.9rem] leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.15} y={20} className="lg:col-span-5">
            <div className="panel ticked p-7 lg:sticky lg:top-32">
              <p className="eyebrow">What helps us most</p>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">
                None of this is mandatory. Every item you can answer narrows the range we can give
                you.
              </p>

              <ul className="mt-7 space-y-4 border-t border-line pt-6">
                {estimateInputs.map((item, i) => (
                  <li key={item} className="flex items-start gap-4">
                    <span className="mt-[0.1rem] font-mono text-[0.66rem] text-cyan-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.88rem] leading-relaxed text-silver/85">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 border-t border-line pt-6 text-[0.8rem] leading-relaxed text-faint">
                Would rather talk it through first? Call{" "}
                <a href={`tel:${contact.phoneHref}`} className="link-underline text-cyan">
                  {contact.phone}
                </a>{" "}
                — {contact.hours}.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* The brief */}
      <Section id="brief">
        <div className="shell">
          <SectionHeading
            index="04"
            eyebrow="Project brief"
            title="Send us the brief."
            lead="Four short sections. Only six fields are required — skip anything you do not know yet, and attach whatever you already have written down."
          />

          <div className="mt-16">
            <EstimateForm />
          </div>
        </div>
      </Section>

      <FaqSection
        items={estimateFaqs}
        index="05"
        title="Estimation, *answered*."
        lead="The questions that come up before anyone signs anything."
      />
    </>
  );
}
