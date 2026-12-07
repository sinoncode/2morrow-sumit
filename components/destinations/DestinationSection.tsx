"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, MapPin } from "lucide-react";

import DestinationMap from "./DestinationMap";
import type { Destination } from "./DestinationMap";

import { destinations } from "@/types/destinations";
import "./destinationsection.css";

export default function DestinationSection() {
  const [activeDestination, setActiveDestination] =
    useState<Destination>(destinations[0]);

  return (
    <section
      id="destinations"
      className="destination-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#2780c3] uppercase">
            Explore your next destination
          </span>

          <h2 className="mt-3 text-4xl sm:text-6xl font-bold text-[#142e4f]">
            Your destination map
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto text-lg mt-4 leading-relaxed">
            Explore the places where your next chapter could begin.
            Discover each destination and get practical local insight
            to help you make a confident decision.
          </p>
        </motion.div>

        {/* Destination tabs */}
        <div className="destination-tabs">

          {destinations.map((destination) => {
            const isActive =
              activeDestination.id === destination.id;

            return (
              <button
                key={destination.id}
                type="button"
                onClick={() => setActiveDestination(destination)}
                className={`destination-tab ${
                  isActive ? "destination-tab--active" : ""
                }`}
                aria-pressed={isActive}
              >
                <MapPin size={15} />

                {destination.name}
              </button>
            );
          })}

        </div>

        {/* Map */}
        <AnimatePresence mode="wait">
          <motion.div
            key="destination-map"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <DestinationMap
              destination={activeDestination}
            />
          </motion.div>
        </AnimatePresence>

        {/* Destination information */}
        <motion.div
          key={activeDestination.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="destination-info"
        >
          <div>
            <span className="destination-info__label">
              YOUR NEXT CHAPTER
            </span>

            <h3>{activeDestination.name}</h3>

            <p>
              Discover more about living, settling and finding
              your place in {activeDestination.name}.
            </p>
          </div>

          <a
            href={activeDestination.ebook}
            download
            className="destination-download"
          >
            <Download size={17} />
            Download e-book
          </a>
        </motion.div>

      </div>
    </section>
  );
}