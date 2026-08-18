/**
 * Copy for the home and about pages: how the studio works, what it believes,
 * and how engagements are structured.
 *
 * Every claim here is structural — it describes the way ARB-ZONE operates
 * rather than asserting a metric. If you add performance figures later, keep
 * them verifiable.
 */

/** The band under the hero. Values are policy or scope, never invented stats. */
export const facts: { value: string; suffix?: string; label: string; note: string }[] = [
  {
    value: "7",
    label: "Disciplines, one delivery team",
    note: "Build, secure and grow without handing your project between vendors.",
  },
  {
    value: "1",
    suffix: " day",
    label: "Response to every enquiry",
    note: "A named engineer replies within one business day, not a sales sequence.",
  },
  {
    value: "2",
    suffix: " wks",
    label: "Fixed-fee discovery",
    note: "A written architecture and a real estimate before anyone commits to a build.",
  },
  {
    value: "0",
    suffix: " cost",
    label: "Retest on security work",
    note: "We retest and reissue the report once your fixes are in. Included.",
  },
];

export type Principle = {
  index: string;
  title: string;
  body: string;
};

export const principles: Principle[] = [
  {
    index: "01",
    title: "Estimates before invoices",
    body: "Scope, assumptions and price are agreed in writing before a build starts. If the scope moves, you see the cost of the change before we make it — never after.",
  },
  {
    index: "02",
    title: "Small releases, often",
    body: "Work ships in slices you can use and judge. Nothing disappears into a six-month black box and re-emerges as a surprise.",
  },
  {
    index: "03",
    title: "Security is not a phase",
    body: "Threat modelling happens during design, dependency and secret scanning run in CI, and our own security team reviews what our developers build.",
  },
  {
    index: "04",
    title: "No lock-in by design",
    body: "Your repositories, your cloud accounts, your domains, your data. Standard tooling, documented decisions, and a handover you could act on tomorrow.",
  },
  {
    index: "05",
    title: "Written down beats remembered",
    body: "Architecture decisions, runbooks and trade-offs live in the repository. Institutional memory should not depend on who is still on the call.",
  },
  {
    index: "06",
    title: "Say the difficult thing early",
    body: "If a deadline is unrealistic or a feature is not worth building, you hear it while it is still cheap to act on. Comfortable silence is the expensive option.",
  },
];

export type Phase = {
  index: string;
  code: string;
  title: string;
  duration: string;
  summary: string;
  activities: string[];
  outputs: string[];
};

export const phases: Phase[] = [
  {
    index: "01",
    code: "DISCOVER",
    title: "Discovery & scope",
    duration: "1 – 2 weeks",
    summary:
      "We learn the process before proposing a system. Sessions with the people who do the work, a read of the systems already in place, and an honest map of what is fixed and what is negotiable.",
    activities: [
      "Stakeholder and end-user interviews",
      "Review of current systems, data and integrations",
      "Constraint capture: compliance, budget, deadlines",
      "Risk and unknowns register",
    ],
    outputs: ["Scope document", "Prioritised requirement list", "Risk register"],
  },
  {
    index: "02",
    code: "ARCHITECT",
    title: "Architecture & estimate",
    duration: "1 – 2 weeks",
    summary:
      "A written technical plan you can challenge: boundaries, data model, integration contracts, hosting, and the failure modes we design against. The estimate is built from this, not from a hunch.",
    activities: [
      "System and data architecture",
      "Threat model and security requirements",
      "Technology selection with trade-offs stated",
      "Work breakdown and phased estimate",
    ],
    outputs: ["Architecture document", "Threat model", "Phased estimate & schedule"],
  },
  {
    index: "03",
    code: "BUILD",
    title: "Build in slices",
    duration: "2-week cycles",
    summary:
      "Delivery in fortnightly slices, each ending in something running on a real environment. You see progress in the product rather than in a status report.",
    activities: [
      "Two-week delivery cycles with a demo at the end",
      "Pull request review and automated testing",
      "Preview environment per change",
      "Weekly written progress note and burn-up",
    ],
    outputs: ["Working increments", "Test suite in CI", "Cycle demos & notes"],
  },
  {
    index: "04",
    code: "HARDEN",
    title: "Harden & assure",
    duration: "1 – 2 weeks",
    summary:
      "Before launch, our security team tests what our developers built, and we load-test against the traffic you expect on your worst day rather than your average one.",
    activities: [
      "Internal penetration test and code review",
      "Load and soak testing against target volumes",
      "Accessibility and cross-device verification",
      "Backup, restore and rollback rehearsal",
    ],
    outputs: ["Findings report & fixes", "Performance baseline", "Rollback runbook"],
  },
  {
    index: "05",
    code: "LAUNCH",
    title: "Launch & handover",
    duration: "1 week",
    summary:
      "A rehearsed cutover with a rollback path, then a genuine handover: documentation, walkthroughs and credentials transferred into your accounts.",
    activities: [
      "Cutover plan with rollback checkpoints",
      "Monitoring, alerting and on-call setup",
      "Team walkthrough and admin training",
      "Ownership transfer of repos, accounts and domains",
    ],
    outputs: ["Production release", "Runbooks & documentation", "Monitoring dashboards"],
  },
  {
    index: "06",
    code: "OPERATE",
    title: "Operate & improve",
    duration: "Ongoing, optional",
    summary:
      "Support with response times in writing, dependency and security patching, and a quarterly review that decides what to build next from usage data rather than opinion.",
    activities: [
      "Support with agreed response targets",
      "Dependency, patch and certificate management",
      "Usage review and roadmap sessions",
      "Recurring security reassessment",
    ],
    outputs: ["Support agreement", "Quarterly review", "Maintained platform"],
  },
];

