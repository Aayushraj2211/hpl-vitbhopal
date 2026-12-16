"use client";

import { motion } from "framer-motion";
import type { SportCategory } from "@/data/sportsPickerData";

export type CategoryFilter = "ALL" | "SPORTS" | "ESPORTS" | "EVENT";

const CATEGORIES: { key: CategoryFilter; label: string; match?: SportCategory }[] = [
  { key: "ALL", label: "ALL" },
  { key: "SPORTS", label: "SPORTS", match: "Sports" },
  { key: "ESPORTS", label: "ESPORTS", match: "Esports" },
  { key: "EVENT", label: "EVENT", match: "Event" },
];

interface CategoryMenuProps {
  active: CategoryFilter;
  onSelect: (category: CategoryFilter) => void;
}

export function CategoryMenu({ active, onSelect }: CategoryMenuProps) {
  return (
    <nav
      aria-label="Filter sports by category"
      className="flex flex-row flex-wrap gap-1.5 sm:gap-3 md:flex-col md:gap-2.5"
    >
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.key;
        return (
          <button
            key={cat.key}
            type="button"
            onClick={() => onSelect(cat.key)}
            aria-pressed={isActive}
            className={`group relative flex items-center gap-2 md:gap-2.5 text-left text-[11px] font-bold uppercase tracking-[0.14em] md:tracking-[0.2em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent rounded px-1.5 py-1 ${
              isActive ? "text-lime-accent" : "text-white/45 hover:text-white/85"
            }`}
          >
            <span className="relative flex h-3 w-1.5 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="sportsPickerCategoryIndicator"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="h-3 w-1 rounded-full bg-lime-accent"
                />
              )}
            </span>
            <span>{cat.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
