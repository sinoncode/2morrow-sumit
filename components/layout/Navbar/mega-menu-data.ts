export interface MegaMenuLink {
  id: string;
  label: string;
  href: string;
  description: string;
  image: string;
  eyebrow?: string;
  children?: MegaMenuLink[];
}

export interface MegaMenuConfig {
  heading: string;
  description: string;
  links: MegaMenuLink[];
  defaultImage: string;
  defaultTitle: string;
  defaultDescription: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  menu?: MegaMenuConfig;
}

export const navItems: NavItem[] = [
  {
    id: "properties",
    label: "Properties",
    href: "/properties",
    // menu: {
    //   heading: "Find your place",
    //   description:
    //     "Explore properties and discover the right opportunity for your next move.",
    //   defaultImage: image("properties"),
    //   defaultTitle: "Find a place to call your own",
    //   defaultDescription:
    //     "Explore carefully selected properties and new opportunities.",
    //   ctaLabel: "Explore properties",
    //   ctaHref: "/properties",
    //   links: [
    //     {
    //       id: "all-properties",
    //       label: "All properties",
    //       href: "/properties",
    //       description: "Explore our property collection.",
    //       image: image("properties"),
    //     },
    //     {
    //       id: "buy-property",
    //       label: "Buy a property",
    //       href: "/properties?type=buy",
    //       description: "Discover properties available to purchase.",
    //       image: image("buy"),
    //     },
    //     {
    //       id: "rent-property",
    //       label: "Rent a property",
    //       href: "/properties?type=rent",
    //       description: "Find a place that fits your lifestyle.",
    //       image: image("rent"),
    //     },
    //     {
    //       id: "new-projects",
    //       label: "New projects",
    //       href: "/properties?category=new-projects",
    //       description: "Explore new developments and projects.",
    //       image: image("new-projects"),
    //     },
    //   ],
    // },
  },

  {
    id: "life-project",
    label: "Your Life Project",
    href: "/life-project",
    menu: {
      heading: "Your life project",
      description:
        "Whatever your next chapter looks like, we help you move forward.",
      defaultImage: "/images/services/12-abroad-country-relocation-new-life.jpg",
      defaultTitle: "Every move begins with a vision",
      defaultDescription:
        "Discover how we can support your property journey.",
      ctaLabel: "Start your life project",
      ctaHref: "/life-project",
      links: [
        {
          id: "sell",
          label: "Sell",
          href: "/real-estate/sell",
          description: "Make your next move with confidence.",
          image: "/images/services/01-current-country-sell.jpg",
        },
        {
          id: "renting-out",
          label: "Renting Out",
          href: "/real-estate/renting-out",
          description: "Find the right approach to renting your property.",
          image: "/images/services/03-current-country-rent.jpg",
        },
        {
          id: "keeping",
          label: "Keeping",
          href: "/real-estate/keep",
          description: "Make the most of the property you already own.",
          image: "/images/services/02-current-country-keep.jpg",
        },
        {
          id: "renovating",
          label: "Renovating",
          href: "/real-estate/renovate",
          description: "Explore the possibilities for your property.",
          image: "/images/services/04-current-country-renovate.jpg",
        },
        {
          id: "developing",
          label: "Developing or Densifying",
          href: "/real-estate/develop-densify",
          description: "Unlock the potential of your real estate.",
          image: "/images/services/05-current-country-develop-densify.jpg",
        },
        {
          id: "refinancing",
          label: "Refinancing",
          href: "/real-estate/refinance",
          description: "Explore your financing possibilities.",
          image: "/images/services/06-current-country-refinance.jpg",
        },
        {
          id: "start-with-what-you-have",
          label: "Start with what you have",
          href: "/real-estate/start-with-what-you-have",
          description: "Understand what role your current property can play.",
          image: "/images/services/02-current-country-keep.jpg",
        },
      ],
    },
  },

  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    // menu: {
    //   heading: "Explore destinations",
    //   description:
    //     "Discover inspiring places and find the right location for your future.",
    //   defaultImage: image("destinations"),
    //   defaultTitle: "Discover somewhere extraordinary",
    //   defaultDescription:
    //     "Explore destinations and the lifestyle they offer.",
    //   ctaLabel: "View destinations",
    //   ctaHref: "/destinations",
    //   links: [
    //     {
    //       id: "all-destinations",
    //       label: "All destinations",
    //       href: "/destinations",
    //       description: "Explore all our destinations.",
    //       image: image("destinations"),
    //     },
    //     {
    //       id: "switzerland",
    //       label: "Switzerland",
    //       href: "/destinations",
    //       description: "Discover the Swiss lifestyle.",
    //       image: image("switzerland"),
    //     },
    //     {
    //       id: "europe",
    //       label: "Europe",
    //       href: "/destinations",
    //       description: "Explore opportunities across Europe.",
    //       image: image("europe"),
    //     },
    //     {
    //       id: "international",
    //       label: "International",
    //       href: "/destinations",
    //       description: "Look beyond borders.",
    //       image: image("international"),
    //     },
    //   ],
    // },
  },

