"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";
import { hplData } from "@/data/hplData";
import { Reveal } from "./Reveal";

export function AnnouncementsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="announcements"
      className="bg-white dark:bg-[#0F1014] py-14 md:py-20 text-[#0B0B0D] dark:text-white transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200 dark:border-white/10 pt-14 md:pt-16">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
                {hplData.announcements.title}
              </h2>
              <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                {hplData.announcements.subtitle}
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 dark:border-white/12 px-3.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300">
              <Bell className="h-3.5 w-3.5" />
              Season Updates
            </span>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {hplData.announcements.items.map((item, idx) => {
              const isExpanded = expandedId === item.id;
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    onClick={() =>
                      setExpandedId((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`flex h-full flex-col justify-between rounded-[24px] border p-6 cursor-pointer transition-colors ${
                      item.pinned
                        ? "border-[#0B0B0D] dark:border-[#C8F26B]/40 bg-[#0B0B0D] dark:bg-[#1C1E26] text-white"
                        : "border-neutral-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#17181E] text-[#0B0B0D] dark:text-white"
                    } ${isExpanded ? "ring-2 ring-[#C8F26B]" : ""}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            item.pinned
                              ? "bg-[#C8F26B] text-[#0B0B0D]"
                              : "bg-white dark:bg-[#121318] text-[#0B0B0D] dark:text-white border border-neutral-200 dark:border-white/15"
                          }`}
                        >
                          {item.category}
                        </span>
                        <time
                          className={`text-[11px] font-medium ${
                            item.pinned ? "text-white/60" : "text-neutral-400 dark:text-neutral-500"
                          }`}
                        >
                          {item.date}
                        </time>
                      </div>
                      <h3 className="mt-4 text-lg font-semibold leading-snug">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2 text-xs sm:text-[13px] leading-relaxed ${
                          item.pinned ? "text-white/75" : "text-neutral-500 dark:text-neutral-400"
                        }`}
                      >
                        {item.summary}
                      </p>
                    </div>

                    {item.href && (
                      <div className="mt-5 pt-3 border-t border-neutral-200/70 dark:border-white/10">
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#C8F26B] px-3.5 py-1.5 text-[11px] font-bold text-[#0B0B0D] transition-transform hover:scale-[1.03]"
                        >
                          {item.ctaLabel ?? "Open Link →"}
                        </a>
                      </div>
                    )}
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
