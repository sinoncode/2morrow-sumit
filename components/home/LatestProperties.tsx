"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import PropertyCard from "@/components/properties/PropertyCard";
import { mapApiProperty, type ApiProperty, type Property } from "@/lib/property-listing";

interface LatestPropertiesProps {
  limit?: number;
}

export default function LatestProperties({ limit = 4 }: LatestPropertiesProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    fetch("/api/properties", { cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) {
          throw new Error(payload.error || "Properties could not be loaded.");
        }
        if (!Array.isArray(payload)) {
          throw new Error("The properties API returned an invalid response.");
        }
        return payload as ApiProperty[];
      })
      .then((items) => {
        if (active) {
          setProperties(items.map(mapApiProperty));
          setLoadError("");
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(error instanceof Error ? error.message : "Properties could not be loaded.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retry]);

  const visibleProperties = properties.slice(0, Math.max(0, Math.floor(limit)));

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="latest-properties-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 text-center sm:mb-12"
        >
          <h2 id="latest-properties-heading" className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Latest <span className="text-sky-500">properties</span>
          </h2>
          <p className="text-gray-600">
            Explore properties currently listed with 2morrow.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading latest properties">
            {Array.from({ length: Math.min(Math.max(0, limit), 4) }, (_, index) => (
              <div key={index} className="h-[430px] animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="h-48 bg-gray-200" />
                <div className="space-y-4 p-4">
                  <div className="h-5 w-3/4 rounded bg-gray-200" />
                  <div className="h-4 w-1/2 rounded bg-gray-200" />
                  <div className="h-8 w-1/3 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-10 text-center" role="alert">
            <h3 className="font-bold text-red-900">We couldn&apos;t load the properties</h3>
            <p className="mt-2 text-sm text-red-700">{loadError}</p>
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setRetry((current) => current + 1);
              }}
              className="mt-4 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              Try again
            </button>
          </div>
        ) : visibleProperties.length === 0 ? (
          <p className="rounded-2xl bg-gray-50 px-6 py-10 text-center text-gray-600">
            No properties are available right now.
          </p>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid gap-6 sm:grid-cols-3 lg:grid-cols-3"
          >
            {visibleProperties.map((property, index) => (
              <motion.div
                key={property.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <PropertyCard
                  property={property}
                  index={index}
                  isFavorite={favorites.includes(property.id)}
                  onToggleFavorite={() => {
                    setFavorites((current) =>
                      current.includes(property.id)
                        ? current.filter((id) => id !== property.id)
                        : [...current, property.id]
                    );
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/properties"
            className="inline-flex items-center rounded-full border border-sky-500 px-6 py-3 font-semibold text-sky-600 transition-colors hover:bg-sky-500 hover:text-white"
          >
            Explore all properties
          </Link>
        </div>
      </div>
    </section>
  );
}
