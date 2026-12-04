"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronDown, Trophy, Users } from "lucide-react";
import { hplData } from "@/data/hplData";
import { Reveal } from "./Reveal";

type Tab = "standings" | "phase1";
type EventFilter =
  | "All"
  | "Badminton"
  | "Table Tennis"
  | "Chess"
  | "Cube Solving"
  | "Carrom"
  | "FIFA"
  | "Free Fire"
  | "BGMI"
  | "Valorant"
  | "Gully Cricket"
  | "Basketball"
  | "Mini Soccer";

const EVENT_FILTERS: EventFilter[] = [
  "All",
  "Badminton",
  "Table Tennis",
  "Chess",
  "Cube Solving",
  "Carrom",
  "FIFA",
  "Free Fire",
  "BGMI",
  "Valorant",
  "Gully Cricket",
  "Basketball",
  "Mini Soccer",
];

export function ResultsSection() {
  const [activeTab, setActiveTab] = useState<Tab>("standings");
  const [eventFilter, setEventFilter] = useState<EventFilter>("All");
  const [expandedRosterIds, setExpandedRosterIds] = useState<Record<string, boolean>>({});

  const toggleRoster = (id: string) => {
    setExpandedRosterIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredEvents =
    eventFilter === "All"
      ? hplData.results.phase1Results
      : hplData.results.phase1Results.filter(
          (item) => item.category === eventFilter
        );

  return (
    <section id="results" className="bg-white py-16 md:py-20 text-[#0B0B0D]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-[#0B0B0D] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                {hplData.results.eyebrow}
              </span>
              {hplData.results.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-block rounded-full border border-neutral-200 bg-[#F4F5F6] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D]"
                >
                  {badge}
                </span>
              ))}
            </div>
            <h2 className="font-display mt-3.5 text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
              {hplData.results.title}
            </h2>
            <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-neutral-500">
              {hplData.results.subtitle}
            </p>
          </div>

          {/* Interactive pill switch with Framer Motion sliding indicator */}
          <div
            role="tablist"
            aria-label="Results view"
            className="relative inline-flex w-fit rounded-full border border-neutral-200 bg-[#F4F5F6] p-1"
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
                      ? "text-white"
                      : "text-neutral-600 hover:text-[#0B0B0D]"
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
                      className="absolute inset-0 -z-10 rounded-full bg-[#0B0B0D] shadow-sm"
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
                className="overflow-hidden rounded-[28px] border border-neutral-200 bg-white shadow-sm"
              >
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        <th className="px-6 py-4">Rank</th>
                        <th className="px-6 py-4">River House</th>
                        <th className="px-6 py-4">Total Points</th>
                        <th className="px-6 py-4 text-right">Standing Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 text-sm">
                      {hplData.results.houseStandings.map((row) => {
                        const isLeader = row.rank === 1;
                        return (
                          <tr
                            key={row.house}
                            className={
                              isLeader
                                ? "bg-[#C8F26B] text-[#0B0B0D] font-semibold"
                                : "hover:bg-neutral-50 transition-colors"
                            }
                          >
                            <td className="px-6 py-4 tabular-nums font-medium">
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
                            <td className="px-6 py-4 font-semibold">
                              {row.house}
                            </td>
                            <td className="px-6 py-4 font-bold tabular-nums">
                              {row.points} pts
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span
                                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                  isLeader
                                    ? "bg-[#0B0B0D] text-[#C8F26B]"
                                    : row.rank === 2
                                    ? "bg-neutral-900 text-white"
                                    : "border border-neutral-200 bg-[#F4F5F6] text-neutral-700"
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="phase1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* Sport Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {EVENT_FILTERS.map((cat) => {
                    const active = eventFilter === cat;
                    return (
                      <motion.button
                        key={cat}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setEventFilter(cat)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#C8F26B] text-[#0B0B0D]"
                            : "border border-neutral-200 bg-[#F8F9FA] text-neutral-600 hover:text-[#0B0B0D]"
                        }`}
                      >
                        {cat === "All"
                          ? `All Events (${hplData.results.phase1Results.length})`
                          : cat}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Event Results Archive Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {filteredEvents.map((ev) => {
                    const hasRoster = Boolean(
                      ev.winnerRoster?.length || ev.runnerUpRoster?.length
                    );
                    const isRosterOpen = Boolean(expandedRosterIds[ev.id]);

                    return (
                      <motion.article
                        key={ev.id}
                        layout
                        whileHover={{ y: -2 }}
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="rounded-[24px] border border-neutral-200 bg-[#F8F9FA] p-5 sm:p-6 shadow-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[#0B0B0D] px-3.5 py-1 text-[11px] font-semibold text-white">
                            {ev.event}
                          </span>
                          <span className="text-[11px] font-medium text-neutral-500">
                            {ev.category} • Phase 1 Archive
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {/* Winner Block */}
                          <div className="rounded-2xl border border-[#C8F26B] bg-[#C8F26B]/30 p-3.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#C8F26B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D]">
                              <Trophy className="h-3 w-3" />
                              Winner
                            </span>
                            <p className="mt-2 text-sm font-semibold text-[#0B0B0D]">
                              {ev.winnerNames}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-[#0B0B0D]/75">
                              {ev.winnerHouseAndReg}
                            </p>
                          </div>

                          {/* Runner-Up Block */}
                          <div className="rounded-2xl border border-neutral-200 bg-white p-3.5">
                            <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                              <Award className="h-3 w-3" />
                              Runner-Up
                            </span>
                            <p className="mt-2 text-sm font-semibold text-[#0B0B0D]">
                              {ev.runnerUpNames}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-neutral-500">
                              {ev.runnerUpHouseAndReg}
                            </p>
                          </div>
                        </div>

                        {/* Expandable Squad Roster for Team & Esports Events */}
                        {hasRoster && (
                          <div className="mt-3">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => toggleRoster(ev.id)}
                              aria-expanded={isRosterOpen}
                              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#0B0B0D] transition-colors hover:border-[#0B0B0D] cursor-pointer"
                            >
                              <Users className="h-3.5 w-3.5" />
                              {isRosterOpen ? "Hide Squads" : "View Full Squads"}
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                  isRosterOpen ? "rotate-180" : ""
                                }`}
                              />
                            </motion.button>

                            <AnimatePresence initial={false}>
                              {isRosterOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.22 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-2xl border border-neutral-200 bg-white p-3.5 text-[11px]">
                                    <div>
                                      <p className="font-bold uppercase tracking-wider text-[#0B0B0D]">
                                        Winner Roster
                                      </p>
                                      <ul className="mt-1.5 space-y-1 text-neutral-600">
                                        {ev.winnerRoster?.map((player) => (
                                          <li key={player}>{player}</li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div className="border-t border-neutral-100 pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
                                      <p className="font-bold uppercase tracking-wider text-neutral-500">
                                        Runner-Up Roster
                                      </p>
                                      <ul className="mt-1.5 space-y-1 text-neutral-600">
                                        {ev.runnerUpRoster?.map((player) => (
                                          <li key={player}>{player}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </motion.article>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
