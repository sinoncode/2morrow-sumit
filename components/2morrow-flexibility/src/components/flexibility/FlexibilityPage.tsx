import { TopicPage, type TopicContent } from "@/components/topics/TopicPage";

const CONTENT: TopicContent = {
  slug: "flexibility",
  heroTitle: (
    <>
      Could refinancing or a different use <em>give you more options?</em>
    </>
  ),
  heroStrong: "Not every decision has to be final. Some keep doors open.",
  heroText: [
    "Between selling and keeping everything as it is, there are intermediate paths. Refinancing can free part of the equity; a different use, such as renting, can change what the property does for you.",
    "Flexibility has conditions: lender criteria, affordability, residency and tax. We help you see which options are really available.",
  ],
  heroAlt: "Wooden signposts on a path above a village and the sea",
  ctaLabel: "Talk to 2Morrow about flexibility",
  gainsLead: "Options that keep your future open.",
  gainsIntro: "Flexibility means being able to adapt when your plans change, without having to start from zero.",
  gains: [
    { title: "Access to equity", text: "Free part of the value of your property without selling it." },
    { title: "A financing that fits", text: "Adapt the mortgage to retirement, a move abroad or a change of income." },
    { title: "A different use", text: "Turn a main home into a rental, a family home or a second base." },
    { title: "Decisions in stages", text: "Rent first, sell later; refinance now, decide in a few years." },
  ],
  routesLead: "Three ways to gain room to manoeuvre.",
  routesIntro: "Flexibility often comes from combining options rather than choosing only one.",
  routes: [
    { option: "refinance", text: "Restructure the mortgage or release part of the equity, within lender limits." },
    { option: "renting-out", text: "Change the use of the property and create income while you decide." },
    { option: "keep", text: "Keep the property as a base and leave every option open for later." },
  ],
  questionsLead: "What decides how much flexibility you have.",
  questions: [
    ["How much equity could you access?", "It depends on the lending value, your income and the lender's rules."],
    ["When does your mortgage expire?", "Renewal dates and prepayment penalties shape what is possible and when."],
    ["Will your income change?", "Retirement or a move abroad can change how much a lender will finance."],
    ["How exposed are you to interest rates?", "A rate increase at renewal can reduce your room to manoeuvre."],
    ["Could another use suit you better?", "Renting, family use or a second base can each change the picture."],
    ["What would you do if your plans changed again?", "Good flexibility keeps the next decision possible."],
  ],
  supportLead: "More options, with a clear view of each one.",
  supportIntro: "We help you understand which flexible paths are really open to you, and what each would cost and allow.",
  support: [
    ["Review your financing", "Mortgage structure, dates, conditions and the indicative value of the property."],
    ["Estimate your equity", "What could be released and whether it passes the lender's affordability test."],
    ["Explore other uses", "Renting, family use or a second base, with their income and costs."],
    ["Compare the scenarios", "Refinance, rent, keep or sell, side by side."],
    ["Connect you with specialists", "Mortgage advisers and lenders used to owners in transition."],
  ],
  supportLine: "2Morrow can support you in creating financial flexibility with your property, and in keeping your options open as your life evolves.",
  bridgeImage: "/images/services/11-abroad-country-buy-rent-safely.jpg",
  bridgeTitle: "Keep your home. Open a new door.",
  bridgeLead: "Your property can support a project abroad without being sold.",
  bridgeText: [
    "Some owners use part of their equity, or the income from a rental, to buy or rent abroad while keeping their Swiss property.",
    "We help you weigh these options and find the destination and property that fit your plans.",
  ],
  bridgeTagline: "One property. Two horizons.",
  faq: [
    ["Can I take money out of my property without selling it?", "Often, if the property value and your income allow it. A home you live in can usually be financed up to 80% of its value, provided the affordability test is met."],
    ["Does living abroad change my options?", "It can. Some lenders lower the maximum financing or ask for more amortisation for owners living abroad."],
    ["Can I rent my home and sell it later?", "Yes. Renting can be a transition, but the lease and tenancy law affect when and how you can sell."],
    ["How do I know which option gives me the most flexibility?", "By comparing them with your own figures and plans. That is exactly what our review does."],
  ],
  goals: [
    "Understand my available equity",
    "Review my mortgage",
    "Change the use of my property",
    "Compare refinancing, renting and selling",
    "Finance a project abroad",
    "Discuss my options with an expert",
  ],
  formLead: "Let's see which options are open to you.",
  formText: "Tell us about your property, your financing and your plans. We will give you a first view of the flexible paths available.",
  confirmText: "We have received your request. A 2Morrow advisor will contact you within two working days to discuss your property, your financing and your options.",
};

export function FlexibilityPage() {
  return <TopicPage c={CONTENT} />;
}
