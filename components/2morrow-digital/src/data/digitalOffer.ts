/**
 * 2Morrow Digital – subscriptions and service catalogue (Business Plan 2027–2030, Digital price grid).
 * Proposed prices in CHF, excluding VAT, to be confirmed by scope and supplier quotes.
 */
export const PLANS = [
  { id: "essential", name: "Essential", price: 79, for: "Independent agents and small agencies starting with a CRM." },
  { id: "professional", name: "Professional", price: 199, for: "Growing agencies that publish and follow more properties." },
  { id: "business", name: "Business", price: 349, for: "Agency teams with several users and more volume." },
  { id: "international", name: "International / Premium", price: 499, for: "Agencies working across borders and languages." },
] as const;

export type Service = { id: string; name: string; price: number; unit: string; group: "Publishing" | "Production" | "Websites" | "Data and AI"; monthly?: boolean };

export const SERVICES: Service[] = [
  { id: "microsite", name: "Additional microsite", price: 39, unit: "publication beyond quota", group: "Publishing" },
  { id: "microsite-hosting", name: "Microsite hosting", price: 9, unit: "active site per month", group: "Publishing", monthly: true },
  { id: "template", name: "Premium template", price: 29, unit: "template applied", group: "Publishing" },
  { id: "newsletter", name: "Newsletter marketing", price: 99, unit: "campaign, media excluded", group: "Publishing" },
  { id: "brochure", name: "Brochure", price: 29, unit: "PDF delivered", group: "Production" },
  { id: "report", name: "Report", price: 49, unit: "report delivered", group: "Production" },
  { id: "photo", name: "Photo optimisation", price: 5, unit: "image", group: "Production" },
  { id: "staging", name: "Virtual staging", price: 15, unit: "room and visual", group: "Production" },
  { id: "video", name: "Short video", price: 79, unit: "standard edit", group: "Production" },
  { id: "translation", name: "Translation", price: 19, unit: "language, up to 500 words", group: "Production" },
  { id: "agency-site", name: "Agency website", price: 390, unit: "template set-up", group: "Websites" },
  { id: "agency-hosting", name: "Agency website hosting", price: 39, unit: "site per month", group: "Websites", monthly: true },
  { id: "dataroom", name: "Data Room", price: 19, unit: "active space per month", group: "Data and AI", monthly: true },
  { id: "ai", name: "Premium AI assistant", price: 49, unit: "agency per month", group: "Data and AI", monthly: true },
  { id: "concierge", name: "Marketing Concierge", price: 120, unit: "hour of service", group: "Data and AI" },
];
