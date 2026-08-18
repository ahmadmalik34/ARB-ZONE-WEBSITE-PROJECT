import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/fx/reveal";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight, ServiceIcon } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/section";
import { services } from "@/content/services";

/**
 * The home page discipline index: hairline rows rather than a card grid.
 * Scans like a table of contents, and leaves the card treatment to /services
 * so the two pages don't read as the same layout twice.
 */
export function ServiceRows() {
  return (
    <Section id="disciplines">
      <div className="shell">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Disciplines"
            title="Seven disciplines. *One delivery team.*"
            lead="Most agencies stop at build. We carry a project from architecture through security testing, migration and search — so nothing falls into the gap between two vendors."
            className="lg:max-w-3xl"
          />
          <ButtonLink href="/services" variant="outline" withArrow className="shrink-0">
            All services
          </ButtonLink>
        </div>

        <RevealGroup className="mt-16 border-t border-line" stagger={0.055}>
          {services.map((service) => (
            <RevealItem key={service.slug} y={14}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative isolate grid grid-cols-12 items-baseline gap-x-5 gap-y-3 border-b border-line py-7 transition-colors duration-500 hover:border-cyan/50"
              >
                {/* Solid color hover wash, wiping in from the left. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -inset-x-5 -z-10 origin-left scale-x-0 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{ 
                    background: 'rgba(0, 229, 255, 0.12)'
                  }}
                />

                <span className="col-span-2 font-mono text-[0.72rem] text-faint transition-all duration-300 group-hover:text-magenta-amber group-hover:font-semibold sm:col-span-1">
                  {service.index}
                </span>

                <div className="col-span-10 flex items-center gap-4 sm:col-span-4">
                  <ServiceIcon
                    name={service.icon}
                    className="h-5 w-5 shrink-0 transition-colors duration-400 group-hover:text-fg"
                  />
                  <h3 className="text-h3 font-medium text-fg transition-colors duration-400 group-hover:text-cyan">
                    {service.title}
                  </h3>
                </div>

                <p className="col-span-12 pl-[calc(2rem+1.25rem)] text-[0.88rem] leading-relaxed text-muted sm:col-span-6 sm:pl-0">
                  {service.excerpt}
                </p>

                <span className="col-span-12 hidden justify-end sm:col-span-1 sm:flex">
                  <IconArrowRight className="h-4 w-4 -translate-x-2 text-cyan opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
