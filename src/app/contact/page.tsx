import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { TerminalLog } from "@/components/fx/terminal-log";
import { IconArrowRight, IconClock, IconMail, IconPhone, IconPin } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { addressLines, contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to ARB-ZONE about a build, a security assessment or an existing project. Email hello@arb-zone.com, call +1 (408) 256-3417, or send the form — a reply within one business day.",
  alternates: { canonical: "/contact" },
};

/** Route an enquiry to the right place before it becomes a form submission. */
const routes = [
  {
    index: "01",
    title: "You have a project to scope",
    body: "Use the project brief instead — the extra fields mean we can come back with a cost range rather than a request for more information.",
    href: "/construction-estimation",
    action: "Send a project brief",
  },
  {
    index: "02",
    title: "You need a security assessment",
    body: "Tell us the target, the deadline and who can authorise testing. We reply with a rules-of-engagement draft and a fixed fee.",
    href: "/services/cybersecurity",
    action: "Cybersecurity services",
  },
  {
    index: "03",
    title: "You are mid-project and stuck",
    body: "Whether we built it or not. Send what you can about the stack and the symptom, and mark it urgent — call if it is production-down.",
    href: `tel:${contact.phoneHref}`,
    action: contact.phone,
  },
];

const CONNECT_LOG = [
  "$ arb contact --new",
  "",
  "✓ read by       an engineer, not a bot",
  "✓ reply within  one business day",
  "✓ nda           signed on request",
  "! never shared  with third parties",
];

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${site.name}`,
    url: `${site.url}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: site.name,
      email: contact.email,
      telephone: contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${contact.address.street}, ${contact.address.unit}`,
        addressLocality: contact.address.city,
        addressRegion: contact.address.region,
        postalCode: contact.address.postalCode,
        addressCountry: contact.address.countryCode,
      },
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
        eyebrow="Contact"
        title="Talk to the people who'd *do the work*."
        lead="No account managers in the middle. Whichever way you get in touch, the reply comes from an engineer who could actually build the thing you are asking about."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      {/* Direct channels */}
      <Section divided={false} tight>
        <div className="shell">
          <RevealGroup className="grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-3" stagger={0.08}>
            {[
              {
                icon: IconMail,
                label: "Email",
                value: contact.email,
                href: `mailto:${contact.email}`,
                note: "Best for anything with detail or attachments.",
              },
              {
                icon: IconPhone,
                label: "Phone",
                value: contact.phone,
                href: `tel:${contact.phoneHref}`,
                note: contact.hours,
              },
              {
                icon: IconPin,
                label: "Office",
                value: addressLines.join("\n"),
                note: "Visits by appointment.",
              },
            ].map(({ icon: Icon, label, value, href, note }) => (
              <RevealItem key={label} className="group bg-ink" y={16}>
                <div className="h-full p-7 transition-colors duration-500 group-hover:bg-panel/60 lg:p-8">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-cyan-2" />
                    <span className="eyebrow">{label}</span>
                  </div>

                  {href ? (
                    <a
                      href={href}
                      className="mt-6 block font-mono text-[0.95rem] leading-relaxed text-fg transition-colors duration-300 hover:text-cyan"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-6 font-mono text-[0.95rem] leading-relaxed whitespace-pre-line text-fg">
                      {value}
                    </p>
                  )}

                  <p className="mt-4 text-[0.82rem] leading-relaxed text-faint">{note}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Routing */}
      <Section>
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="Before you write"
              title="There may be a *faster* route."
              lead="Three common cases where something other than the general form gets you a useful answer sooner."
            />

            <Reveal delay={0.2} className="mt-10">
              <div className="panel ticked p-5">
                <TerminalLog lines={CONNECT_LOG} startDelay={700} />
              </div>
            </Reveal>
          </div>

          <RevealGroup className="lg:col-span-7" stagger={0.08}>
            {routes.map((route) => (
              <RevealItem key={route.index} y={16}>
                <div className="group border-t border-line py-8 transition-colors duration-500 hover:border-cyan/30">
                  <div className="grid grid-cols-[3rem_1fr] gap-x-4 sm:grid-cols-[4rem_1fr] sm:gap-x-6">
                    <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                      {route.index}
                    </span>
                    <div>
                      <h3 className="text-[1.15rem] font-medium tracking-tight text-fg transition-colors duration-400 group-hover:text-cyan">
                        {route.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-muted">
                        {route.body}
                      </p>

                      {route.href.startsWith("tel:") ? (
                        <a
                          href={route.href}
                          className="mt-5 inline-flex items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.16em] uppercase text-cyan"
                        >
                          {route.action}
                          <IconArrowRight className="h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                        </a>
                      ) : (
                        <Link
                          href={route.href}
                          className="mt-5 inline-flex items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.16em] uppercase text-cyan"
                        >
                          {route.action}
                          <IconArrowRight className="h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* The form */}
      <Section id="message">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="Send a message"
            title="Ask us anything."
            lead="Four required fields. Attach files if it helps, and say if you need an NDA before specifics."
          />

          <div className="mt-16">
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* Availability strip */}
      <Section>
        <div className="shell">
          <Reveal y={14}>
            <div className="flex flex-col gap-6 rounded-lg border border-line bg-panel px-7 py-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <IconClock className="mt-1 h-4 w-4 shrink-0 text-cyan-2" />
                <div>
                  <p className="text-[1.02rem] text-fg">Currently accepting new projects</p>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
                    Discovery engagements typically begin within two weeks of a signed scope. Security
                    assessments can usually start sooner.
                  </p>
                </div>
              </div>

              <p className="shrink-0 font-mono text-[0.7rem] tracking-wider text-faint">
                {contact.hours}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
