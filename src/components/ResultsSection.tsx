"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { hplData } from "@/data/hplData";
import { Reveal } from "./Reveal";

const Phase1ResultsPanel = dynamic(
  () => import("./Phase1ResultsPanel").then((m) => m.Phase1ResultsPanel),
  { ssr: false }
);

type Tab = "standings" | "phase1";

const HOUSE_META_BY_NAME = new Map(
  hplData.housesSection.houses.map((house) => [house.name, house])
);

export function ResultsSection() {
  const [activeTab, setActiveTab] = useState<Tab>("standings");

  return (
    <section
      id="results"
      className="bg-white dark:bg-[#0F1014] py-16 md:py-20 text-[#0B0B0D] dark:text-white transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-[#0B0B0D] dark:bg-[#C8F26B] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white dark:text-[#0B0B0D]">
                {hplData.results.eyebrow}
              </span>
              {hplData.results.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-block rounded-full border border-neutral-200 dark:border-white/12 bg-[#F4F5F6] dark:bg-[#17181E] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D] dark:text-white"
                >
                  {badge}
                </span>
              ))}
            </div>
            <h2 className="font-display mt-3.5 text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
              {hplData.results.title}
            </h2>
            <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              {hplData.results.subtitle}
            </p>
          </div>

          {/* Interactive pill switch with Framer Motion sliding indicator */}
          <div
            role="tablist"
            aria-label="Results view"
            className="relative inline-flex w-fit rounded-full border border-neutral-200 dark:border-white/12 bg-[#F4F5F6] dark:bg-[#17181E] p-1"
          >
            {(
              [
                { id: "standings", label: "House Standings" },
                { id: "phase1", label: "Phase 1 Results" },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 rounded-full px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "text-white dark:text-[#0B0B0D]"
                      : "text-neutral-600 dark:text-neutral-300 hover:text-[#0B0B0D] dark:hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="resultsTabPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#0B0B0D] dark:bg-[#C8F26B] shadow-sm"
                    />
                  )}
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {activeTab === "standings" ? (
              <motion.div
                key="standings"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Mobile card list (fits cleanly with zero horizontal scroll) */}
                <div className="space-y-2.5 sm:hidden">
                  {hplData.results.houseStandings.map((row) => {
                    const isLeader = row.rank === 1;
                    const houseMeta = HOUSE_META_BY_NAME.get(row.house);
                    return (
                      <div
                        key={row.house}
                        className={`flex items-center justify-between gap-3 rounded-[20px] border px-4 py-3 ${
                          isLeader
                            ? "border-[#C8F26B] bg-[#C8F26B] text-[#0B0B0D]"
                            : "border-neutral-200 dark:border-white/10 bg-white dark:bg-[#17181E] text-[#0B0B0D] dark:text-white"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {houseMeta && (
                            <span className="flex h-10 w-[50px] shrink-0 items-center justify-center overflow-hidden">
                              <img
                                src={houseMeta.image}
                                alt={houseMeta.alt}
                                width={50}
                                height={40}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className="h-full w-auto max-w-none object-contain drop-shadow-sm"
                              />
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-[11px] font-semibold opacity-75">
                              <span>Rank {String(row.rank).padStart(2, "0")}</span>
                              {isLeader && (
                                <Trophy
                                  className="h-3.5 w-3.5 text-[#0B0B0D]"
                                  aria-label="Tournament Leader"
                                />
                              )}
                            </div>
                            <p className="truncate text-sm font-bold">
                              {row.house}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-base font-bold tabular-nums">
                          {row.points} pts
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop & tablet table */}
                <div className="hidden sm:block overflow-hidden rounded-[28px] border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#17181E] shadow-sm transition-colors">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[460px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-neutral-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#121318] text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        <th className="px-6 py-4">Rank</th>
                        <th className="px-6 py-4">River House</th>
                        <th className="px-6 py-4 text-right">Total Points</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-white/8 text-sm">
                      {hplData.results.houseStandings.map((row) => {
                        const isLeader = row.rank === 1;
                        const houseMeta = HOUSE_META_BY_NAME.get(row.house);
                        return (
                          <tr
                            key={row.house}
                            className={
                              isLeader
                                ? "bg-[#C8F26B] text-[#0B0B0D] font-semibold"
                                : "hover:bg-neutral-50 dark:hover:bg-white/[0.04] transition-colors"
                            }
                          >
                            <td className="px-6 py-3.5 tabular-nums font-medium">
                              <span className="inline-flex items-center gap-2">
                                Rank {String(row.rank).padStart(2, "0")}
                                {isLeader && (
                                  <Trophy
                                    className="h-4 w-4 text-[#0B0B0D]"
                                    aria-label="Tournament Leader"
                                  />
                                )}
                              </span>
                            </td>
                            <td className="px-6 py-2.5 font-semibold">
                              <div className="flex items-center gap-3">
                                {houseMeta && (
                                  <span className="flex h-10 w-[52px] shrink-0 items-center justify-center overflow-hidden">
                                    <img
                                      src={houseMeta.image}
                                      alt={houseMeta.alt}
                                      width={52}
                                      height={40}
                                      loading="lazy"
                                      decoding="async"
                                      draggable={false}
                                      className="h-full w-auto max-w-none object-contain drop-shadow-sm"
                                    />
                                  </span>
                                )}
                                <span>{row.house}</span>
                              </div>
                            </td>
                            <td className="px-6 py-3.5 text-right font-bold tabular-nums">
                              {row.points} pts
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  </div>
                </div>
              </motion.div>
            ) : (
              <Phase1ResultsPanel />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
