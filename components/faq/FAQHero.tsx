"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";

export default function FAQHero({
  onSearch,
}: {
  onSearch: (value: string) => void;
}) {
  const [value, setValue] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(value.trim());
    document.getElementById("faq-explorer")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-[#eaf6fc] sm:min-h-[500px]">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=85')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#eff9ff]/95 via-[#eff9ff]/85 to-[#eff9ff]/15" />
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-white/70 sm:h-[30rem] sm:w-[30rem]" />

      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.24em] text-slate-600">
            Questions before decisions
          </p>
          <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
            Clear answers for your next chapter.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-700 sm:text-base">
            Explore practical answers about 2morrow, international property,
            destinations, local support and the decisions that shape a life
            abroad.
          </p>

          <form
            onSubmit={submit}
            className="mt-8 flex max-w-xl items-center rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_12px_35px_rgba(25,65,90,0.10)] transition focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-100"
          >
            <Search className="ml-3 h-4 w-4 shrink-0 text-slate-400" />
            <input
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder="Search a question..."
              aria-label="Search frequently asked questions"
              className="min-w-0 flex-1 border-0 bg-transparent px-3 py-3 text-sm text-slate-800 outline-none ring-0 placeholder:text-slate-400 focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2780c3] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#1c669f] sm:px-5"
            >
              Ask 2morrow <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
