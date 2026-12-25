/**
 * 2Morrow – the three pillars (Real Estate, Digital, Human Capital).
 * Source of reference: 2Morrow Entreprise 360° Business Plan 2027–2030 (Edyta Graf).
 * Every link between the pillar pages is defined here, so partners can rewire the site in one place.
 */

export type PillarSlug = "real-estate" | "digital" | "human-capital";

export const PILLAR_ROUTES = {
  hub: "/pillars",
  realEstate: "/pillars/real-estate",
  digital: "/pillars/digital",
  humanCapital: "/pillars/human-capital",
  angels: "/angels",
  journey: "/your-journey",
  /** Existing pages already delivered (property owner options, destinations…). */
  propertyOptions: "/real-estate",
  sell: "/real-estate/sell",
  keep: "/real-estate/keep",
  rent: "/real-estate/renting-out",
  renovate: "/real-estate/renovate",
  develop: "/real-estate/develop-densify",
  refinance: "/real-estate/refinance",
  startWithWhatYouHave: "/real-estate/start-with-what-you-have",
  destinations: "/destinations",
  lifeProject: "/projet-de-vie",
} as const;

export type Pillar = {
  slug: PillarSlug;
  n: string;
  name: string;
  verb: string;
  mission: string;
  short: string;
  offers: string[];
  href: string;
  logo: { src: string; w: number; h: number };
  icon: string;
  image: string;
  tone: "blue" | "aqua" | "green";
};

export const PILLARS: Pillar[] = [
  {
    slug: "real-estate",
    n: "01",
    name: "Real Estate",
    verb: "Structure and deliver",
    mission: "Structure and deliver real estate projects.",
    short:
      "Sale, purchase, rental and development, with the right legal, tax, financing and technical experts around your file.",
    offers: ["Sale", "Acquisition", "Rental", "Development", "Expert coordination"],
    href: PILLAR_ROUTES.realEstate,
    logo: { src: "/images/pillars/logo-real-estate.png", w: 768, h: 75 },
    icon: "/images/icons/10-immobilier.webp",
    image: "/images/pillars/collaboration-project.webp",
    tone: "blue",
  },
  {
    slug: "digital",
    n: "02",
    name: "Digital",
    verb: "Equip, produce and publish",
    mission: "Equip, produce and publish.",
    short:
      "ESTARIX, international listings, a complete CRM, marketing, materials and integrations for 2Morrow and partner agencies.",
    offers: ["ESTARIX", "Listings", "Complete CRM", "Marketing", "Materials", "Integrations"],
    href: PILLAR_ROUTES.digital,
    logo: { src: "/images/pillars/logo-digital.png", w: 655, h: 92 },
    icon: "/images/icons/11-digital.webp",
    image: "/images/pillars/digital-crystal.webp",
    tone: "aqua",
  },
  {
    slug: "human-capital",
    n: "03",
    name: "Human Capital",
    verb: "Understand, guide and support",
    mission: "Understand, guide and support.",
    short:
      "Angels, destination referents, partners, relocation and the Angel Academy: people on the ground who know the life you are moving to.",
    offers: ["Angels", "Referents", "Partners", "Relocation", "Angel Academy"],
    href: PILLAR_ROUTES.humanCapital,
    logo: { src: "/images/pillars/logo-human-capital.png", w: 881, h: 92 },
    icon: "/images/icons/12-humain.webp",
    image: "/images/pillars/human-capital.webp",
    tone: "green",
  },
];

export const pillarBySlug = (slug: PillarSlug) => PILLARS.find((p) => p.slug === slug)!;

/** Person → Lifestyle → Destination → Property. */
export const FOUR_CIRCLES = [
  { title: "Person", text: "Who you are, your family, your assets and your horizon.", icon: "/images/icons/13-personne.webp" },
  { title: "Lifestyle", text: "How you want to live: climate, pace, community, health.", icon: "/images/icons/14-mode-de-vie.webp" },
  { title: "Destination", text: "The place that fits that life, checked on the ground.", icon: "/images/icons/15-destination.webp" },
  { title: "Property", text: "Only then, the home or investment that serves it.", icon: "/images/icons/16-bien.webp" },
];

