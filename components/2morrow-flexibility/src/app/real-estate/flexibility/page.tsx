import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { FlexibilityPage } from "@/components/flexibility/FlexibilityPage";
import "@/styles/option-page.css";
import "@/styles/topic-page.css";

export const metadata: Metadata = {
  title: { absolute: "Create Flexibility with Your Property – 2Morrow Real Estate" },
  description: "Could refinancing or a different use give you more options? Equity, financing and alternative uses, with the support of 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/flexibility" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <FlexibilityPage />
      <Footer />
    </div>
  );
}
