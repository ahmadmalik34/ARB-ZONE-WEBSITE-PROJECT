/**
 * Content for /estimation — the estimation service itself, plus the option
 * lists shared by the project brief and contact forms.
 */

export type EstimateTier = {
  index: string;
  name: string;
  price: string;
  turnaround: string;
  accuracy: string;
  summary: string;
  includes: string[];
  featured?: boolean;
};

export const estimateTiers: EstimateTier[] = [
  {
    index: "01",
    name: "Ballpark range",
    price: "Free",
    turnaround: "1 – 2 business days",
    accuracy: "± 50%",
    summary:
      "Enough to know whether the project is a conversation worth having. A cost and duration range with every assumption behind it written down.",
    includes: [
      "Indicative cost and duration range",
      "The assumptions the range depends on",
      "Reference to comparable scope we have delivered",
      "Recommended engagement model",
      "A call to walk through it, if useful",
    ],
  },
  {
    index: "02",
    name: "Detailed estimate",
    price: "Fixed fee, credited against the build",
    turnaround: "1 – 2 weeks",
    accuracy: "± 15%",
    summary:
      "A discovery engagement that produces a real number. We interview your team, read the systems in place, and break the work down until the estimate stands on evidence.",
    includes: [
      "Requirement breakdown to feature level",
      "Architecture outline and technology choices",
      "Phase-by-phase cost and schedule",
      "Risk register with contingency priced separately",
      "Written scope ready to contract against",
    ],
    featured: true,
  },
  {
    index: "03",
    name: "Technical proposal",
    price: "Fixed fee",
    turnaround: "2 – 4 weeks",
    accuracy: "± 10%",
    summary:
      "For board approval, procurement, or a build-versus-buy decision. Everything in the detailed estimate, plus the artefacts a committee will ask for.",
    includes: [
      "Everything in the detailed estimate",
      "Clickable prototype of the core journeys",
      "Threat model and compliance mapping",
      "Integration specifications per system",
      "Build-versus-buy analysis",
      "Three-year total cost of ownership",
    ],
  },
];

export type EstimateStep = {
  index: string;
  title: string;
  body: string;
  meta: string;
};

export const estimateSteps: EstimateStep[] = [
  {
    index: "01",
    title: "You send the brief",
    body: "Use the form below. A paragraph and a rough budget band is enough to start — attach whatever you already have and skip the rest.",
    meta: "10 minutes",
  },
  {
    index: "02",
    title: "We read it and come back with questions",
    body: "A named engineer reviews it, not a sales inbox. Expect a handful of specific questions rather than a generic reply.",
    meta: "1 business day",
  },
  {
    index: "03",
    title: "Scoping call",
    body: "Thirty to sixty minutes on the process, the constraints and the deadline that actually matters. Technical people on both sides of the call.",
    meta: "30 – 60 minutes",
  },
  {
    index: "04",
    title: "Estimate delivered in writing",
    body: "Cost, duration, assumptions, risks and the recommended engagement model. Ranges are stated as ranges; contingency is a separate line, never buried in the total.",
    meta: "1 – 2 days after the call",
  },
  {
    index: "05",
    title: "You decide, with the numbers in hand",
    body: "Proceed, adjust the scope to fit a budget, or take the document and use it elsewhere. The estimate is yours either way.",
    meta: "No obligation",
  },
];

/** How the number is actually produced — the part most quotes leave out. */
export const estimateMethod: { title: string; body: string }[] = [
  {
    title: "Three-point, not single-point",
    body: "Every work item is estimated optimistic, likely and pessimistic, then combined. A single confident number for unfamiliar work is a guess wearing a suit.",
  },
  {
    title: "Contingency stated separately",
    body: "Risk buffer appears as its own line with the risks it covers. You can see exactly what you are paying for uncertainty, and it shrinks as unknowns close.",
  },
  {
    title: "Priced against real velocity",
    body: "Effort is converted to cost using the measured throughput of the team that would do the work, not an idealised rate card.",
  },
  {
    title: "Non-build work counted",
    body: "Testing, security review, code review, deployment, documentation and project management are line items. Quotes that omit them are not cheaper, only less complete.",
  },
];

export const estimateInputs: string[] = [
  "A description of the problem in your own words",
  "Who will use it, and roughly how many of them",
  "Systems it has to talk to",
  "Any deadline that is genuinely immovable, and why",
  "Compliance or data-residency constraints",
  "Budget band, even a rough one",
];

/* ---------------------------------------------------------------------------
   Shared form option lists
   --------------------------------------------------------------------------- */

export const budgetBands = [
  "Under $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k – $250k",
  "$250k+",
  "Not sure yet",
] as const;

export const timelines = [
  "As soon as possible",
  "Within 1 – 3 months",
  "Within 3 – 6 months",
  "6 months or later",
  "Exploring options",
] as const;

export const projectStages = [
  "Idea or concept",
  "Requirements documented",
  "Designs ready to build",
  "Existing product to extend",
  "In-flight project needing help",
] as const;

export const companySizes = [
  "Just me",
  "2 – 10 people",
  "11 – 50 people",
  "51 – 200 people",
  "201 – 1000 people",
  "1000+ people",
] as const;

export const engagementPreferences = [
  "Fixed-scope project",
  "Embedded team",
  "Assessment or advisory",
  "Not sure — advise me",
] as const;

export const contactPreferences = ["Email", "Phone call", "Video call"] as const;

export const referralSources = [
  "Search engine",
  "Referral or word of mouth",
  "LinkedIn",
  "Existing client",
  "Event or conference",
  "Other",
] as const;

export const estimateFaqs: { question: string; answer: string }[] = [
  {
    question: "Is the ballpark estimate really free?",
    answer:
      "Yes, and there is no obligation attached to it. It costs us a couple of hours and it saves both sides a month of misaligned expectations.",
  },
  {
    question: "Why charge for the detailed estimate?",
    answer:
      "Because it is real engineering work — interviews, architecture, and a breakdown accurate to about 15%. The fee is credited against the build if you proceed with us, and the document is yours to use regardless.",
  },
  {
    question: "What if my budget is smaller than the estimate?",
    answer:
      "We will show you what fits the budget you have and what it would mean to leave out, rather than quietly padding the number or walking away. Phasing a build across two budget cycles is common.",
  },
  {
    question: "Will you sign an NDA first?",
    answer:
      "Yes. Tick the confidential box on the form or attach your own NDA, and we will sign before discussing specifics.",
  },
  {
    question: "How accurate have your estimates been?",
    answer:
      "Detailed estimates are built to land within 15% of final cost, and we track the variance on every project to keep that honest. Where we have been wrong, it has usually been scope added mid-flight — which is why change requests are priced before the work happens.",
  },
  {
    question: "What happens to the files I upload?",
    answer:
      "They go to the engineer reviewing your brief and nowhere else. We do not share them with third parties, and you can ask us to delete everything at any point — see the privacy policy for detail.",
  },
];
