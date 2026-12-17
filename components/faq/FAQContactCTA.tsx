"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FAQContactCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-sky-100">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2000&q=85')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#eaf8ff]/95 via-[#eaf8ff]/78 to-[#eaf8ff]/15" />
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between md:py-20 lg:px-12">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-600">
            Start with your situation
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Not sure which question to ask?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-700">
            Tell us where you are today and what you are considering. We will
            help you find the right information and next step.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href="/life-project"
            className="inline-flex items-center gap-2 rounded-lg bg-[#21a879] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#168c64]"
          >
            Start Your Life Project <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-white/80 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
          >
            Contact 2morrow
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
