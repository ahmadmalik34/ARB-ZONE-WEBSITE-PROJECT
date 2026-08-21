/**
 * Single source of truth for company details, navigation and shared copy.
 * Update it here and every page, the header, the footer, the JSON-LD and the
 * form notification emails follow.
 */

export const site = {
  name: "ARB-ZONE",
  legalName: "ARB-ZONE",
  /** Architecture. Resilience. Build. — the three letters, spelled out. */
  tagline: "Architecture. Resilience. Build.",
  description:
    "ARB-ZONE is a product engineering and cybersecurity studio. We design, build, secure and scale custom software, web platforms and mobile apps.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arb-zone.com",
  locale: "en_US",
} as const;

export const contact = {
  email: "hello@arb-zone.com",
  phone: "+1 (201) 564-0119",
  /** E.164, for tel: links. */
  phoneHref: "+12018225965",
  address: {
    street: "7901 4th St N",
    unit: "34590",
    city: "St Petersburg",
    region: "FL",
    postalCode: "33702",
    country: "United States",
    countryCode: "US",
  },
  hours: "Mon – Fri, 09:00 – 18:00 ET",
  responseTime: "within one business day",
} as const;

/** Two-line postal address, as printed in the footer and contact page. */
export const addressLines = [
  `${contact.address.street}, ${contact.address.unit}`,
  `${contact.address.city}, ${contact.address.region} ${contact.address.postalCode}`,
] as const;

export type NavItem = {
  label: string;
  href: string;
  /** Renders as a mega-menu trigger in the desktop header. */
  hasPanel?: boolean;
};

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services", hasPanel: true },
  { label: "Process", href: "/process" },
  { label: "Project Brief", href: "/project-brief" },
  { label: "Construction Estimation", href: "/construction-estimation" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/process" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Engage",
    links: [
      { label: "Submit project brief", href: "/project-brief" },
      { label: "Request a quote", href: "/project-brief#brief" },
      { label: "Construction estimation", href: "/construction-estimation" },
      { label: "Security assessment", href: "/services/cybersecurity" },
      { label: "Start a conversation", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of service", href: "/legal/terms" },
    ],
  },
];
