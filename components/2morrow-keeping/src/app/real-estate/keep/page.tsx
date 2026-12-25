import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { KeepPage } from "@/components/keep/KeepPage";
import "@/styles/option-page.css";
import "@/styles/keep.css";

export const metadata: Metadata = {
  title: { absolute: "Keep Your Property: A Home Base While Your Life Evolves – 2Morrow Real Estate" },
  description:
    "Keeping your property in Switzerland while you live elsewhere? Understand the true cost of keeping, the responsibilities involved and the alternatives, with the support of 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/keep" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <KeepPage />
      <Footer />
    </div>
  );
}
