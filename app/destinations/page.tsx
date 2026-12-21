import type { Metadata } from "next";
import { HubPage } from "@destinations/components/HubPage";
import "@destinations/app/globals.css";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Decouvrez les destinations 2morrow et choisissez la prochaine etape de votre vie.",
};

export default function DestinationsPage() {
  return (
    <div className="theme destination-standalone" data-variant="a">
      <HubPage variant="a" />
    </div>
  );
}
