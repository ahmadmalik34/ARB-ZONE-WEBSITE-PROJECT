import type { Metadata } from "next";
import { Reveal, RevealGroup, RevealItem } from "@/components/fx/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { Principles } from "@/components/sections/principles";
import { IconMail, IconPhone, IconPin } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { industries } from "@/content/company";
import { addressLines, contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "ARB-ZONE is a product engineering studio with a security practice attached. Architecture, Resilience, Build — how we are set up and who we work with.",
  alternates: { canonical: "/about" },
};

/** The three letters, expanded. */
const acronym = [
  {
    letter: "A",
    word: "Architecture",
    body: "Decisions written down before code exists. Boundaries, data model, integration contracts and the failure modes we design against — short enough that you will actually read it, specific enough that you can disagree with it.",
  },
  {
    letter: "R",
    word: "Resilience",
    body: "Systems tested against failure, not only against the happy path. Load tested at the traffic of your worst day, penetration tested before launch, and rehearsed for rollback rather than hoping not to need it.",
  },
  {
    letter: "B",
    word: "Build",
    body: "Software that outlives the engagement. Typed, reviewed, documented and running in your accounts, so the day we stop being involved is an administrative event rather than a crisis.",
  },
];

const setup = [
  {
    title: "One team, seven disciplines",
    body: "Developers, security engineers, cloud and search specialists work from the same board. Nothing gets subcontracted to a partner you never meet.",
  },
  {
    title: "Named engineers, not a bench",
    body: "You know who is on your project and you talk to them directly. Nobody is swapped out mid-cycle to cover a different account.",
  },
  {
    title: "Written before verbal",
    body: "Architecture, decisions and trade-offs live in the repository. If a conversation changes the plan, the document changes too.",
  },
  {
    title: "You own the result",
    body: "Your repositories, your cloud accounts, your domains, your data. No proprietary framework you have to keep paying to run.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="00"
        eyebrow="About"
        title="A studio built around *load-bearing* software."
        lead="ARB-ZONE is a product engineering studio with a security practice attached — not a security vendor with developers bolted on, and not an agency that subcontracts the difficult parts."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        meta={[
          { label: "Head office", value: `${contact.address.city}, ${contact.address.region}` },
          { label: "Disciplines", value: "07" },
          { label: "Working hours", value: contact.hours },
          { label: "First reply", value: "One business day" },
        ]}
      />

      {/* Narrative */}
      <Section divided={false} tight>
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <RevealGroup stagger={0.1}>
              {[
                "We work with companies whose software is load-bearing: the platform the business books revenue through, the app field staff depend on, the pipeline that has to reconcile at month end. Systems like that do not tolerate a rewrite delivered in one go, and they do not tolerate a vendor who disappears at launch.",
                "So we build in slices, keep both the old and new path running until the numbers agree, and hand over something your own engineers can operate. Our security team tests what our developers build before anyone outside sees it, which is the entire reason both practices sit under one roof.",
                "We take on a small number of engagements at a time. It means the people who scoped your project are the people who build it, and it means we occasionally tell prospective clients that we are not the right fit rather than stretching to look like we are.",
              ].map((paragraph, i) => (
                <RevealItem key={i} y={16}>
                  <p className="mb-6 text-lead leading-relaxed text-muted last:mb-0">{paragraph}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.18} y={20} className="lg:col-span-5">
            <div className="panel ticked p-7">
              <p className="eyebrow">The name</p>
              <p className="mt-4 font-mono text-[0.8rem] tracking-[0.14em] uppercase text-cyan-2">
                {site.tagline}
              </p>
              <p className="mt-5 text-[0.88rem] leading-relaxed text-faint">
                Three commitments, in the order they have to happen. The zone is where the work gets
                done.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ARB expanded */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="What ARB stands for"
            title="Architecture. Resilience. Build."
            lead="Not a slogan we reverse-engineered from the initials — the sequence we actually work in, and the order we refuse to shuffle."
          />

          <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-lg bg-line lg:grid-cols-3" stagger={0.1}>
            {acronym.map((item) => (
              <RevealItem key={item.letter} className="group bg-ink" y={18}>
                <div className="h-full p-7 transition-colors duration-500 group-hover:bg-panel/60 lg:p-9">
                  <div className="flex items-baseline gap-4">
                    <span className="text-5xl leading-none font-medium tracking-tight text-cyan/85 transition-colors duration-500 group-hover:text-cyan">
                      {item.letter}
                    </span>
                    <span className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-faint">
                      {item.word}
                    </span>
                  </div>
                  <p className="mt-8 text-[0.92rem] leading-relaxed text-muted">{item.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* How we're set up */}
      <Section>
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="02"
              eyebrow="How we are set up"
              title="Structure, not *headcount*."
              lead="What matters about an engineering partner is how it is organised and what it hands over. Four things describe ours."
            />
          </div>

          <RevealGroup className="lg:col-span-7" stagger={0.08}>
            {setup.map((item, i) => (
              <RevealItem key={item.title} y={16}>
                <div className="group grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-8 transition-colors duration-500 hover:border-cyan/30 sm:grid-cols-[4rem_1fr] sm:gap-x-6">
                  <span className="font-mono text-[0.7rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.15rem] font-medium tracking-tight text-fg transition-colors duration-400 group-hover:text-cyan sm:text-[1.25rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Principles />

      {/* Industries */}
      <Section>
        <div className="shell">
          <SectionHeading
            index="06"
            eyebrow="Where we have worked"
            title="Sectors we know the *constraints* of."
            lead="Domain familiarity mostly means knowing which regulations, integrations and audit trails will appear halfway through a project. These are the ones we have met before."
          />

          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
            {industries.map((industry, i) => (
              <RevealItem key={industry} className="group bg-ink" y={12}>
                <div className="flex items-baseline gap-4 px-6 py-7 transition-colors duration-500 group-hover:bg-panel/60">
                  <span className="font-mono text-[0.66rem] text-faint transition-colors duration-300 group-hover:text-amber">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.95rem] text-silver transition-colors duration-400 group-hover:text-cyan">
                    {industry}
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Where to find us */}
      <Section>
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Where we are"
              title="Florida, working across *time zones*."
              lead="Head office in St Petersburg. We work remotely with clients across North America and Europe, with a daily overlap agreed at the start of an engagement rather than left to chance."
            />
          </div>

          <Reveal delay={0.12} y={18} className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-3">
              {[
                { icon: IconPin, label: "Office", lines: addressLines },
                { icon: IconMail, label: "Email", lines: [contact.email], href: `mailto:${contact.email}` },
                {
                  icon: IconPhone,
                  label: "Phone",
                  lines: [contact.phone],
                  href: `tel:${contact.phoneHref}`,
                },
              ].map(({ icon: Icon, label, lines, href }) => (
                <div key={label} className="bg-ink px-6 py-8">
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 text-cyan-2" />
                    <span className="eyebrow">{label}</span>
                  </div>
                  {href ? (
                    <a
                      href={href}
                      className="mt-4 block font-mono text-[0.82rem] leading-relaxed text-silver transition-colors hover:text-cyan"
                    >
                      {lines.join("\n")}
                    </a>
                  ) : (
                    <p className="mt-4 font-mono text-[0.82rem] leading-relaxed whitespace-pre-line text-silver">
                      {lines.join("\n")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand
        eyebrow="Work with us"
        title="If your software is *load-bearing*, we should talk."
        lead="Tell us what depends on the system you are building. That single answer usually tells us how it needs to be engineered."
      />
    </>
  );
}
