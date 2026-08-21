/**
 * Content for /construction-estimation — service types, trades, pricing tiers,
 * and frequently asked questions.
 */

export type ConstructionTrade = {
  id: string;
  name: string;
  description: string;
};

export const constructionTrades: ConstructionTrade[] = [
  {
    id: "concrete",
    name: "Concrete Estimating",
    description: "Foundation, slabs, walls, footings, and all concrete work quantities and costs.",
  },
  {
    id: "electrical",
    name: "Electrical Estimating",
    description: "Wiring, fixtures, panels, conduit, and complete electrical system takeoffs.",
  },
  {
    id: "finishes",
    name: "Interior & Exterior Finishes",
    description: "Drywall, paint, flooring, cladding, and all finish materials and labour.",
  },
  {
    id: "masonry",
    name: "Masonry Estimating",
    description: "Brick, block, stone, mortar, and masonry labour with waste factors.",
  },
  {
    id: "mep",
    name: "MEP Estimating",
    description: "Mechanical, electrical, and plumbing systems — integrated cost breakdown.",
  },
  {
    id: "metals",
    name: "Metals Estimating",
    description: "Structural steel, rebar, metal decking, stairs, and ornamental metals.",
  },
  {
    id: "openings",
    name: "Openings Estimating",
    description: "Doors, windows, frames, hardware, and glazing with installation costs.",
  },
  {
    id: "thermal",
    name: "Thermal/Moisture Protection Estimating",
    description: "Insulation, roofing, waterproofing, and building envelope systems.",
  },
  {
    id: "sitework",
    name: "Sitework Estimating",
    description: "Excavation, grading, utilities, paving, landscaping, and site preparation.",
  },
  {
    id: "lumber",
    name: "Lumber Takeoff",
    description: "Framing, trusses, joists, sheathing, and all rough carpentry materials.",
  },
];

export type ServiceType = "general-contract" | "our-trades";

export type PricingTier = {
  sqft: string;
  range: string;
  residential: string;
  commercial: string;
  turnaround: string;
  description: string;
};

export const pricingTiers: PricingTier[] = [
  {
    sqft: "Up to 3,500 sq ft",
    range: "3,500",
    residential: "$500 – $700",
    commercial: "$750 – $1,000",
    turnaround: "2–5 days",
    description: "Small projects. Complete material and labour breakdown.",
  },
  {
    sqft: "Up to 5,000 sq ft",
    range: "5,000",
    residential: "$650 – $900",
    commercial: "$1,150 – $1,500",
    turnaround: "5–7 days",
    description: "Medium builds with standard complexity.",
  },
  {
    sqft: "Up to 8,000 sq ft",
    range: "8,000",
    residential: "$1,500 – $2,000",
    commercial: "$2,000 – $2,500",
    turnaround: "8–10 days",
    description: "Large or multi-unit projects with detailed specifications.",
  },
  {
    sqft: "Over 8,000 sq ft",
    range: "8000+",
    residential: "Contact for quote",
    commercial: "Contact for quote",
    turnaround: "Custom timeline",
    description: "Industrial or complex projects — priced after scope review.",
  },
];

export type EstimationStep = {
  index: string;
  title: string;
  body: string;
  meta: string;
};

export const estimationSteps: EstimationStep[] = [
  {
    index: "01",
    title: "Submit your project",
    body: "Upload plans, select the service type, and describe your project. We accept PDF, DWG, and image formats.",
    meta: "10 minutes",
  },
  {
    index: "02",
    title: "We review and clarify",
    body: "A construction estimator reviews your drawings. If anything is unclear or missing, we reach out within one business day.",
    meta: "1 business day",
  },
  {
    index: "03",
    title: "Quantity takeoff begins",
    body: "Every material is measured from your plans. Concrete volumes, lineal footage, unit counts — itemised by trade.",
    meta: "During estimate",
  },
  {
    index: "04",
    title: "Priced and delivered",
    body: "Material costs at current rates, labour by trade, equipment, and contingency. Delivered as a detailed spreadsheet with line-item breakdown.",
    meta: "Per turnaround tier",
  },
  {
    index: "05",
    title: "Questions and revisions",
    body: "One round of clarifications or minor adjustments included. Major scope changes quoted separately.",
    meta: "No hidden fees",
  },
];

export const estimationMethod: { title: string; body: string }[] = [
  {
    title: "Measured from your drawings",
    body: "Quantities are scaled and calculated from architectural, structural, and MEP plans — not guessed. Every measurement is itemised by CSI division.",
  },
  {
    title: "Current market pricing",
    body: "Material costs reflect supplier pricing in your region for the month you are building. Labour rates account for local wage conditions and project complexity.",
  },
  {
    title: "Waste and contingency factored",
    body: "Material waste percentages vary by type — concrete, lumber, tile, and finishes each carry realistic overage. Contingency is a separate line, not buried.",
  },
  {
    title: "Equipment and temp works",
    body: "Crane rental, scaffolding, site power, hoarding, and temporary facilities are costed where drawings indicate they will be needed.",
  },
];

export const estimationInputs: string[] = [
  "Architectural plans (floor plans, elevations, sections)",
  "Structural drawings if available",
  "MEP drawings for mechanical, electrical, plumbing trades",
  "Site plan showing grading and utilities",
  "Specifications or material preferences",
  "Project timeline or required delivery date",
];

export const estimationFaqs: { question: string; answer: string }[] = [
  {
    question: "What file formats do you accept?",
    answer:
      "PDF, DWG, DXF, and common image formats (PNG, JPG). If your plans are in another format, reach out — we can usually work with it.",
  },
  {
    question: "Do you handle permit and inspection fees?",
    answer:
      "Yes, if you provide the jurisdiction. Permit costs vary widely by location and project type, so we look up the applicable rates and include them as a separate line.",
  },
  {
    question: "What if my plans are incomplete?",
    answer:
      "We will estimate what is documented and flag what is missing. You can proceed with assumptions itemised, or wait until drawings are complete for a tighter number.",
  },
  {
    question: "Can I get estimates for specific trades only?",
    answer:
      "Yes — select 'Our Trades' and tick only the disciplines you need. Pricing adjusts accordingly. Useful if you are self-performing some trades or have quotes already.",
  },
  {
    question: "Is the estimate guaranteed?",
    answer:
      "It is an estimate, not a contract price. Actual costs depend on supplier bids, site conditions, and schedule. The number is built to be accurate within normal market variation — generally ±10–15%.",
  },
  {
    question: "What is included in General Contract?",
    answer:
      "General Contract covers all trades: concrete, electrical, finishes, masonry, MEP, metals, openings, thermal/moisture, sitework, and lumber. It is the full build cost, itemised by division.",
  },
  {
    question: "How soon can I get my estimate?",
    answer:
      "Depends on project size. Smaller projects (under 3,500 sq ft) typically deliver within 2–5 days. Larger or more complex builds take longer — see the pricing tiers for turnaround times.",
  },
  {
    question: "Do you provide value engineering suggestions?",
    answer:
      "Yes, if you ask. We can flag where costs are high and suggest alternatives — different materials, phasing options, or design changes that reduce expense without compromising the build.",
  },
  {
    question: "What happens if I need to revise the estimate?",
    answer:
      "One round of minor adjustments or clarifications is included. If the scope changes materially — added floors, different materials, revised site plan — that is treated as a new estimate and priced accordingly.",
  },
];

export const whatsappNumber = "+17272105379";
export const whatsappLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`;
