"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  MapPin,
  Bed,
  Bath,
  Square,
  ArrowRight,
  Shield,
} from "lucide-react";

interface Property {
  id: number;
  title: string;
  location?: string;
  price?: number;
  currency?: string;
  area?: number;
  bedrooms?: number;
  bathrooms?: number;
  image?: string;
  verified?: boolean;
}

interface SimilarPropertiesProps {
  properties: Property[];
  locationLabel?: string;
  isLoading?: boolean;
}

const formatPrice = (price?: number, currency = "EUR") => {
  if (!price || price <= 0) return null;

  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    return null;
  }
};

export default function SimilarProperties({
  properties,
  locationLabel,
  isLoading = false,
}: SimilarPropertiesProps) {
  if (!isLoading && properties.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl bg-white p-5 shadow-sm sm:p-6"
    >
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xl font-bold text-gray-900">
            Similar properties
            {locationLabel ? ` in ${locationLabel}` : ""}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Explore other properties that may interest you.
          </p>
        </div>

        <Link
          href="/properties"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
        >
          View all properties
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Loading */}
      {isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="animate-pulse overflow-hidden rounded-xl border border-gray-100"
            >
              <div className="h-48 bg-gray-200" />
              <div className="space-y-3 p-4">
                <div className="h-5 w-1/2 rounded bg-gray-200" />
                <div className="h-4 w-3/4 rounded bg-gray-200" />
                <div className="h-4 w-full rounded bg-gray-200" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => {
            const price = formatPrice(property.price, property.currency);

            const features = [
              property.area && property.area > 0
                ? {
                    icon: Square,
                    label: `${property.area} m²`,
                  }
                : null,

              property.bedrooms && property.bedrooms > 0
                ? {
                    icon: Bed,
                    label: `${property.bedrooms} Beds`,
                  }
                : null,

              property.bathrooms && property.bathrooms > 0
                ? {
                    icon: Bath,
                    label: `${property.bathrooms} Baths`,
                  }
                : null,
            ].filter(Boolean) as {
              icon: typeof Square;
              label: string;
            }[];

            return (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg"
              >
                <Link href={`/property-details?id=${property.id}`}>
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={property.image || "/images/property-sample.jpg"}
                      alt={property.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {property.verified && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
                        <Shield className="h-3.5 w-3.5" />
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {price && (
                      <p className="mb-2 text-xl font-bold text-gray-900">
                        {price}
                      </p>
                    )}

                    <h4 className="mb-2 line-clamp-1 font-semibold text-gray-900 transition-colors group-hover:text-sky-600">
                      {property.title}
                    </h4>

                    {property.location && (
                      <p className="mb-4 flex items-start gap-1.5 text-sm text-gray-500">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                        <span className="line-clamp-1">
                          {property.location}
                        </span>
                      </p>
                    )}

                    {features.length > 0 && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 pt-3 text-sm text-gray-600">
                        {features.map(({ icon: Icon, label }) => (
                          <span
                            key={label}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Icon className="h-4 w-4 text-gray-400" />
                            {label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.section>
  );
}