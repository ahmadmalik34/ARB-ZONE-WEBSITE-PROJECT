import Link from "next/link";
import { DrawRule, Reveal } from "@/components/fx/reveal";
import { IconArrowUpRight, IconMail, IconPhone, IconPin } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { services } from "@/content/services";
import { addressLines, contact, footerNav, site } from "@/lib/site";

/** Public coordinates of St Petersburg, FL — a small geodetic flourish. */
const COORDS = "27.7676° N / 82.6403° W";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-ink">
      {/* Contact strip */}
      <div className="shell pt-14">
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
          {[
            { icon: IconMail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
            { icon: IconPhone, label: "Phone", value: contact.phone, href: `tel:${contact.phoneHref}` },
            { icon: IconPin, label: "Office", value: addressLines.join("\n") },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="group bg-ink px-6 py-8">
              <div className="flex items-center gap-2.5">
                <Icon className="h-3.5 w-3.5 text-cyan-2" />
                <span className="eyebrow">{label}</span>
              </div>
              {href ? (
                <a
                  href={href}
                  className="mt-3 inline-flex items-start gap-1.5 font-mono text-[0.85rem] leading-relaxed text-silver transition-colors duration-300 hover:text-cyan"
                >
                  {value}
                  <IconArrowUpRight className="mt-0.5 h-3 w-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
              ) : (
                <p className="mt-3 font-mono text-[0.85rem] leading-relaxed whitespace-pre-line text-silver">
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Brand + navigation */}
      <div className="shell grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo height={30} />
          <p className="mt-6 font-mono text-[0.78rem] tracking-[0.14em] uppercase text-cyan-2">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-muted">
            A product engineering and cybersecurity studio. We build the systems businesses run on,
            then keep them fast, secure and owned by the people who paid for them.
          </p>
          <p className="mt-7 font-mono text-[0.7rem] tracking-wider text-faint">
            {contact.address.city.toUpperCase()}, {contact.address.region} · {COORDS}
          </p>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow">Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="link-underline text-[0.86rem] text-muted transition-colors duration-300 hover:text-cyan"
                >
                  {service.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {footerNav.map((group) => (
          <div key={group.title} className="lg:col-span-2">
            <p className="eyebrow">{group.title}</p>
            <ul className="mt-5 space-y-3">
              {group.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-[0.86rem] text-muted transition-colors duration-300 hover:text-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="shell">
        <DrawRule />
      </div>

      {/* Oversized wordmark — the signature at the bottom of the page. */}
      <div className="shell overflow-hidden py-10" aria-hidden="true">
        <Reveal y={26} duration={1.1}>
          <div className="flex items-end justify-between gap-4">
            <span className="text-[15vw] leading-[0.8] font-medium tracking-[-0.045em] text-fg/[0.055] select-none lg:text-[13.5vw]">
              {site.name}
            </span>
            <span className="mb-[2.2vw] h-2 w-2 shrink-0 rounded-full bg-cyan/50 node-pulse lg:h-2.5 lg:w-2.5" />
          </div>
        </Reveal>
      </div>

      {/* Legal bar */}
      <div className="border-t border-line">
        <div className="shell flex flex-col gap-4 py-6 font-mono text-[0.7rem] tracking-wider text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/legal/privacy" className="transition-colors hover:text-cyan">
              PRIVACY
            </Link>
            <Link href="/legal/terms" className="transition-colors hover:text-cyan">
              TERMS
            </Link>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <span className="h-1 w-1 rounded-full bg-cyan node-pulse" />
              {contact.hours}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
