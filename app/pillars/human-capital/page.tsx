import type { Metadata } from "next";
import { HumanCapitalPage } from "@/components/2morrow-human-capital/src/components/pillars/HumanCapitalPage";

export const metadata: Metadata = {
  title: "Human Capital",
  description:
    "Meet the people behind 2Morrow: Angels, local experts, destination support and the Angel Academy.",
};

export default function HumanCapitalPillarPage() {
  return (
    <div className="property-option-theme">
      <HumanCapitalPage />
    </div>
  );
}
