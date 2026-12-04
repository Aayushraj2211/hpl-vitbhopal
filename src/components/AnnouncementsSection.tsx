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
      className="bg-white py-14 md:py-20 text-[#0B0B0D]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200 pt-14 md:pt-16">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
                {hplData.announcements.title}
              </h2>
              <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-neutral-500">
                {hplData.announcements.subtitle}
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs font-medium text-neutral-600">
              <Bell className="h-3.5 w-3.5" />
              Season Updates
            </span>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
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
                        ? "border-[#0B0B0D] bg-[#0B0B0D] text-white"
                        : "border-neutral-200 bg-[#F8F9FA] text-[#0B0B0D]"
                    } ${isExpanded ? "ring-2 ring-[#C8F26B]" : ""}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            item.pinned
                              ? "bg-[#C8F26B] text-[#0B0B0D]"
                              : "bg-white text-[#0B0B0D] border border-neutral-200"
                          }`}
                        >
                          {item.category}
                        </span>
                        <time
                          className={`text-[11px] font-medium ${
                            item.pinned ? "text-white/60" : "text-neutral-400"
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
                          item.pinned ? "text-white/75" : "text-neutral-500"
                        }`}
                      >
                        {item.summary}
                      </p>
                    </div>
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
