"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";

import { navItems } from "./mega-menu-data";
import type { MegaMenuLink } from "./mega-menu-data";

interface MobileMegaMenuProps {
  onClose: () => void;
}

export default function MobileMegaMenu({
  onClose,
}: MobileMegaMenuProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setExpandedItems((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const renderChildren = (
    items: MegaMenuLink[],
    level = 1
  ): React.ReactNode =>
    items.map((item) => {
      const hasChildren = Boolean(item.children?.length);
      const isExpanded = expandedItems.includes(item.id);

      return (
        <div key={item.id}>
          <div
            className={`flex items-center gap-2 rounded-xl ${
              level > 1 ? "bg-gray-50" : ""
            }`}
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3"
            >
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <span className="block text-sm font-semibold text-[#172838]">
                  {item.label}
                </span>

                <span className="mt-1 block text-xs leading-5 text-gray-500">
                  {item.description}
                </span>
              </div>
            </Link>

            {hasChildren && (
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                aria-expanded={isExpanded}
                className="mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-white hover:text-[#2780C3]"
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
              <ArrowUpRight className="mr-3 h-4 w-4 shrink-0 text-gray-400" />
            )}
          </div>

          <AnimatePresence initial={false}>
            {hasChildren && isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="ml-5 mt-2 space-y-2 border-l border-[#2780C3]/20 py-1 pl-3">
                  {renderChildren(item.children!, level + 1)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });

  return (
    <div className="space-y-1">
      {navItems.map((item) => {
        const hasMenu = Boolean(item.menu);
        const isExpanded = expandedItems.includes(item.id);

        return (
          <div
            key={item.id}
            className="border-b border-gray-100 last:border-0"
          >
            <div className="flex items-center gap-2">
              <Link
                href={item.href}
                onClick={onClose}
                className="flex-1 py-4 text-[15px] font-semibold text-[#172838] transition-colors hover:text-[#2780C3]"
              >
                {item.label}
              </Link>

              {hasMenu && (
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                  aria-expanded={isExpanded}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 hover:bg-[#2780C3]/10 hover:text-[#2780C3]"
                >
                  <motion.span
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {hasMenu && isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2 pb-4">
                    <div className="rounded-xl bg-[#F5FAFD] p-3">
                      <p className="text-xs leading-5 text-gray-500">
                        {item.menu?.description}
                      </p>
                    </div>

                    {renderChildren(item.menu!.links)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}