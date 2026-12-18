"use client";

import { motion } from "framer-motion";
import { hplData } from "@/data/hplData";
import { ActionPillButton } from "./ActionPillButton";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <div className="bg-white dark:bg-[#0F1014] text-[#0B0B0D] dark:text-white transition-colors duration-300">
      {/* Powered By strip */}
      <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-8 pb-14">
        <Reveal className="text-center">
          <p className="text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
            {hplData.sponsors.label}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            {hplData.sponsors.items.map((sponsor) => (
              <motion.div
                key={sponsor.id}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className="flex min-w-[260px] sm:min-w-[290px] items-center justify-center gap-4 rounded-[22px] border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#17181E] px-6 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] cursor-pointer transition-colors"
              >
                {sponsor.logo && (
                  <img
                    src={sponsor.logo}
                    alt={sponsor.logoAlt ?? sponsor.name}
                    width={sponsor.roundedLogo ? 48 : 116}
                    height={sponsor.roundedLogo ? 48 : 44}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={
                      sponsor.roundedLogo
                        ? "h-12 w-12 shrink-0 rounded-full border border-[#C9A24A]/60 object-cover shadow-sm"
                        : `h-11 w-auto max-w-[116px] shrink-0 object-contain ${
                            sponsor.invertOnLight ? "invert dark:invert-0" : ""
                          }`
                    }
                  />
                )}
                <div className="text-left">
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                    {sponsor.badgeText}
                  </span>
                  <span className="font-display mt-0.5 block text-lg sm:text-xl tracking-wide text-[#0B0B0D] dark:text-white leading-tight">
                    {sponsor.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-neutral-500 dark:text-neutral-400">
                    {sponsor.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Thin horizontal rule */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200 dark:border-white/10" />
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
            <h2 className="font-display mt-3 text-6xl sm:text-7xl uppercase text-[#0B0B0D] dark:text-white leading-none">
              {hplData.about.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="font-display text-2xl sm:text-3xl md:text-[38px] uppercase leading-[1.08] text-[#0B0B0D] dark:text-white">
              {hplData.about.statement}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0B0B0D] dark:text-white">
                  {hplData.about.col1Title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {hplData.about.col1Body}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#0B0B0D] dark:text-white">
                    {hplData.about.col2Title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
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
        <Reveal delay={0.12} className="mt-10 sm:mt-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {hplData.about.overviewStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                className={`rounded-[20px] sm:rounded-[24px] border p-4 sm:p-7 text-center transition-colors cursor-pointer ${
                  idx === 0
                    ? "border-[#0B0B0D] dark:border-[#C8F26B]/40 bg-[#0B0B0D] dark:bg-[#17181E] text-white"
                    : "border-neutral-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#17181E] text-[#0B0B0D] dark:text-white"
                }`}
              >
                <span
                  className={`font-display block text-3xl sm:text-5xl leading-none ${
                    idx === 0 ? "text-[#C8F26B]" : "text-[#0B0B0D] dark:text-white"
                  }`}
                >
                  {stat.value}
                </span>
                <span
                  className={`mt-2 block text-xs font-medium ${
                    idx === 0 ? "text-white/75" : "text-neutral-500 dark:text-neutral-400"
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
