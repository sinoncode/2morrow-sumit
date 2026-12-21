import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import { VariantShell } from "@/components/VariantShell";

export const metadata: Metadata = { title: "Destinations" };

export default function Page() {
  return (
    <VariantShell variant="a">
      <HubPage variant="a" />
    </VariantShell>
  );
}
