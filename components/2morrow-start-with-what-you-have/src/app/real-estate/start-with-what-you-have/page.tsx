import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StartWithWhatYouHavePage } from "@/components/start-with-what-you-have/StartWithWhatYouHavePage";
import "@/styles/option-page.css";
import "@/styles/topic-page.css";
import "@/styles/start-with-what-you-have.css";

export const metadata: Metadata = {
  title: { absolute: "Start with What You Already Have: The Role of Your Property – 2Morrow Real Estate" },
  description:
    "Your property is more than a value on paper. Capital, income, security, potential or flexibility: understand what role it should play in your future with 2Morrow Real Estate.",
  alternates: { canonical: "/real-estate/start-with-what-you-have" },
};

export default function Page() {
  return (
    <div className="theme" data-variant="a" lang="en">
      <Header variant="a" active="Immobilier" />
      <StartWithWhatYouHavePage />
      <Footer />
    </div>
  );
}
