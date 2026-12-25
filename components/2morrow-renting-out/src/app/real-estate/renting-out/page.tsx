import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RentingOutPage } from "@/components/renting-out/RentingOutPage";
import "@/styles/option-page.css";
import "@/styles/renting-out.css";

export const metadata: Metadata = {
  title: { absolute: "Renting Out Your Property: Turn It into Income – 2Morrow Real Estate" },
  description:
    "Keep your property and turn it into a source of income. Long, medium or short-term rental, net income estimate, Swiss rules and taxes, with the support of 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/renting-out" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <RentingOutPage />
      <Footer />
    </div>
  );
}
