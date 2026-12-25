import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JourneyPage } from "@/components/pillars/JourneyPage";
import "@/styles/option-page.css";
import "@/styles/pillars.css";

export const metadata: Metadata = {
  title: { absolute: "Your Journey: Nine Steps from Person to Property – 2Morrow" },
  description: "Person, lifestyle, destination, property: the nine-step 2Morrow method, with the pillar that leads each step.",
  alternates: { canonical: "/your-journey" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="À propos" />
      <JourneyPage />
      <Footer />
    </div>
  );
}
