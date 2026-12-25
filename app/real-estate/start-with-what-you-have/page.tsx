import type { Metadata } from "next";
import "../[strategy]/options-theme.css";
import "../../../components/2morrow-start-with-what-you-have/src/styles/option-page.css";
import "../../../components/2morrow-start-with-what-you-have/src/styles/topic-page.css";
import "../../../components/2morrow-start-with-what-you-have/src/styles/start-with-what-you-have.css";
import { StartWithWhatYouHavePage } from "@/components/2morrow-start-with-what-you-have/src/components/start-with-what-you-have/StartWithWhatYouHavePage";

export const metadata: Metadata = {
  title: "Start with what you have",
  description:
    "Understand what role your current property can play: capital, income, security, potential or flexibility.",
};

export default function StartWithWhatYouHaveRoute() {
  return (
    <div className="property-option-theme">
      <StartWithWhatYouHavePage />
    </div>
  );
}