export type JourneyStep = {
  n: string;
  title: string;
  result: string;
  detail: string;
  pillars: PillarSlug[];
  icon: string;
  link?: { label: string; href: string };
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    n: "01",
    title: "Understand",
    result: "Your situation, assets, family, constraints and horizon.",
    detail: "A first conversation about you, before any property. We listen and write down what matters.",
    pillars: ["human-capital"],
    icon: "/images/icons/01-comprendre.webp",
  },
  {
    n: "02",
    title: "Qualify",
    result: "A coherent project, a budget, its maturity and the next decision.",
    detail: "We turn an idea into a project you can act on, with a clear next step.",
    pillars: ["human-capital", "real-estate"],
    icon: "/images/icons/02-qualifier.webp",
  },
  {
    n: "03",
    title: "Explore",
    result: "Destinations, living conditions and useful partners.",
    detail: "Angels share daily life on the ground; our tools compare destinations and their property laws.",
    pillars: ["human-capital", "digital"],
    icon: "/images/icons/03-explorer.webp",
    link: { label: "Explore destinations", href: PILLAR_ROUTES.destinations },
  },
  {
    n: "04",
    title: "Structure",
    result: "Sell, keep, rent or reorganise your Swiss property.",
    detail: "Your current property is compared across six options before anything is decided.",
    pillars: ["real-estate"],
    icon: "/images/icons/04-structurer.webp",
    link: { label: "Compare your property options", href: PILLAR_ROUTES.propertyOptions },
  },
  {
    n: "05",
    title: "Search",
    result: "A selection of properties and authorised requests to partner agencies.",
    detail: "We search and publish your request only within the limits you approve.",
    pillars: ["real-estate", "digital"],
    icon: "/images/icons/05-rechercher.webp",
  },
  {
    n: "06",
    title: "Verify",
    result: "Documents, competent professionals and open points.",
    detail: "Each check keeps a source, a date, an author and a conclusion. Open points stay visible.",
    pillars: ["real-estate"],
    icon: "/images/icons/06-verifier.webp",
  },
  {
    n: "07",
    title: "Deliver",
    result: "Offer, financing, contracts and closing.",
    detail: "We coordinate notaries, lawyers, lenders and agencies until the keys are handed over.",
    pillars: ["real-estate"],
    icon: "/images/icons/07-realiser.webp",
  },
  {
    n: "08",
    title: "Settle in",
    result: "Logistics, orientation and first local steps.",
    detail: "An Angel helps you find your feet: neighbourhood, approved contacts, first formalities.",
    pillars: ["human-capital"],
    icon: "/images/icons/08-installer.webp",
    link: { label: "Meet the Angels", href: PILLAR_ROUTES.angels },
  },
  {
    n: "09",
    title: "Follow up",
    result: "Your feedback, after-sale care and new services.",
    detail: "We stay in touch after you move, because a new life raises new questions.",
    pillars: ["real-estate", "digital", "human-capital"],
    icon: "/images/icons/09-suivre.webp",
  },
];

/** Sub-navigation shared by the pillar pages. */
export const PILLAR_NAV = [
  { label: "2Morrow 360°", href: PILLAR_ROUTES.hub },
  { label: "Real Estate", href: PILLAR_ROUTES.realEstate },
  { label: "Digital", href: PILLAR_ROUTES.digital },
  { label: "Human Capital", href: PILLAR_ROUTES.humanCapital },
  { label: "Angels", href: PILLAR_ROUTES.angels },
  { label: "Your journey", href: PILLAR_ROUTES.journey },
];

export const VALUES = ["Quality", "Precision", "Confidentiality", "Reliability", "Responsibility", "Trust"];
