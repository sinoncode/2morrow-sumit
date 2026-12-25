import type { Metadata } from "next";
import "../real-estate/[strategy]/options-theme.css";
import "@/components/2morrow-digital/src/styles/option-page.css";
import "@/components/2morrow-digital/src/styles/pillars.css";
import { JourneyPage } from "@/components/2morrow-nextjs-your-journey/src/components/pillars/JourneyPage";

export const metadata: Metadata = {
  title: "Your Journey",
  description:
    "Follow the nine-step 2Morrow journey from your first conversation through finding a property and settling in.",
};

export default function YourJourneyPage() {
  return (
    <div className="property-option-theme">
      <JourneyPage />
    </div>
  );
}
