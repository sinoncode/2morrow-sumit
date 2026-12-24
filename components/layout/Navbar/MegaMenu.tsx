"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

import type {
  MegaMenuConfig,
  MegaMenuLink,
} from "./mega-menu-data";

interface MegaMenuProps {
  config: MegaMenuConfig;
  onClose: () => void;
}

export default function MegaMenu({
  config,
  onClose,
}: MegaMenuProps) {
  const [activeLink, setActiveLink] = useState<MegaMenuLink | null>(null);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const featuredImage = activeLink?.image ?? config.defaultImage;
  const featuredTitle = activeLink?.label ?? config.defaultTitle;
  const featuredDescription =
    activeLink?.description ?? config.defaultDescription;

  const toggleExpanded = (id: string) => {
    setExpandedItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const activateItem = (item: MegaMenuLink) => {
    setActiveLink(item);

    if (item.children?.length) {
      setExpandedItems((current) =>
        current.includes(item.id) ? current : [...current, item.id]
      );
    }
  };

  const renderMenuItems = (
    items: MegaMenuLink[],
    level = 0
  ): React.ReactNode =>
    items.map((item, index) => {
      const isActive = activeLink?.id === item.id;
      const hasChildren = Boolean(item.children?.length);
      const isExpanded = expandedItems.includes(item.id);

      return (
        <div key={item.id} className="w-full">
          <div
            className={`group flex items-center gap-2 rounded-xl transition-all duration-200 ${
              isActive
                ? "bg-[#2780C3]/[0.07]"
                : "hover:bg-gray-50"
            }`}
            style={{ marginLeft: level > 0 ? 12 : 0 }}
          >
            <Link
              href={item.href}
              onMouseEnter={() => activateItem(item)}
              onFocus={() => activateItem(item)}
              onClick={onClose}
              className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3"
            >
              <span
                className={`text-[10px] font-semibold tracking-wider ${
                  isActive ? "text-[#2780C3]" : "text-gray-300"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0">
                <span
                  className={`block text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#2780C3]"
                      : "text-[#243342] group-hover:text-[#2780C3]"
                  }`}
                >
                  {item.label}
                </span>

                <span className="mt-1 block text-xs leading-5 text-gray-400">
                  {item.description}
                </span>
              </span>
            </Link>

            {hasChildren && (
              <button
                type="button"
                aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                aria-expanded={isExpanded}
                onMouseEnter={() => activateItem(item)}
                onClick={() => {
                  activateItem(item);
                  toggleExpanded(item.id);
                }}
                className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white hover:text-[#2780C3]"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
            )}

            {!hasChildren && (
              <ArrowUpRight
                className={`mr-3 h-4 w-4 shrink-0 transition-all ${
                  isActive
                    ? "text-[#2780C3]"
                    : "text-gray-300 group-hover:text-[#2780C3]"
                }`}
              />
            )}
          </div>

          <AnimatePresence initial={false}>
            {hasChildren && isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="ml-5 mt-1 border-l border-[#2780C3]/20 pl-3">
                  {renderMenuItems(item.children!, level + 1)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });

  return (
    <div className="relative w-full border-t border-gray-100 bg-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-8 xl:gap-12 xl:px-12">
        {/* Navigation content */}
        <div className="col-span-5 min-w-0">
          <div className="mb-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#2780C3]">
              Discover 2morrow
            </p>

            <h2 className="text-2xl font-semibold tracking-tight text-[#142333]">
              {config.heading}
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
              {config.description}
            </p>
          </div>

          <div className="max-h-[390px] space-y-1 overflow-y-auto pr-2">
            {renderMenuItems(config.links)}
          </div>
        </div>

        {/* Featured image */}
        <div className="col-span-7 min-w-0">
          <div className="relative h-[390px] overflow-hidden rounded-[22px] bg-[#edf2f5]">
            <AnimatePresence mode="wait">
              <motion.div
                key={featuredImage}
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0"
              >
                <Image
                  src={featuredImage}
                  alt={featuredTitle}
                  fill
                  priority
                  sizes="(max-width: 1280px) 55vw, 700px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#07131e]/85 via-[#07131e]/15 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 xl:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${featuredTitle}-${featuredDescription}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="mb-3 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                    {activeLink?.eyebrow ?? "The 2morrow experience"}
                  </span>

                  <h3 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-white xl:text-4xl">
                    {featuredTitle}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                    {featuredDescription}
                  </p>

                  <Link
                    href={activeLink?.href ?? config.ctaHref}
                    onClick={onClose}
                    className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#142333] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#21FA90]"
                  >
                    {activeLink
                      ? `Explore ${activeLink.label}`
                      : config.ctaLabel}

                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md">
              <ArrowRight className="h-4 w-4 -rotate-45" />
            </div>
          </div>
        </div>
      </div>

      <div className="h-[2px] bg-gradient-to-r from-[#2780C3] via-[#21FA90] to-[#2780C3]" />
    </div>
  );
}