import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AngelsPage } from "@/components/pillars/AngelsPage";
import "@/styles/option-page.css";
import "@/styles/pillars.css";

export const metadata: Metadata = {
  title: { absolute: "2Morrow Angels: Local Guides for Your New Life – Become an Angel" },
  description: "Meet the 2Morrow Angels, people who already live in your destination, or apply to become one: role, training, levels, Client Shield and Academy.",
  alternates: { canonical: "/angels" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Angels" />
      <AngelsPage />
      <Footer />
    </div>
  );
}
