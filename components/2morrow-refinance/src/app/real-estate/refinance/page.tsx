import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RefinancePage } from "@/components/refinance/RefinancePage";
import "@/styles/option-page.css";
import "@/styles/refinance.css";

export const metadata: Metadata = {
  title: { absolute: "Refinance Your Property: Access Your Equity – 2Morrow Real Estate" },
  description:
    "Restructure your mortgage, release equity or adapt your financing to retirement or a move abroad. Estimate your available equity and affordability with 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/refinance" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <RefinancePage />
      <Footer />
    </div>
  );
}
