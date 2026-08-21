import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { CircuitField } from "@/components/fx/circuit-field";
import { ScrollProgress } from "@/components/fx/scroll-progress";
import { Veil } from "@/components/fx/veil";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { addressLines, contact, site } from "@/lib/site";
import "./globals.css";

/**
 * Two typefaces, no more:
 *   Space Grotesk — display and body. Geometric, quietly technical.
 *   JetBrains Mono — labels, data, reference numbers, terminal output.
 */
// Loaded as variable fonts (no `weight` array), which gives the whole axis —
// the design uses in-between weights like 425 and 580 for body and headings.
const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Product Engineering & Cybersecurity`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "custom software development",
    "web development",
    "mobile app development",
    "cybersecurity",
    "penetration testing",
    "AI automation",
    "digital transformation",
    "SEO services",
    "St Petersburg Florida",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: `${site.name} — Product Engineering & Cybersecurity`,
    description: site.description,
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Product Engineering & Cybersecurity`,
    description: site.description,
    images: ["/brand/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

/** Organisation graph, so search engines read the contact details verbatim. */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  email: contact.email,
  telephone: contact.phone,
  slogan: site.tagline,
  logo: `${site.url}/brand/arb-zone-logo.png`,
  image: `${site.url}/brand/og.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${contact.address.street}, ${contact.address.unit}`,
    addressLocality: contact.address.city,
    addressRegion: contact.address.region,
    postalCode: contact.address.postalCode,
    addressCountry: contact.address.countryCode,
  },
  areaServed: "Worldwide",
  knowsAbout: [
    "Custom software development",
    "Web development",
    "Mobile application development",
    "Cybersecurity and penetration testing",
    "AI and workflow automation",
    "Digital transformation",
    "Search engine optimisation",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: contact.email,
    telephone: contact.phone,
    availableLanguage: ["English"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior keeps Next's instant scroll-to-top on navigation,
    // while the CSS smooth scrolling still applies to in-page anchors.
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          // Static, trusted object — never user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-80 focus:rounded-md focus:border focus:border-cyan focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-cyan"
        >
          Skip to content
        </a>

        {/* Layer 0 — the always-on signal field. */}
        <CircuitField />

        <ScrollProgress />
        <SiteHeader />
        
        {/* Global WhatsApp button */}
        <WhatsAppButton />

        {/* Layer 10 — everything readable. */}
        <main id="main" className="relative z-10">
          {children}
        </main>

        <SiteFooter />

        {/* Layer 60 — grain, scanlines, sweep. */}
        <Veil />

        <span className="sr-only">
          {site.name}, {addressLines.join(", ")}
        </span>
      </body>
    </html>
  );
}