export type EngagementModel = {
  name: string;
  best: string;
  summary: string;
  includes: string[];
  commercial: string;
};

export const engagementModels: EngagementModel[] = [
  {
    name: "Fixed-scope project",
    best: "Defined outcome, known deadline",
    summary:
      "Scope, price and schedule fixed after discovery. Best when you know what needs to exist and when it needs to exist by.",
    includes: [
      "Written scope and architecture",
      "Fixed price per phase",
      "Change requests priced before work starts",
      "Warranty period after launch",
    ],
    commercial: "Fixed fee, invoiced per phase",
  },
  {
    name: "Embedded team",
    best: "Evolving roadmap, continuous delivery",
    summary:
      "A cross-functional squad working in two-week cycles alongside your people, with priorities you set at the start of each cycle.",
    includes: [
      "Named engineers, not a rotating pool",
      "Your board, your ceremonies",
      "Security and QA capacity included",
      "30 days' notice either way",
    ],
    commercial: "Monthly rate per squad",
  },
  {
    name: "Assessment & advisory",
    best: "A decision to make, or risk to quantify",
    summary:
      "A time-boxed engagement that ends in a document: a security assessment, an architecture review, a build-versus-buy recommendation, or a migration plan.",
    includes: [
      "Fixed-length engagement",
      "Findings ranked by impact and effort",
      "Presentation to technical and executive audiences",
      "Retest or follow-up review included",
    ],
    commercial: "Fixed fee per assessment",
  },
];

export const industries: string[] = [
  "Financial services",
  "Healthcare",
  "Logistics",
  "Manufacturing",
  "Retail & e-commerce",
  "Professional services",
  "Real estate",
  "Public sector",
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How quickly can you start?",
    answer:
      "Discovery usually begins within two weeks of a signed scope. Security assessments can often start sooner, since they need a shorter run-up.",
  },
  {
    question: "Do you work with existing codebases?",
    answer:
      "Frequently. A short audit comes first so we can tell you honestly whether the right move is to extend what exists, refactor it in place, or replace it in slices — and what each option costs.",
  },
  {
    question: "Who owns the code and the accounts?",
    answer:
      "You do, from the first commit. Work happens in your repositories and your cloud accounts wherever possible, and everything transfers to you at handover. There is no license to renew to keep using what you paid for.",
  },
  {
    question: "Can you sign an NDA before we share details?",
    answer:
      "Yes. Send yours over or ask for ours, and mark your enquiry as confidential. We can review the substance of a project under NDA before any commercial discussion.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Optional, and always with response targets written down. Some clients take a full support agreement; others take patching and monitoring only and keep feature work in-house.",
  },
  {
    question: "What does a security engagement not include?",
    answer:
      "We do not run tests without written authorisation from the system owner, and we do not perform denial-of-service testing against production. Everything else in scope is agreed in the rules of engagement before we begin.",
  },
];
