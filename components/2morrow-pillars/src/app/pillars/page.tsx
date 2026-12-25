import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PillarsHubPage } from "@/components/pillars/PillarsHubPage";
import "@/styles/option-page.css";
import "@/styles/pillars.css";

export const metadata: Metadata = {
  title: { absolute: "2Morrow 360°: Real Estate, Digital, Human Capital – 2Morrow" },
  description: "One company, three pillars: real estate expertise, digital tools and a local human presence around your life project. Born in Switzerland, built for the world.",
  alternates: { canonical: "/pillars" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="À propos" />
      <PillarsHubPage />
      <Footer />
    </div>
  );
}
