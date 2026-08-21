import type { Metadata } from "next";
import Link from "next/link";
import { DrawRule, Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { SplitText } from "@/components/fx/split-text";
import { BlueprintGrid } from "@/components/fx/blueprint-grid";
import { ConstructionEstimationForm } from "@/components/forms/construction-estimation-form";
import { FaqSection } from "@/components/sections/faq-section";
import {
  IconCheck,
  IconClock,
  IconCube,
  IconFile,
} from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  constructionTrades,
  estimationFaqs,
  estimationInputs,
  estimationMethod,
  estimationSteps,
  pricingTiers,
} from "@/content/construction-estimation";
import { contact, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Construction Estimation Services | Accurate Material & Labour Costs",
  description:
    "Professional construction cost estimation for residential, commercial, and industrial projects. Material takeoffs, labour costs, and detailed quantity breakdowns. Fast turnaround from $500.",
  alternates: { canonical: "/construction-estimation" },
};

export default function ConstructionEstimationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Construction Estimation Services",
    description:
      "Detailed construction cost estimation for residential, commercial, and industrial projects — material takeoffs, labour, and contingency planning.",
    url: `${site.url}/construction-estimation`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Pricing tiers",
      itemListElement: pricingTiers.map((tier) => ({
        "@type": "Offer",
        name: tier.sqft,
        priceSpecification: [
          { "@type": "PriceSpecification", name: "Residential", price: tier.residential },
          { "@type": "PriceSpecification", name: "Commercial", price: tier.commercial },
        ],
        description: tier.description,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Custom Hero with Background Image */}
      <header className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/images/construction-estimation-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Dark overlay for text readability - reduced opacity */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/65 to-ink"></div>
        </div>

        {/* Grid pattern overlay */}
        <div
          aria-hidden="true"
          className="blueprint pointer-events-none absolute inset-0 z-[1] opacity-30"
          style={{ maskImage: "linear-gradient(to bottom, black, transparent 88%)" }}
        />

        <div className="shell relative z-10">
          <Reveal y={8}>
            <nav aria-label="Breadcrumb" className="mb-9">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem] tracking-wider text-faint">
                <li className="flex items-center gap-2">
                  <Link href="/" className="transition-colors hover:text-cyan">
                    HOME
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-line-2">/</span>
                  <span className="text-silver">CONSTRUCTION ESTIMATION</span>
                </li>
              </ol>
            </nav>
          </Reveal>

          <Reveal className="flex items-center gap-3.5" y={10}>
            <span className="font-mono text-[0.7rem] tracking-widest text-amber">00</span>
            <span className="h-px w-7 bg-line-2" />
            <span className="eyebrow">Construction Estimation</span>
          </Reveal>

          <SplitText 
            as="h1" 
            text="Accurate estimates *before* breaking ground." 
            className="mt-6 max-w-5xl text-h1 text-fg" 
            immediate 
          />

          <Reveal delay={0.2}>
            <p className="mt-7 max-w-2xl text-lead leading-relaxed text-muted">
              Construction cost overruns start with underestimated scope. We break down your plans into a complete bill of quantities, price it against current market rates, and present the number with every assumption itemised.
            </p>
          </Reveal>

          <Reveal delay={0.35} className="mt-14">
            <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-panel px-5 py-4">
                <dt className="eyebrow">Starting from</dt>
                <dd className="mt-2 font-mono text-sm text-silver">$500</dd>
              </div>
              <div className="bg-panel px-5 py-4">
                <dt className="eyebrow">Turnaround</dt>
                <dd className="mt-2 font-mono text-sm text-silver">2–10 days</dd>
              </div>
              <div className="bg-panel px-5 py-4">
                <dt className="eyebrow">Formats</dt>
                <dd className="mt-2 font-mono text-sm text-silver">PDF, DWG, DXF</dd>
              </div>
              <div className="bg-panel px-5 py-4">
                <dt className="eyebrow">All trades</dt>
                <dd className="mt-2 font-mono text-sm text-silver">Covered</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </header>

      {/* Service Types */}
      <Section divided={false} tight>
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="Two service options"
            title="General Contract or *specific trades.*"
            lead="Need a full build estimate, or just electrical and MEP? Select the service type that matches your scope."
          />

          <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-2" stagger={0.15}>
            {/* General Contract Card */}
            <RevealItem className="group relative rounded-lg border border-line-2 bg-panel-2/60 p-8 transition-all duration-500 hover:border-cyan/40 hover:bg-panel/70">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cyan/10">
                  <IconCube className="h-6 w-6 text-cyan" />
                </div>
                <div className="flex-1">
                  <h3 className="text-h4 font-medium text-fg transition-colors duration-300 group-hover:text-cyan">
                    General Contract
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                    Complete cost breakdown for the entire build. All trades included: from site
                    preparation and foundation through finishes and final inspection.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {constructionTrades.slice(0, 5).map((trade) => (
                      <span
                        key={trade.id}
                        className="rounded-md bg-panel px-2.5 py-1 font-mono text-[0.7rem] text-faint"
                      >
                        {trade.name.replace(" Estimating", "").replace(" Takeoff", "")}
                      </span>
                    ))}
                    <span className="rounded-md bg-panel px-2.5 py-1 font-mono text-[0.7rem] text-cyan">
                      +5 more
                    </span>
                  </div>
                </div>
              </div>
            </RevealItem>

            {/* Our Trades Card */}
            <RevealItem className="group relative rounded-lg border border-line-2 bg-panel-2/60 p-8 transition-all duration-500 hover:border-cyan/40 hover:bg-panel/70">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cyan/10">
                  <IconFile className="h-6 w-6 text-cyan" />
                </div>
                <div className="flex-1">
                  <h3 className="text-h4 font-medium text-fg transition-colors duration-300 group-hover:text-cyan">
                    Our Trades
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                    Select only the specific trades you need. Perfect when you have some costs
                    covered or are self-performing certain work. Choose any combination of our 10
                    disciplines.
                  </p>
                  <p className="mt-4 text-[0.82rem] font-mono text-faint">
                    Flexible pricing · Select 1 or more trades
                  </p>
                </div>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </Section>

      {/* All Trades Covered */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="Complete coverage"
            title="Every construction trade, *itemised.*"
            lead="From earthwork to finishes. Each trade estimated with material quantities, labour hours, and equipment needs broken down by CSI division."
          />

          <RevealGroup className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {constructionTrades.map((trade, index) => (
              <RevealItem
                key={trade.id}
                className="group rounded-lg border border-line-2 bg-panel-2/40 p-4 transition-all duration-300 hover:border-cyan/40 hover:bg-panel/60"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[0.68rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[0.9rem] font-medium text-silver transition-colors duration-300 group-hover:text-cyan">
                    {trade.name}
                  </h3>
                </div>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                  {trade.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Pricing Tiers */}
      <Section>
        <div className="shell">
          <div className="relative">
            <BlueprintGrid className="opacity-[0.025]" />
            <SectionHeading
              index="03"
              eyebrow="Transparent pricing"
              title="Priced by project size, *not by guesswork.*"
              lead="Four tiers based on square footage. Turnaround and pricing scale with complexity. Larger or unusual projects quoted after a brief review."
            />

          <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-4" stagger={0.1}>
            {pricingTiers.map((tier, index) => (
              <RevealItem key={tier.sqft} className="group relative bg-ink" y={20}>
                <div
                  className={cn(
                    "flex h-full flex-col p-5 transition-colors duration-500 group-hover:bg-panel/70",
                    index === 1 && "bg-panel/40",
                  )}
                >
                  {index === 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-cyan"
                    />
                  )}

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[0.68rem] text-faint transition-colors duration-300 group-hover:text-amber">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {index === 1 && (
                      <span className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-cyan">
                        Popular
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-[1.1rem] font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                    {tier.sqft}
                  </h3>

                  <div className="mt-3 space-y-1.5">
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-wider text-faint">Residential</p>
                      <p className="text-[0.85rem] text-silver">{tier.residential}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-wider text-faint">Commercial</p>
                      <p className="text-[0.85rem] text-silver">{tier.commercial}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 font-mono text-[0.68rem] text-faint">
                    <IconClock className="h-3.5 w-3.5 text-cyan" />
                    {tier.turnaround}
                  </div>

                  <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
                    {tier.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-8 text-center">
            <p className="text-[0.88rem] text-muted">
              Projects over 8,000 sq ft?{" "}
              <a href="#estimation-form" className="link-underline text-cyan">
                Submit your plans
              </a>{" "}
              for a custom quote within one business day.
            </p>
          </Reveal>
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="04"
            eyebrow="How it works"
            title="Five steps from plans to *delivered estimate.*"
            lead="Submit your drawings, we measure and price every line item, and deliver a detailed spreadsheet. One revision round included."
          />

          <div className="relative mt-20">
            <div className="absolute inset-x-0 top-[7px] hidden lg:block">
              <DrawRule delay={0.15} />
            </div>

            <RevealGroup
              className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-5"
              stagger={0.1}
            >
              {estimationSteps.map((step) => (
                <RevealItem key={step.index} className="relative">
                  {/* Index dot */}
                  <div className="relative mb-6 flex h-[15px] items-center">
                    <span
                      aria-hidden="true"
                      className="node-glow absolute left-0 h-[15px] w-[15px] rounded-full bg-cyan"
                    />
                  </div>

                  <span className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-faint">
                    {step.index}
                  </span>
                  <h3 className="mt-3 text-[1.05rem] font-medium leading-snug text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">{step.body}</p>
                  <p className="mt-4 font-mono text-[0.72rem] text-cyan">{step.meta}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* Methodology */}
      <Section>
        <div className="shell">
          <div className="relative">
            <BlueprintGrid withTicks={false} className="opacity-[0.02]" />
            <SectionHeading
              index="05"
              eyebrow="Our methodology"
              title="How the number is *actually built.*"
              lead="Most estimates hide the method. We show you exactly how quantities are measured, priced, and adjusted for real-world conditions."
            />

          <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-2" stagger={0.12}>
            {estimationMethod.map((method, index) => (
              <RevealItem
                key={method.title}
                className="group rounded-lg border border-line-2 bg-panel-2/40 p-7 transition-all duration-300 hover:border-cyan/40 hover:bg-panel/60"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.05rem] font-medium text-fg transition-colors duration-300 group-hover:text-cyan">
                      {method.title}
                    </h3>
                    <p className="mt-3 text-[0.875rem] leading-relaxed text-muted">
                      {method.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          </div>
        </div>
      </Section>

      {/* What we need from you */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="06"
            eyebrow="What we need"
            title="The inputs that produce an *accurate estimate.*"
            lead="More complete plans mean tighter numbers. If something is missing, we will flag it and estimate around it with assumptions itemised."
          />

          <Reveal className="mt-16">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {estimationInputs.map((input) => (
                <li
                  key={input}
                  className="flex items-start gap-3 rounded-lg border border-line-2 bg-panel-2/40 p-5"
                >
                  <IconCheck className="mt-[0.25rem] h-4 w-4 shrink-0 text-cyan" />
                  <span className="text-[0.875rem] leading-relaxed text-silver">{input}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-8">
            <p className="text-[0.88rem] text-muted">
              Do not have all of these? Submit what you have — we will work with partial drawings
              and let you know what assumptions we are making.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Estimation Form */}
      <Section id="estimation-form">
        <div className="shell">
          <SectionHeading
            index="07"
            eyebrow="Get your estimate"
            title="Submit your project for *detailed pricing.*"
            lead="Fill out the form below and upload your plans. We will review within one business day and either deliver the estimate or come back with clarifying questions."
          />

          <div className="mt-16">
            <ConstructionEstimationForm />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <FaqSection items={estimationFaqs} index="08" />
    </>
  );
}