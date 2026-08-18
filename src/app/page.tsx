import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { Engagement } from "@/components/sections/engagement";
import { Facts } from "@/components/sections/facts";
import { FaqSection } from "@/components/sections/faq-section";
import { Hero } from "@/components/sections/hero";
import { Principles } from "@/components/sections/principles";
import { ProcessStrip } from "@/components/sections/process-strip";
import { ServiceRows } from "@/components/sections/service-rows";
import { StackMarquee } from "@/components/sections/stack-marquee";
import { faqs } from "@/content/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — Product Engineering & Cybersecurity`,
  description:
    "ARB-ZONE builds, secures and scales custom software, web platforms and mobile apps. Seven disciplines, one delivery team, written estimates before invoices.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <ServiceRows />
      <Principles />
      <ProcessStrip />
      <StackMarquee />
      <Engagement />
      <FaqSection items={faqs} />
      <CtaBand />
    </>
  );
}
