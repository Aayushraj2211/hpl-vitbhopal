"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ActionPillButtonProps {
  label: string;
  href: string;
  variant?: "white" | "dark";
  className?: string;
}

/**
 * Pill CTA paired with a circular arrow button matching the reference UI.
 * Expands slightly, slides the arrow forward, and compresses smoothly on click.
 */
export function ActionPillButton({
  label,
  href,
  variant = "white",
  className = "",
}: ActionPillButtonProps) {
  const pillColors =
    variant === "white"
      ? "bg-white text-[#0B0B0D] hover:bg-[#C8F26B]"
      : "bg-[#0B0B0D] text-white hover:bg-[#1a1a20] dark:bg-white dark:text-[#0B0B0D] dark:hover:bg-[#C8F26B]";

  const circleColors =
    variant === "white"
      ? "bg-white text-[#0B0B0D] group-hover:bg-[#C8F26B]"
      : "bg-[#0B0B0D] text-white dark:bg-white dark:text-[#0B0B0D] dark:group-hover:bg-[#C8F26B]";

  const isExternal = href.startsWith("http");

  return (
    <motion.a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className={`group inline-flex items-center gap-1.5 cursor-pointer select-none ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold tracking-tight transition-all duration-300 group-hover:px-6 ${pillColors}`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-105 ${circleColors}`}
      >
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </motion.a>
  );
}
