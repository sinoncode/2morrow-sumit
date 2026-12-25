import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RenovatePage } from "@/components/renovate/RenovatePage";
import "@/styles/option-page.css";
import "@/styles/renovate.css";

export const metadata: Metadata = {
  title: { absolute: "Renovate Your Property: Improve Value Before Your Next Step – 2Morrow Real Estate" },
  description:
    "Renovate to improve comfort, energy performance, rental potential or market value. Estimate the net cost after subsidies and tax, and plan your next step with 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/renovate" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <RenovatePage />
      <Footer />
    </div>
  );
}
