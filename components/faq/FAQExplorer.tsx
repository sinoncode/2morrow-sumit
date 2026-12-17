"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import type { FAQCategory } from "@/data/faq";

export default function FAQExplorer({
  categories,
  searchQuery,
  onSearchChange,
}: {
  categories: FAQCategory[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? "");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const active = categories.find((category) => category.id === activeCategory);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryId = params.get("category");
    const questionId = params.get("question");

    if (categoryId && categories.some((category) => category.id === categoryId)) {
      setActiveCategory(categoryId);
    }

    if (questionId) {
      setOpenQuestion(questionId);
    }
  }, [categories]);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return categories;

    return categories
      .map((category) => ({
        ...category,
        questions: category.questions.filter(
          (item) =>
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query)
        ),
      }))
      .filter((category) => category.questions.length > 0);
  }, [categories, searchQuery]);

  useEffect(() => {
    if (searchQuery.trim()) {
      setActiveCategory(filteredCategories[0]?.id ?? "");
      setOpenQuestion(filteredCategories[0]?.questions[0]?.id ?? null);
    } else {
      setOpenQuestion(null);
    }
  }, [searchQuery, filteredCategories]);

  const visibleCategory = searchQuery.trim()
    ? filteredCategories.find((category) => category.id === activeCategory)
    : active;

  return (
    <section
      id="faq-explorer"
      className="scroll-mt-24 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-7 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 md:hidden">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search questions..."
            className="w-full border-0 bg-transparent text-sm outline-none focus:ring-0"
            aria-label="Filter questions"
          />
        </div>

        <div className="mb-9 flex gap-2 overflow-x-auto border-b border-slate-200 pb-2 md:justify-between md:gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setOpenQuestion(null);
                  onSearchChange("");
                }}
                className={`relative flex min-w-[118px] shrink-0 flex-col items-center gap-2 px-4 py-3 text-center text-xs transition ${
                  selected
                    ? "font-semibold text-[#2780c3]"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.title}</span>
                {selected && (
                  <motion.span
                    layoutId="faq-tab-indicator"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#2780c3]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="grid gap-8 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden md:block">
            <div className="sticky top-28 space-y-1">
              {categories.map((category) => {
                const Icon = category.icon;
                const selected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setOpenQuestion(null);
                      onSearchChange("");
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                      selected
                        ? "bg-[#edf6fb] font-semibold text-[#164e72]"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {category.title}
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-5 hidden items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 md:flex">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search a question or topic..."
                className="w-full border-0 bg-transparent text-sm outline-none focus:ring-0"
                aria-label="Search questions"
              />
            </div>

            {searchQuery.trim() ? (
              <p className="mb-4 text-sm text-slate-500">
                {filteredCategories.reduce(
                  (total, category) => total + category.questions.length,
                  0
                )}{" "}
                matching questions
              </p>
            ) : (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {visibleCategory?.title ?? "Frequently asked questions"}
              </p>
            )}

            <div className="space-y-2.5">
              {visibleCategory?.questions.map((item, index) => {
                const isOpen = openQuestion === item.id;
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.035 }}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : item.id)
                      }
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left"
                    >
                      <span className="text-sm font-semibold text-slate-800 sm:text-[15px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-7 text-slate-600">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}

              {!visibleCategory && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
                  <p className="font-semibold text-slate-800">
                    No matching questions found
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Try another search term or browse a category.
                  </p>
                  <button
                    onClick={() => onSearchChange("")}
                    className="mt-4 text-sm font-semibold text-[#2780c3] hover:underline"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
