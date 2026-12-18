"use client";

import { motion } from "framer-motion";
import { hplData } from "@/data/hplData";
import { Reveal } from "./Reveal";

export function SponsorsSection() {
  const { title, subtitle, badge, items } = hplData.ourSponsors;

  return (
    <section
      id="sponsors"
      className="bg-white dark:bg-[#0F1014] pt-4 pb-16 text-[#0B0B0D] dark:text-white transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200 dark:border-white/10 pt-12 md:pt-14">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] uppercase leading-none">
                {title}
              </h2>
              <p className="mt-2 max-w-xl text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                {subtitle}
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-[#C8F26B] px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D]">
              {badge}
            </span>
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {items.map((sponsor, idx) => (
              <Reveal key={sponsor.id} delay={idx * 0.05}>
                <motion.article
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] border border-neutral-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#17181E] p-2.5 sm:p-3.5 transition-colors"
                >
                  <div className="flex h-28 sm:h-36 w-full items-center justify-center overflow-hidden rounded-[14px] sm:rounded-[18px] border border-neutral-200/70 dark:border-white/10 bg-white p-4 sm:p-5">
                    <img
                      src={sponsor.logo}
                      alt={sponsor.alt}
                      width={240}
                      height={144}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-1 pt-2.5 sm:pt-3 pb-1 text-center">
                    <h3 className="text-xs sm:text-sm font-semibold text-[#0B0B0D] dark:text-white leading-snug">
                      {sponsor.name}
                    </h3>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
