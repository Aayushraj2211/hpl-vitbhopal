"use client";

import { motion } from "framer-motion";
import { hplData } from "@/data/hplData";
import { ActionPillButton } from "./ActionPillButton";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <div className="bg-white text-[#0B0B0D]">
      {/* Powered By strip */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-8 pb-14">
        <Reveal className="text-center">
          <p className="text-xs font-medium tracking-wide text-neutral-500">
            {hplData.sponsors.label}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            {hplData.sponsors.items.map((sponsor) => (
              <motion.div
                key={sponsor.id}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="flex min-w-[210px] flex-col items-center justify-center rounded-[22px] border border-neutral-200 bg-white px-8 py-5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                  {sponsor.badgeText}
                </span>
                <span className="font-display mt-1 text-xl tracking-wide text-[#0B0B0D]">
                  {sponsor.name}
                </span>
                <span className="mt-0.5 text-[10px] text-neutral-400">
                  {sponsor.role}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Thin horizontal rule */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200" />
      </div>

      {/* ABOUT asymmetric section */}
      <section
        id="about"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-16 md:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <span className="inline-block rounded-full bg-[#C8F26B] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D]">
              {hplData.about.badge}
            </span>
            <h2 className="font-display mt-3 text-6xl sm:text-7xl uppercase text-[#0B0B0D] leading-none">
              {hplData.about.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="font-display text-2xl sm:text-3xl md:text-[38px] uppercase leading-[1.08] text-[#0B0B0D]">
              {hplData.about.statement}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0B0B0D]">
                  {hplData.about.col1Title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-500">
                  {hplData.about.col1Body}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0B0B0D]">
                    {hplData.about.col2Title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-500">
                    {hplData.about.col2Body}
                  </p>
                </div>
                <div>
                  <ActionPillButton
                    label="Register Now"
                    href="#registration"
                    variant="dark"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Season Overview 4-card grid */}
        <Reveal delay={0.12} className="mt-14">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {hplData.about.overviewStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={`rounded-[24px] border p-6 sm:p-7 text-center transition-colors cursor-pointer ${
                  idx === 0
                    ? "border-[#0B0B0D] bg-[#0B0B0D] text-white"
                    : "border-neutral-200 bg-[#F8F9FA] text-[#0B0B0D]"
                }`}
              >
                <span
                  className={`font-display block text-4xl sm:text-5xl leading-none ${
                    idx === 0 ? "text-[#C8F26B]" : "text-[#0B0B0D]"
                  }`}
                >
                  {stat.value}
                </span>
                <span
                  className={`mt-2 block text-xs font-medium ${
                    idx === 0 ? "text-white/75" : "text-neutral-500"
                  }`}
                >
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
