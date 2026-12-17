"use client";

import { motion } from "framer-motion";
import { FileCheck2, Users, Handshake, ShieldCheck } from "lucide-react";

const commitments = [
  {
    title: "Verified information",
    description:
      "Clear information and relevant local insight to support informed decisions.",
    icon: FileCheck2,
  },
  {
    title: "Qualified expertise",
    description:
      "Access to relevant professionals and people with local experience.",
    icon: Users,
  },
  {
    title: "Transparent interests",
    description:
      "Clear roles, transparent fees and open communication.",
    icon: Handshake,
  },
  {
    title: "Privacy by design",
    description:
      "Personal information handled with care and respect.",
    icon: ShieldCheck,
  },
];

export default function FAQCommitment() {
  return (
    <section className="relative isolate overflow-hidden bg-[#eaf6fb] py-16 sm:py-20">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-35"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=80')",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f1faff]/95 via-[#eef9ff]/90 to-[#eaf6fb]/75" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
              Our commitment
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Answers you can rely on.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            We aim to combine international perspective with local knowledge
            and clear communication throughout your journey.
          </p>
        </div>

        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {commitments.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-white bg-white/70 text-[#164e72] shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
