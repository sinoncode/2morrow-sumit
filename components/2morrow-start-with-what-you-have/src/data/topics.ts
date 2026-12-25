/**
 * "Start with what you already have": the five roles a property can play in the owner's next chapter.
 * Hub page: /real-estate/start-with-what-you-have. Role links point to their map rows until dedicated pages are available.
 */
import type { OptionSlug } from "./propertyOptions";

export type TopicSlug = "capital" | "income" | "security" | "potential" | "flexibility";

export type Topic = {
  slug: TopicSlug;
  n: string;
  title: string;
  question: string;
  href: string;
  image: string;
  options: OptionSlug[]; // option pages that lead to this role
  tool: { href: string; label: string }; // calculator on an option page
};

export const HUB_HREF = "/real-estate/start-with-what-you-have";

export const TOPICS: Topic[] = [
  {
    slug: "capital",
    n: "01",
    title: "Capital",
    question: "Could the property release capital for your next home or life project?",
    href: `${HUB_HREF}#role-capital`,
    image: "/images/services/07-abroad-country-capital.jpg",
    options: ["sell", "refinance", "develop-densify"],
    tool: { href: "/real-estate/sell#capital", label: "Estimate my net capital" },
  },
  {
    slug: "income",
    n: "02",
    title: "Income",
    question: "Could it generate reliable income while remaining part of your assets?",
    href: `${HUB_HREF}#role-income`,
    image: "/images/services/08-abroad-country-income.jpg",
    options: ["renting-out", "renovate", "develop-densify"],
    tool: { href: "/real-estate/renting-out#income", label: "Estimate my rental income" },
  },
  {
    slug: "security",
    n: "03",
    title: "Security",
    question: "Could keeping it preserve stability or a possible return to your home country?",
    href: `${HUB_HREF}#role-security`,
    image: "/images/services/09-abroad-country-security.jpg",
    options: ["keep", "renting-out", "renovate"],
    tool: { href: "/real-estate/keep#cost", label: "Estimate the cost of keeping" },
  },
  {
    slug: "potential",
    n: "04",
    title: "Potential",
    question: "Could renovation, development or densification create additional value?",
    href: `${HUB_HREF}#role-potential`,
    image: "/images/services/05-current-country-develop-densify.jpg",
    options: ["renovate", "develop-densify", "sell"],
    tool: { href: "/real-estate/develop-densify#potential", label: "Explore my plot's potential" },
  },
  {
    slug: "flexibility",
    n: "05",
    title: "Flexibility",
    question: "Could refinancing or a different use give you more options?",
    href: `${HUB_HREF}#role-flexibility`,
    image: "/images/services/10-abroad-country-flexibility.jpg",
    options: ["refinance", "renting-out", "keep"],
    tool: { href: "/real-estate/refinance#equity", label: "Estimate my available equity" },
  },
];
