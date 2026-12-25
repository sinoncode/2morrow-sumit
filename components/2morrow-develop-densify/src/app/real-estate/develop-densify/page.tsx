import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { DevelopDensifyPage } from "@/components/develop-densify/DevelopDensifyPage";
import "@/styles/option-page.css";
import "@/styles/develop-densify.css";

export const metadata: Metadata = {
  title: { absolute: "Develop or Densify Your Property: Unlock Its Potential – 2Morrow Real Estate" },
  description:
    "Extension, conversion, additional unit or redevelopment: estimate your plot's unused building rights and verify its potential with 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/develop-densify" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <DevelopDensifyPage />
      <Footer />
    </div>
  );
}
