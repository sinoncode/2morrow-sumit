"use client";

import { useState } from "react";
import FAQHero from "./FAQHero";
import FAQExplorer from "./FAQExplorer";
import FAQContactCTA from "./FAQContactCTA";
import FAQJourney from "./FAQJourney";
import FAQCommitment from "./FAQCommitment";
import FAQFinalCTA from "./FAQFinalCTA";
import { faqCategories } from "@/data/faq";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <FAQHero onSearch={setSearchQuery} />
      <FAQExplorer
        categories={faqCategories}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <FAQContactCTA />
      <FAQJourney categories={faqCategories} />
      <FAQCommitment />
      <FAQFinalCTA />
    </main>
  );
}
