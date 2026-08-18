import { Reveal } from "@/components/fx/reveal";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { contact } from "@/lib/site";

export function FaqSection({
  items,
  index = "05",
  title = "Questions we get asked *before* the first call.",
  lead,
}: {
  items: { question: string; answer: string }[];
  index?: string;
  title?: string;
  lead?: string;
}) {
  return (
    <Section id="faq">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading index={index} eyebrow="FAQ" title={title} lead={lead} />

            <Reveal delay={0.2} className="mt-9">
              <p className="text-[0.88rem] leading-relaxed text-faint">
                Something not covered here? Ask directly — a person answers, and it is usually the
                same person who would do the work.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <ButtonLink href="/contact" variant="outline" size="sm" withArrow>
                  Ask a question
                </ButtonLink>
                <a
                  href={`mailto:${contact.email}`}
                  className="link-underline font-mono text-[0.75rem] text-muted transition-colors hover:text-cyan"
                >
                  {contact.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="lg:col-span-8">
          <Accordion items={items} />
        </Reveal>
      </div>
    </Section>
  );
}
