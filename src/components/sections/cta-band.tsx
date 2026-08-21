import { Magnetic } from "@/components/fx/magnetic";
import { Reveal } from "@/components/fx/reveal";
import { SplitText } from "@/components/fx/split-text";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { contact } from "@/lib/site";

/** Closing call to action. Appears at the foot of every page. */
export function CtaBand({
  eyebrow = "Next step",
  title = "Tell us what you're building. We'll tell you *what it takes*.",
  lead = "Two lines is enough to start. You'll get a cost range, the assumptions behind it, and a straight answer on whether we're the right team for it.",
  primary = { href: "/project-brief", label: "Submit project brief" },
  secondary = { href: "/contact", label: "Talk to an engineer" },
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative border-t border-line py-20 sm:py-24">
      <div className="shell">
        <div className="panel ticked relative overflow-hidden">
          {/* Texture and a very faint mark, bottom-right. */}
          <div aria-hidden="true" className="dotfield pointer-events-none absolute inset-0 opacity-70" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-10 opacity-[0.055] select-none"
          >
            <Logo variant="mark" height={280} />
          </div>

          <div className="relative px-7 py-14 sm:px-12 sm:py-20 lg:px-16">
            <Reveal className="flex items-center gap-3.5" y={10}>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan node-pulse" />
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>

            <SplitText as="h2" text={title} className="mt-6 max-w-3xl text-h2 text-fg" />

            <Reveal delay={0.14}>
              <p className="mt-7 max-w-xl text-lead leading-relaxed text-muted">{lead}</p>
            </Reveal>

            <Reveal delay={0.24} className="mt-11 flex flex-wrap items-center gap-4">
              <Magnetic strength={5}>
                <ButtonLink href={primary.href} size="lg" withArrow>
                  {primary.label}
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={secondary.href} variant="outline" size="lg">
                {secondary.label}
              </ButtonLink>
            </Reveal>

            <Reveal delay={0.32} className="mt-14 border-t border-line pt-7">
              <dl className="flex flex-wrap gap-x-12 gap-y-4 font-mono text-[0.72rem] tracking-wider">
                <div className="flex items-center gap-3">
                  <dt className="text-faint">EMAIL</dt>
                  <dd>
                    <a
                      href={`mailto:${contact.email}`}
                      className="link-underline text-silver transition-colors hover:text-cyan"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="text-faint">PHONE</dt>
                  <dd>
                    <a
                      href={`tel:${contact.phoneHref}`}
                      className="link-underline text-silver transition-colors hover:text-cyan"
                    >
                      {contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="text-faint">REPLY</dt>
                  <dd className="text-silver">{contact.responseTime}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
