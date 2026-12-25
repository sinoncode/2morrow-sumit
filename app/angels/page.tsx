import type { Metadata } from "next";
import "../real-estate/[strategy]/options-theme.css";
import "../../components/2morrow-digital/src/styles/option-page.css";
import "../../components/2morrow-digital/src/styles/pillars.css";
import { AngelsPage as UploadedAngelsPage } from "@/components/2morrow-angels/src/components/pillars/AngelsPage";

export const metadata: Metadata = {
  title: "Our Angel",
  description:
    "Discover the 2Morrow Angel network: local knowledge, destination support and a clear path to becoming an Angel.",
};

export default function AngelsRoute() {
  return (
    <div className="property-option-theme">
      <UploadedAngelsPage />
    </div>
  );
}
