"use client";

import { motion } from "framer-motion";
import { MapPin, Quote, Building2, ArrowRight } from "lucide-react";
import AngelImage from "@/public/images/angel/agents_2morrow.png";

interface Advisor {
  location: string;
  languages: string[];
  quote: string;
}

interface LocalInsightProps {
  advisor: Advisor;
  onContact: () => void;
}

export default function LocalInsight({
  advisor,
  onContact,
}: LocalInsightProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl bg-white p-6 shadow-sm"
    >
      <h3 className="mb-2 text-xl font-bold text-gray-900">
        Local insight
      </h3>

      <p className="mb-6 text-sm text-gray-600">
        Get local property guidance from the 2morrow team.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Agency information */}
        <div className="flex gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-sky-50">
            <img src={AngelImage.src} alt="2morrow Agency" className="h-full w-full object-cover" />
          </div>

          <div className="min-w-0">
            <h4 className="font-bold text-gray-900">
              2morrow Agency
            </h4>

            <p className="mt-1 text-sm font-medium text-sky-600">
              Property Advisory Team
            </p>

            <p className="mt-2 flex items-start gap-1.5 text-sm text-gray-600">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
              <span>{advisor.location}</span>
            </p>

            <div className="mt-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Local languages
              </p>

              <div className="flex flex-wrap gap-2">
                {advisor.languages.map((language) => (
                  <span
                    key={language}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Local insight quote */}
        <div className="relative rounded-xl bg-sky-50 p-6">
          <Quote className="absolute left-4 top-4 h-7 w-7 text-sky-300" />

          <p className="relative z-10 mt-5 text-sm italic leading-relaxed text-gray-700">
            &ldquo;{advisor.quote}&rdquo;
          </p>
        </div>
      </div>

      {/* Contact agency */}
      <div className="mt-6 border-t border-gray-100 pt-5">
        <motion.button
          type="button"
          onClick={onContact}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 sm:w-auto"
        >
          Contact Agency
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}