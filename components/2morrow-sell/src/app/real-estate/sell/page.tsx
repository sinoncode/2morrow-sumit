import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SellPage } from "@/components/sell/SellPage";
import "@/styles/option-page.css";

export const metadata: Metadata = {
  title: { absolute: "Sell Your Property & Unlock Your Capital – 2Morrow Real Estate" },
  description:
    "Discover how selling your property can unlock capital, support retirement, finance a new investment or prepare your international relocation with 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/sell" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <SellPage />
      <Footer />
    </div>
  );
}
