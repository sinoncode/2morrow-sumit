import type { Metadata } from "next";
import FAQPage from "@/components/faq/FAQPage";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | 2morrow",
  description:
    "Find answers about 2morrow, international property, destinations, local support and your next life project.",
};

export default function Page() {
  return <FAQPage />;
}
