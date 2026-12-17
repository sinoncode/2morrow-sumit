"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Lightbulb,
  MapPin,
  House,
  Sprout,
} from "lucide-react";
import type { FAQCategory } from "@/data/faq";

const stages = [
  {
    title: "Dream",
    description: "Shape the idea of your next chapter.",
    question: "How do I know if now is the right time?",
    category: "getting-started",
    icon: Lightbulb,
  },
  {
    title: "Discovery",
    description: "Explore possibilities and priorities.",
    question: "Can you help me explore options?",
    category: "life-project",
    icon: Compass,
  },
  {
    title: "Destination",
    description: "Find a place that fits your plans.",
    question: "How do I compare countries?",
    category: "destinations",
    icon: MapPin,
  },
  {
    title: "Property",
    description: "Understand the property journey.",
    question: "How do I find the right property?",
    category: "properties",
    icon: House,
  },
  {
    title: "New Life",
    description: "Prepare for the next stage.",
    question: "Can I get help with local support?",
    category: "professionals",
    icon: Sprout,
  },
];

export default function FAQJourney({
  categories,
}: {
  categories: FAQCategory[];
}) {
  const findQuestion = (categoryId: string, question: string) => {
    const category = categories.find((item) => item.id === categoryId);
    return category?.questions.find(
      (item) => item.question.toLowerCase() === question.toLowerCase()
    );
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
              Questions by stage
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              From a first idea to your new life.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-500">
            Different questions at different stages. Explore common questions
            along the 2morrow journey.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const matched = findQuestion(stage.category, stage.question);
            return (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.09 }}
                className="relative"
              >
                {index < stages.length - 1 && (
                  <div className="absolute left-12 right-[-1.25rem] top-6 hidden h-px bg-slate-200 lg:block" />
                )}
                <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-800">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">
                  {stage.description}
                </p>
                <Link
                  href={`/faq?category=${stage.category}${matched ? `&question=${matched.id}` : ""}`}
                  className="mt-3 inline-flex items-start gap-2 text-xs font-medium leading-5 text-slate-700 transition hover:text-[#2780c3]"
                >
                  <span>{stage.question}</span>
                  <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
