import type { IconName } from "@/components/ui/icons";

export type Service = {
  slug: string;
  /** Zero-padded index, used as a blueprint reference on cards and headings. */
  index: string;
  title: string;
  /** Short label for nav, breadcrumbs and cards. */
  short: string;
  tagline: string;
  icon: IconName;
  /** One sentence for cards and meta descriptions. */
  excerpt: string;
  /** Opening paragraphs on the detail page. */
  summary: string[];
  /** "You probably need this if…" */
  signals: string[];
  /** How we work on this specific discipline. */
  pillars: { title: string; body: string }[];
  /** What lands in the client's hands. */
  deliverables: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "custom-development",
    index: "01",
    title: "Custom Development",
    short: "Custom Development",
    tagline: "Software shaped to your operation, not the other way around.",
    icon: "cube",
    excerpt:
      "Bespoke platforms, internal tools and APIs built around the way your business actually works.",
    summary: [
      "Off-the-shelf software forces your process into somebody else's assumptions. Every workaround your team has invented — the shared spreadsheet, the copy-paste between two systems, the rule that lives only in one person's head — is a cost you pay every day.",
      "We build the system that matches the real process: the data model, the workflow, and the edge cases included. Architecture is written down before code is written, so you can challenge the plan while it is still cheap to change.",
    ],
    signals: [
      "The business runs out of spreadsheets nobody dares refactor",
      "A SaaS subscription that fits about 60% of your process",
      "Two systems that need to agree on the same number, and don't",
    ],
    pillars: [
      {
        title: "Architecture before code",
        body: "You get a written architecture first: service boundaries, the domain data model, integration contracts, and the failure modes we design against. It is reviewed with you and it is short enough to actually read.",
      },
      {
        title: "Built to be handed over",
        body: "Typed codebases, reviewed pull requests, CI from the first commit, and documentation written for the engineer who arrives after us. Nothing about your system should require our phone number.",
      },
      {
        title: "Integrates with what you already own",
        body: "ERPs, CRMs, payment rails, warehouse hardware, and the fifteen-year-old database everyone is afraid to touch. We put a clean boundary around it rather than pretending it isn't there.",
      },
    ],
    deliverables: [
      "Technical discovery and written architecture",
      "Domain data model and migration plan",
      "API design, implementation and documentation",
      "Internal tooling, admin and reporting surfaces",
      "Third-party and legacy system integration",
      "Automated test suite and CI pipeline",
      "Handover documentation and team walkthrough",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "Python",
      "Go",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
    ],
  },
  {
    slug: "web-development",
    index: "02",
    title: "Web Development",
    short: "Web Development",
    tagline: "Web platforms that load fast, rank well and hold up under load.",
    icon: "browser",
    excerpt:
      "Marketing sites, customer portals and web apps built on the rendering strategy each one deserves.",
    summary: [
      "A marketing site, a customer portal and an internal dashboard are three different engineering problems. Treating them the same is how you end up with a beautiful homepage that takes six seconds to paint.",
      "We pick the rendering strategy per route — static, server-rendered or streamed — then hold the result to a measured performance budget instead of an opinion. Accessibility and semantics are part of the build, not a remediation project later.",
    ],
    signals: [
      "Your site looks right but scores badly on Core Web Vitals",
      "Marketing cannot ship a landing page without an engineer",
      "The portal your customers log into feels slower every release",
    ],
    pillars: [
      {
        title: "Rendering chosen on purpose",
        body: "Static where content is stable, server-rendered where it is personalised, streamed where the first paint matters more than the last byte. Each route gets the strategy that fits it.",
      },
      {
        title: "Accessible by default",
        body: "Keyboard paths, focus order, contrast ratios and real semantics, checked against WCAG 2.2 AA. It widens your audience and it is the same work that makes a site legible to crawlers.",
      },
      {
        title: "A performance budget in CI",
        body: "Lighthouse and bundle budgets run on every pull request. A regression fails the build, which means speed stays fixed instead of being re-fixed every quarter.",
      },
    ],
    deliverables: [
      "Design system and component library",
      "Server-rendered frontend build",
      "Headless CMS setup and editor training",
      "WCAG 2.2 AA accessibility pass",
      "Core Web Vitals budget enforced in CI",
      "Analytics, events and conversion tracking",
      "Deployment pipeline with preview environments",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Sanity",
      "Cloudflare",
      "Vercel",
      "Playwright",
    ],
  },
  {
    slug: "mobile-applications",
    index: "03",
    title: "Mobile Applications",
    short: "Mobile Applications",
    tagline: "One codebase, two platforms, native where it counts.",
    icon: "device",
    excerpt:
      "iOS and Android apps with offline-first data, secure storage and a release pipeline that doesn't stall.",
    summary: [
      "Most mobile products do not need two native teams. They need one well-built codebase, plus native modules for the few places where the platform actually matters — camera pipelines, background sync, biometrics, hardware peripherals.",
      "We build for the conditions your users are really in: a warehouse basement, a plane, a train tunnel. Offline is treated as a normal state, not an error screen.",
    ],
    signals: [
      "Field staff lose work whenever signal drops",
      "Your app ships twice a year because releases are painful",
      "Two separate native codebases drifting apart feature by feature",
    ],
    pillars: [
      {
        title: "Offline is a feature",
        body: "A local source of truth, queued mutations and explicit conflict resolution. The app keeps working when the network doesn't, and reconciles cleanly when it returns.",
      },
      {
        title: "Store review handled",
        body: "Privacy manifests, permission copy, data disclosures and signing all prepared with the build. Review rejections are a process problem, and we own the process.",
      },
      {
        title: "Native modules when needed",
        body: "Shared code for the 90% that is business logic and UI; Swift or Kotlin for the 10% that genuinely needs the platform. You get native performance without paying for two of everything.",
      },
    ],
    deliverables: [
      "Cross-platform iOS and Android application",
      "Offline-first data layer with sync and conflict rules",
      "Push notifications and deep linking",
      "Biometric authentication and encrypted storage",
      "App Store and Google Play submission",
      "Crash reporting and performance monitoring",
      "Automated build, signing and over-the-air release pipeline",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Swift",
      "Kotlin",
      "SQLite",
      "WatermelonDB",
      "Firebase",
      "Fastlane",
      "Sentry",
    ],
  },
  {
    slug: "cybersecurity",
    index: "04",
    title: "Cybersecurity",
    short: "Cybersecurity",
    tagline: "Find it before someone else does.",
    icon: "shield",
    excerpt:
      "Scoped penetration testing, secure code review and cloud hardening — with a fix path for every finding.",
    summary: [
      "Security work is only worth paying for if it changes something. A scanner dump with 400 informational rows changes nothing; a ranked list of reproducible findings with a fix for each one changes your risk profile this quarter.",
      "Every engagement is authorised and scoped in writing before it starts. Every finding ships with reproduction steps, an impact rating and a remediation path — and because we also build software, we can implement the fix rather than hand you a homework assignment.",
    ],
    signals: [
      "An enterprise customer is asking for a penetration test report",
      "A compliance questionnaire you cannot honestly complete",
      "Nobody outside the team has ever reviewed your authentication flow",
    ],
    pillars: [
      {
        title: "Authorised and scoped in writing",
        body: "Targets, windows, rules of engagement and escalation contacts agreed before any testing begins. No surprises for your on-call, no ambiguity about what was in scope.",
      },
      {
        title: "Findings you can reproduce",
        body: "Each issue comes with the exact request, the observed behaviour, the impact, and a severity we can defend. Your engineers should be able to confirm it in ten minutes.",
      },
      {
        title: "Remediation, then retest",
        body: "We work with your developers through the fixes, then retest the confirmed findings and reissue the report. The engagement closes when the risk does.",
      },
    ],
    deliverables: [
      "Scoped penetration test: web, API, mobile or cloud",
      "Threat model and attack surface map",
      "Secure code review of critical paths",
      "Cloud, identity and access configuration audit",
      "Ranked findings with reproduction steps and impact",
      "Remediation support alongside your engineers",
      "Retest and reissued report for closed findings",
    ],
    stack: [
      "OWASP ASVS",
      "MITRE ATT&CK",
      "Burp Suite",
      "Nmap",
      "Semgrep",
      "Trivy",
      "OpenVAS",
      "Wazuh",
      "Terraform",
      "AWS IAM",
    ],
  },
  {
    slug: "ai-automation",
    index: "05",
    title: "AI & Automation",
    short: "AI & Automation",
    tagline: "Put the repetitive work on rails.",
    icon: "graph",
    excerpt:
      "Document pipelines, retrieval assistants and workflow automation, evaluated against a real test set.",
    summary: [
      "The automation wins that pay for themselves are unglamorous: an invoice that no longer gets retyped, a support queue that triages itself, a compliance report that arrives with its first draft already written.",
      "We start from your process rather than from a model, pick the smallest reliable approach for the job, and build an evaluation harness before anything reaches production. Where being wrong is expensive, a human stays in the loop by design.",
    ],
    signals: [
      "Skilled staff spend hours a week moving data between systems",
      "A pilot that demoed well and then quietly stopped being used",
      "Decisions waiting on a report somebody assembles by hand",
    ],
    pillars: [
      {
        title: "Evaluated, not assumed",
        body: "A labelled test set and a scorecard exist before deployment, and they run in CI afterwards. You get accuracy, failure modes and cost per run as numbers, not impressions from a demo.",
      },
      {
        title: "Your data stays yours",
        body: "No training on your content. Private, regional or self-hosted inference where your policy or regulator requires it, with retention and access documented.",
      },
      {
        title: "A human in the loop where it matters",
        body: "Confidence thresholds route the uncertain cases to a reviewer, and every automated decision leaves an audit trail you can inspect months later.",
      },
    ],
    deliverables: [
      "Automation audit with opportunities ranked by payback",
      "Document and data extraction pipelines",
      "Retrieval-augmented assistants over your own content",
      "Workflow orchestration and system integration",
      "Evaluation harness with a labelled test set",
      "Human review queues and audit trails",
      "Guardrails, rate limits and cost controls",
    ],
    stack: [
      "Python",
      "TypeScript",
      "Anthropic API",
      "OpenAI API",
      "pgvector",
      "LangGraph",
      "Temporal",
      "Airflow",
      "Docker",
      "Grafana",
    ],
  },
  {
    slug: "digital-transformation",
    index: "06",
    title: "Digital Transformation",
    short: "Digital Transformation",
    tagline: "Retire the legacy without stopping the business.",
    icon: "cycle",
    excerpt:
      "Incremental migration off legacy systems: reversible slices, reconciled data, no big-bang cutover.",
    summary: [
      "Big-bang rewrites fail loudly and expensively. The system you are replacing has years of undocumented behaviour encoded in it, and the only safe way to find out what matters is to move one capability at a time.",
      "We put a boundary around the old system, migrate a slice, run both in parallel until the numbers reconcile, then move the next one. Every step is reversible. It is a deliberately boring approach, and it ships on ordinary Tuesdays.",
    ],
    signals: [
      "A core system only one contractor understands",
      "A previous replacement project that was cancelled mid-flight",
      "Infrastructure costs rising faster than the workload behind them",
    ],
    pillars: [
      {
        title: "Slice by slice",
        body: "The strangler pattern, applied properly: new capabilities land in front of the legacy system, traffic shifts gradually, and the old path is removed only once nothing calls it.",
      },
      {
        title: "Every step reversible",
        body: "Feature flags, dual writes and reconciliation reports mean any slice can be rolled back within minutes. Nobody has to bet the quarter on a weekend cutover.",
      },
      {
        title: "Your team drives by the end",
        body: "Pairing, runbooks and enablement sessions are part of the engagement. Success is your engineers operating the new platform without us on the call.",
      },
    ],
    deliverables: [
      "Current-state system, data and dependency audit",
      "Target architecture and sequenced migration plan",
      "Incremental cutover using the strangler pattern",
      "Data migration with reconciliation reporting",
      "Cloud landing zone defined as infrastructure-as-code",
      "CI/CD, observability and alerting",
      "Runbooks and team enablement sessions",
    ],
    stack: [
      "AWS",
      "Azure",
      "Terraform",
      "Kubernetes",
      "Kafka",
      "PostgreSQL",
      "GitHub Actions",
      "OpenTelemetry",
      "Datadog",
      "Ansible",
    ],
  },
  {
    slug: "seo",
    index: "07",
    title: "SEO Services",
    short: "SEO Services",
    tagline: "Rank for the searches that actually convert.",
    icon: "search",
    excerpt:
      "Technical SEO, intent-led content architecture and reporting tied to pipeline rather than impressions.",
    summary: [
      "Traffic is a means, not a goal. A thousand visitors researching definitions are worth less than fifty comparing vendors, so we work backwards from the searches that precede a buying decision.",
      "First we clear what blocks the crawler — render paths, duplication, site speed, internal linking. Then we build pages that answer those searches more completely than the ones currently outranking you, and report against conversions rather than vanity charts.",
    ],
    signals: [
      "Impressions climbing while enquiries stay flat",
      "Pages Google has crawled but chosen not to index",
      "A site migration that took rankings with it",
    ],
    pillars: [
      {
        title: "Technical foundation first",
        body: "Crawl, render and index behaviour audited before a word of content is commissioned. Publishing onto a broken foundation is the most common way SEO budget disappears.",
      },
      {
        title: "Intent over volume",
        body: "Keywords mapped to where the searcher actually is — problem, comparison, or ready to buy — and each mapped to the one page that should own it.",
      },
      {
        title: "Reported against revenue",
        body: "Rankings and traffic are diagnostics. The monthly report leads with qualified enquiries, assisted conversions and the pages that produced them.",
      },
    ],
    deliverables: [
      "Technical SEO audit with prioritised crawl fixes",
      "Keyword and search-intent map",
      "Information architecture and internal linking plan",
      "Content briefs written for your subject experts",
      "Core Web Vitals remediation",
      "Structured data and schema.org markup",
      "Local SEO and Google Business Profile setup",
      "Monthly reporting on rankings and conversions",
    ],
    stack: [
      "Google Search Console",
      "GA4",
      "Screaming Frog",
      "Ahrefs",
      "Semrush",
      "Schema.org",
      "Lighthouse",
      "BigQuery",
      "Looker Studio",
    ],
  },
  {
    slug: "construction-estimation",
    index: "08",
    title: "Construction Estimation",
    short: "Construction Estimation",
    tagline: "Accurate material and labour estimates for every project phase.",
    icon: "cube",
    excerpt:
      "Detailed construction cost estimation for residential, commercial, and industrial projects — material takeoffs, labour, and contingency planning.",
    summary: [
      "Construction cost overruns start with underestimated scope. Every missing line item, every assumed quantity, every optimistic labour hour compounds into budget pressure by mid-build.",
      "We break down your plans into a complete bill of quantities, price it against current market rates, factor in waste and regional labour costs, and present the number with every assumption itemised. The estimate is detailed enough to bid with, negotiate with, or schedule against.",
    ],
    signals: [
      "Previous projects consistently ran over budget",
      "You need a detailed estimate for financing or tendering",
      "Plans are ready but the numbers aren't adding up",
    ],
    pillars: [
      {
        title: "Complete material takeoff",
        body: "Quantities measured from architectural, structural, and MEP drawings. Every fixture, fitting, lineal metre and cubic metre counted, with waste factors per material type.",
      },
      {
        title: "Current market pricing",
        body: "Material costs sourced from suppliers in your region, updated for the month you are building in. Labour rates reflect local market conditions, union vs. non-union, and prevailing wages where they apply.",
      },
      {
        title: "Risk and contingency separated",
        body: "Base cost, escalation, and contingency are separate line items. You see what is known, what could shift, and what buffer covers the unknowns — including soil conditions, permit delays, and design changes.",
      },
    ],
    deliverables: [
      "Complete bill of quantities from drawings",
      "Material and labour cost breakdown by trade",
      "Equipment, site preparation and temporary works",
      "Permit, inspection and testing fees",
      "Contingency and escalation allowances",
      "Value engineering recommendations",
      "Cost comparison across build methods or phasing options",
    ],
    stack: [
      "Bluebeam Revu",
      "PlanSwift",
      "AutoCAD",
      "Revit",
      "Excel",
      "RSMeans",
      "Local supplier databases",
      "Regional labour indices",
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Next two services in list order — powers the "next discipline" footer link. */
export function adjacentServices(slug: string) {
  const i = services.findIndex((s) => s.slug === slug);
  if (i === -1) return { previous: undefined, next: undefined };
  return {
    previous: services[(i - 1 + services.length) % services.length],
    next: services[(i + 1) % services.length],
  };
}