//   {
//     id: "real-estate",
//     label: "Real Estate",
//     href: "/real-estate",
//     menu: {
//       heading: "Real estate",
//       description:
//         "Discover the expertise, people and services behind 2morrow.",
//       defaultImage: image("real-estate"),
//       defaultTitle: "A connected real estate experience",
//       defaultDescription:
//         "Explore the different dimensions of the 2morrow ecosystem.",
//       ctaLabel: "Discover real estate",
//       ctaHref: "/real-estate",
//       links: [
//         {
//           id: "real-estate-services",
//           label: "Real estate services",
//           href: "/real-estate",
//           description: "Discover our real estate approach.",
//           image: image("real-estate"),
//         },
//         {
//           id: "real-estate-opportunities",
//           label: "Our approach",
//           href: "/real-estate",
//           description: "Learn more about our expertise.",
//           image: image("real-estate-approach"),
//         },
//       ],
//     },
//   },

  {
    id: "2morrow",
    label: "2morrow",
    href: "/pillars",
    menu: {
      heading: "The 2morrow ecosystem",
      description:
        "Explore our digital expertise, human connections and angel network.",
      defaultImage: "/images/pillars/three-pillars.webp",
      defaultTitle: "People, ideas and opportunities",
      defaultDescription:
        "Discover the different parts of the 2morrow network.",
      ctaLabel: "Explore all pillars",
      ctaHref: "/pillars",
      links: [
        {
          id: "pillars",
          label: "Pillars",
          href: "/pillars",
          description: "Explore the three pillars that support one connected life project.",
          image: "/images/pillars/three-pillars.webp",
        },
        {
          id: "real-estate",
          label: "Real Estate",
          href: "/pillars/real-estate",
          description: "Real-estate expertise for every property project.",
          image: "/images/pillars/collaboration-project.webp",
        },
        {
          id: "digital",
          label: "Digital",
          href: "/pillars/digital",
          description: "Digital solutions and innovation for real estate.",
          image: "/images/pillars/digital-crystal.webp",
        },
        {
          id: "human-capital",
          label: "Human Capital",
          href: "/pillars/human-capital",
          description: "People, expertise and meaningful connections.",
          image: "/images/pillars/human-capital.webp",
        },
        {
          id: "your-journey",
          label: "Your Journey",
          href: "/your-journey",
          description: "Follow the nine steps from your first question to your next home.",
          image: "/images/pillars/swiss-couple.webp",
        },
        {
          id: "our-angels",
          label: "Our Angel",
          href: "/angels",
          description: "Meet our network and discover its opportunities.",
          image: "/images/pillars/angels-in-work.webp",
          children: [
            {
              id: "become-angel",
              label: "Become an Angel",
              href: "/angels#apply",
              description: "Become part of the 2morrow network.",
              image: "/images/pillars/agents.webp",
            },
            {
              id: "angel-academy",
              label: "Angel Academy",
              href: "/angels#academy",
              description: "Discover learning and development opportunities.",
              image: "/images/pillars/human-people.webp",
            },
          ],
        },
      ],
    },
  },

  {
    id: "articles",
    label: "Articles",
    href: "/articles",
    // menu: {
    //   heading: "Ideas and insights",
    //   description:
    //     "Explore perspectives, inspiration and knowledge from the real estate world.",
    //   defaultImage: image("articles"),
    //   defaultTitle: "Ideas that move you forward",
    //   defaultDescription: "Read the latest stories and insights from 2morrow.",
    //   ctaLabel: "Read all articles",
    //   ctaHref: "/articles",
    //   links: [
    //     {
    //       id: "all-articles",
    //       label: "All articles",
    //       href: "/articles",
    //       description: "Browse our latest publications.",
    //       image: image("articles"),
    //     },
    //     {
    //       id: "property-insights",
    //       label: "Property insights",
    //       href: "/articles",
    //       description: "Explore real estate perspectives.",
    //       image: image("property-insights"),
    //     },
    //     {
    //       id: "lifestyle",
    //       label: "Lifestyle",
    //       href: "/articles",
    //       description: "Ideas for the way you want to live.",
    //       image: image("lifestyle"),
    //     },
    //   ],
    // },
  },

  {
    id: "faqs",
    label: "FAQs",
    href: "/faq",
    // menu: {
    //   heading: "How can we help?",
    //   description:
    //     "Find answers and learn more about the 2morrow experience.",
    //   defaultImage: image("faq"),
    //   defaultTitle: "Here to make things clearer",
    //   defaultDescription: "Find useful answers to your questions.",
    //   ctaLabel: "Visit FAQs",
    //   ctaHref: "/faq",
    //   links: [
    //     {
    //       id: "general-faq",
    //       label: "General questions",
    //       href: "/faq",
    //       description: "Learn more about 2morrow.",
    //       image: image("faq"),
    //     },
    //     {
    //       id: "property-faq",
    //       label: "Property questions",
    //       href: "/faq",
    //       description: "Get answers about properties.",
    //       image: image("property-faq"),
    //     },
    //   ],
    // },
  },

  {
    id: "contact",
    label: "Contact",
    href: "/contact",
  },
];