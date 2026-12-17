"use client";

import { motion } from "framer-motion";
import { Info } from "lucide-react";

interface TechnicalDetailsProps {
  details: {
    propertyType?: string | null;
    propertyReference?: string | null;
    interiorLivingArea?: string | null;
    floor?: string | null;
    yearOfConstruction?: string | null;
    currentCondition?: string | null;
    orientation?: string | null;
    heating?: string | null;
    cooling?: string | null;
    energyRating?: string | null;
    parking?: string | null;
    storage?: string | null;
    furnished?: string | null;
    availability?: string | null;
  };
}

const formatLabel = (key: string) => {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
};

export default function TechnicalDetails({
  details,
}: TechnicalDetailsProps) {
 const entries = Object.entries(details).filter(([, value]) => {
  if (value === null || value === undefined) return false;

  const normalizedValue = String(value).trim().toLowerCase();

  const unavailableValues = [
    "",
    "to be confirmed",
    "tbc",
    "to be decided",
    "not available",
    "not specified",
    "n/a",
    "na",
    "none",
    "null",
    "undefined",
    "-",
    "--",
  ];

  return !unavailableValues.includes(normalizedValue);
});

  // Hide the entire section if no technical details are available.
  if (entries.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl bg-white p-6 shadow-sm"
    >
      <motion.h3
  className="mb-4 w-fit bg-clip-text text-xl font-bold text-transparent"
  style={{
    backgroundImage:
      "linear-gradient(90deg, #2780c3, #51a898, #2780c3, #51a898)",
    backgroundSize: "200% auto",
  }}
  animate={{
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "linear",
  }}
>
  Technical details
</motion.h3>
      <div className="space-y-3">
        {entries.map(([key, value], index) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
            className="flex items-center justify-between gap-4 border-b border-gray-100 py-2 last:border-0"
          >
            <span className="text-sm capitalize text-gray-600">
              {formatLabel(key)}
            </span>

            <span className="flex items-center gap-2 text-right text-sm font-medium text-gray-900">
              {value}

              {key === "energyRating" && (
                <Info className="h-4 w-4 shrink-0 cursor-help text-gray-400" />
              )}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}