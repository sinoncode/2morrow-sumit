import type { Metadata } from "next";
import { RealEstatePillarPage } from "@/components/2morrow-pillar-real-estate/src/components/pillars/RealEstatePillarPage";

export const metadata: Metadata = {
  title: "Real Estate",
  description:
    "Explore 2Morrow real-estate expertise for property transactions, rental, development and international projects.",
};

export default function RealEstatePillarRoute() {
  return (
    <div className="property-option-theme">
      <RealEstatePillarPage />
    </div>
  );
}
