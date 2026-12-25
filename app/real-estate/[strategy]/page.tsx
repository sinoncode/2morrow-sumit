import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { DevelopDensifyPage } from "@/components/2morrow-develop-densify/src/components/develop-densify/DevelopDensifyPage";
import { KeepPage } from "@/components/2morrow-keeping/src/components/keep/KeepPage";
import { RefinancePage } from "@/components/2morrow-refinance/src/components/refinance/RefinancePage";
import { RenovatePage } from "@/components/2morrow-renovate/src/components/renovate/RenovatePage";
import { RentingOutPage } from "@/components/2morrow-renting-out/src/components/renting-out/RentingOutPage";
import { SellPage } from "@/components/2morrow-sell/src/components/sell/SellPage";

import "./options-theme.css";
import "@/components/2morrow-keeping/src/styles/option-page.css";
import "@/components/2morrow-develop-densify/src/styles/develop-densify.css";
import "@/components/2morrow-keeping/src/styles/keep.css";
import "@/components/2morrow-refinance/src/styles/refinance.css";
import "@/components/2morrow-renovate/src/styles/renovate.css";
import "@/components/2morrow-renting-out/src/styles/renting-out.css";
import "@/components/2morrow-start-with-what-you-have/src/styles/topic-page.css";
import "@/components/2morrow-start-with-what-you-have/src/styles/start-with-what-you-have.css";
import { StartWithWhatYouHavePage } from "@/components/2morrow-start-with-what-you-have/src/components/start-with-what-you-have/StartWithWhatYouHavePage";

const optionSlugs = [
  "sell",
  "keep",
  "renting-out",
  "renovate",
  "develop-densify",
  "refinance",
  "start-with-what-you-have",
] as const;

type OptionSlug = (typeof optionSlugs)[number];

type OptionPage = {
  Component: ComponentType;
  title: string;
  description: string;
};

const optionPages = {
  sell: {
    Component: SellPage,
    title: "Sell your property",
    description:
      "Understand your property's value, likely costs and potential net proceeds, and plan what comes next with 2Morrow.",
  },
  keep: {
    Component: KeepPage,
    title: "Keep your property",
    description:
      "Explore the cost, responsibilities and long-term possibilities of keeping your Swiss property.",
  },
  "renting-out": {
    Component: RentingOutPage,
    title: "Rent out your property",
    description:
      "Estimate rental income, compare rental approaches and understand what managing your property involves.",
  },
  renovate: {
    Component: RenovatePage,
    title: "Renovate your property",
    description:
      "Assess renovation costs, potential value and the right next step for your property.",
  },
  "develop-densify": {
    Component: DevelopDensifyPage,
    title: "Develop or densify your property",
    description:
      "Explore whether your land or property may have development, extension or densification potential.",
  },
  refinance: {
    Component: RefinancePage,
    title: "Refinance your property",
    description:
      "Estimate available equity and explore how refinancing could support your next life project.",
  },
  "start-with-what-you-have": {
    Component: StartWithWhatYouHavePage,
    title: "Start with what you have",
    description:
      "Understand what role your current property can play: capital, income, security, potential or flexibility.",
  },
} satisfies Record<OptionSlug, OptionPage>;

function isOptionSlug(slug: string): slug is OptionSlug {
  return optionSlugs.some((optionSlug) => optionSlug === slug);
}

type PageProps = {
  params: Promise<{ strategy: string }>;
};

export function generateStaticParams() {
  return optionSlugs.map((strategy) => ({ strategy }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { strategy } = await params;
  if (!isOptionSlug(strategy)) notFound();

  const { title, description } = optionPages[strategy];
  return {
    title,
    description,
    alternates: { canonical: `/real-estate/${strategy}` },
  };
}

export default async function PropertyStrategyPage({ params }: PageProps) {
  const { strategy } = await params;
  if (!isOptionSlug(strategy)) notFound();

  const Page = optionPages[strategy].Component;
  return (
    <div className="property-option-theme">
      <Page />
    </div>
  );
}
