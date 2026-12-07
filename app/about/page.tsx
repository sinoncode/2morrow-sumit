import type { Metadata } from "next";
import AboutUsPage from "@/components/about/page";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Learn about 2morrow, our values and how we help people make informed decisions about their next chapter.",
};

export default function AboutPage() {
  return <AboutUsPage />;
}
