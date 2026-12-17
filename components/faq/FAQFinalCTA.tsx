"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FAQFinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-900">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=2200&q=85')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/80 to-white/25" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-600">
            Still have questions?
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Still need a human answer?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700 sm:text-base">
            Sometimes a conversation makes all the difference. Tell us about
            your destination and project, and we will help you identify the
            right next step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#073d36] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0b594d]"
            >
              Contact 2morrow <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/life-project"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
            >
              Start My Request
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
