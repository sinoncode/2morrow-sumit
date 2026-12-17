import {
  Compass,
  Leaf,
  Building2,
  MapPin,
  Users,
  ShieldCheck,
} from "lucide-react";

export type FAQQuestion = {
  id: string;
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string;
  title: string;
  icon: typeof Compass;
  questions: FAQQuestion[];
};

export const faqCategories: FAQCategory[] = [
  {
    id: "getting-started",
    title: "Getting started",
    icon: Compass,
    questions: [
      {
        id: "what-is-2morrow",
        question: "What is 2morrow Real Estate?",
        answer:
          "2morrow brings together life planning, destination insight, property opportunities and local support to help you make informed decisions about your next chapter.",
      },
      {
        id: "destination-first",
        question: "Do I need to know my destination before contacting you?",
        answer:
          "No. You can start with an idea or a question. We can help you explore destinations and clarify which options may fit your priorities.",
      },
      {
        id: "property-portal",
        question: "Is 2morrow a property portal?",
        answer:
          "2morrow is designed to go beyond property listings by connecting property opportunities with destination knowledge and relevant local support.",
      },
      {
        id: "compare-countries",
        question: "Can you help me compare several countries?",
        answer:
          "You can explore different destinations according to your lifestyle, preferences and property objectives. The right comparison depends on your individual circumstances.",
      },
    ],
  },
  {
    id: "life-project",
    title: "Your Life Project",
    icon: Leaf,
    questions: [
      {
        id: "life-project-meaning",
        question: "What is a Life Project?",
        answer:
          "A Life Project is a structured way to think through your next chapter abroad, including your destination, lifestyle, property requirements and practical considerations.",
      },
      {
        id: "start-life-project",
        question: "How do I start my Life Project?",
        answer:
          "Start by sharing your goals, preferences and current situation. This helps establish the information and next steps that are most relevant to you.",
      },
      {
        id: "change-plans",
        question: "Can I change my plans later?",
        answer:
          "Yes. Your plans can evolve as your circumstances, priorities and preferences change. Keep your project information up to date as decisions develop.",
      },
    ],
  },
  {
    id: "properties",
    title: "Properties",
    icon: Building2,
    questions: [
      {
        id: "find-property",
        question: "How do I find the right property?",
        answer:
          "Begin with your location, lifestyle, budget and property requirements. You can then explore relevant opportunities and request further information about individual listings.",
      },
      {
        id: "property-verification",
        question: "How are properties verified?",
        answer:
          "Verification can depend on the information and documentation available for each listing. Review the verification information shown on the property page and request clarification where needed.",
      },
      {
        id: "property-information",
        question: "Can I request more information about a property?",
        answer:
          "Yes. Use the contact option on the property details page to send an enquiry about the property.",
      },
    ],
  },
  {
    id: "destinations",
    title: "Destinations",
    icon: MapPin,
    questions: [
      {
        id: "compare-destinations",
        question: "How do I compare destinations?",
        answer:
          "Consider the lifestyle you want, your preferred location, property objectives and the practical requirements relevant to your circumstances.",
      },
      {
        id: "destination-considerations",
        question: "What should I consider before choosing a destination?",
        answer:
          "Research local living conditions, applicable residence requirements, costs, services and property considerations. For regulated matters, seek advice from qualified local professionals.",
      },
    ],
  },
  {
    id: "professionals",
    title: "Professionals & Angels",
    icon: Users,
    questions: [
      {
        id: "2morrow-angels",
        question: "Who are 2morrow Angels?",
        answer:
          "Angels are people who can share local experience and practical insight about a destination. The scope of support may vary by location and individual.",
      },
      {
        id: "professional-selection",
        question: "How are professionals selected?",
        answer:
          "Ask for details about a professional's experience, credentials, service scope and any applicable registration before engaging their services.",
      },
    ],
  },
  {
    id: "fees-privacy",
    title: "Fees, privacy & trust",
    icon: ShieldCheck,
    questions: [
      {
        id: "fees-commissions",
        question: "How are fees and commissions disclosed?",
        answer:
          "Ask for applicable fees, commissions and commercial arrangements to be explained clearly before you commit to a service or transaction.",
      },
      {
        id: "legal-tax-advice",
        question: "Does 2morrow provide legal, tax or financial advice?",
        answer:
          "Information on this website is general in nature and is not a substitute for advice from appropriately qualified legal, tax or financial professionals.",
      },
      {
        id: "privacy",
        question: "How is my personal information handled?",
        answer:
          "Please review the 2morrow privacy policy for details about how personal information is collected, used, stored and protected.",
      },
    ],
  },
];
