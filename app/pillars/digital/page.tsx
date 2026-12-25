import type { Metadata } from "next";
import { DigitalPillarPage } from "@/components/2morrow-digital/src/components/pillars/DigitalPillarPage";

export const metadata: Metadata = {
  title: "Digital",
  description:
    "Discover 2Morrow Digital: ESTARIX, CRM, listings, publishing and marketing tools for real estate professionals.",
};

export default function DigitalPage() {
  return (
    <div className="property-option-theme">
      <DigitalPillarPage />
    </div>
  );
}
