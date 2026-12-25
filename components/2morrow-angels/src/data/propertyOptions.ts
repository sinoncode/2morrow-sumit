/**
 * The six property strategies. One page per option, all built on the same template
 * (src/components/options/*). Pages not built yet point to their planned URL.
 */
export type OptionSlug = "sell" | "keep" | "renting-out" | "renovate" | "develop-densify" | "refinance";

export type PropertyOption = {
  slug: OptionSlug;
  n: string;
  title: string;
  tagline: string;
  href: string;
  image: string;
  built: boolean;
};

export const PROPERTY_OPTIONS: PropertyOption[] = [
  { slug: "sell", n: "01", title: "Sell", tagline: "Release capital", href: "/real-estate/sell", image: "/images/services/01-current-country-sell.jpg", built: true },
  { slug: "keep", n: "02", title: "Keep", tagline: "Preserve ownership", href: "/real-estate/keep", image: "/images/services/02-current-country-keep.jpg", built: true },
  { slug: "renting-out", n: "03", title: "Renting out", tagline: "Generate income", href: "/real-estate/renting-out", image: "/images/services/03-current-country-rent.jpg", built: true },
  { slug: "renovate", n: "04", title: "Renovate", tagline: "Improve value", href: "/real-estate/renovate", image: "/images/services/04-current-country-renovate.jpg", built: true },
  { slug: "develop-densify", n: "05", title: "Develop or densify", tagline: "Unlock potential", href: "/real-estate/develop-densify", image: "/images/services/05-current-country-develop-densify.jpg", built: true },
  { slug: "refinance", n: "06", title: "Refinance", tagline: "Access equity", href: "/real-estate/refinance", image: "/images/services/06-current-country-refinance.jpg", built: true },
];

/** Shared links of the option pages (to connect to the existing site). */
export const OPTION_LINKS = {
  compareOptions: "/real-estate#options",
  destinations: "/destinations",
  lifeProject: "/projet-de-vie",
};
