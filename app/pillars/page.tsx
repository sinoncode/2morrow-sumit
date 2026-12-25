import type { Metadata } from "next";
import { PillarsHubPage } from "@/components/2morrow-pillars/src/components/pillars/PillarsHubPage";

export const metadata: Metadata = {
  title: "Our Pillars",
  description:
    "Discover how 2Morrow Real Estate, Digital and Human Capital work together around your life project.",
};

export default function PillarsPage() {
  return (
    <div className="property-option-theme">
      <PillarsHubPage />
    </div>
  );
}
