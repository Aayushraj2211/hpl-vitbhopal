"use client";

import { motion } from "framer-motion";
import { hplData, type LeaderMember } from "@/data/hplData";
import { AutoScrollCarousel } from "./AutoScrollCarousel";
import { Reveal } from "./Reveal";

function LeaderCard({ member }: { member: LeaderMember }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className="group h-full overflow-hidden rounded-[20px] sm:rounded-[24px] border border-neutral-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#17181E] p-2 sm:p-3 cursor-pointer transition-colors"
    >
      <div
        className={`relative h-48 sm:h-64 overflow-hidden rounded-[14px] sm:rounded-[18px] ${
          member.photo ? "bg-[#EBEDF0]" : "bg-[#0B0B0D]"
        }`}
      >
        {!member.photo && (
          <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center rounded-full bg-[#C8F26B] px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D] shadow-sm">
            {member.badge}
          </span>
        )}

        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            width={295}
            height={256}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#18181D] via-[#0B0B0D] to-[#111315] px-3 text-center transition-transform duration-500 group-hover:scale-105">
            <span className="font-display text-4xl sm:text-5xl tracking-wider text-white/90">
              {member.initials}
            </span>
          </div>
        )}
      </div>

      <div className="px-1 sm:px-2 pt-2.5 sm:pt-3.5 pb-1.5 sm:pb-2">
        {member.photo && (
          <span className="mb-1.5 inline-flex items-center rounded-full bg-[#C8F26B] px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#0B0B0D]">
            {member.badge}
          </span>
        )}
        <h4 className="text-sm sm:text-base font-semibold text-[#0B0B0D] dark:text-white leading-snug">
          {member.name}
        </h4>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          {member.role}
        </p>
        {member.tagline && (
          <p className="mt-1 text-[11px] text-neutral-600 dark:text-neutral-300 leading-snug">
            {member.tagline}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export function LeadersSection() {
  const { title, subtitle, universityTitle, hacTitle, members } =
    hplData.leaders;

  const universityLeaders = members.filter((m) => m.group === "leadership");
  const hacMembers = members.filter((m) => m.group === "hac");

  return (
    <section
      id="leaders"
      className="bg-white dark:bg-[#0F1014] pt-6 pb-12 text-[#0B0B0D] dark:text-white transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200 dark:border-white/10 pt-14 md:pt-16">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
              {title}
            </h2>
            <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              {subtitle}
            </p>
          </Reveal>

          {/* Group 1: University Leadership & Administration */}
          <div className="mt-8">
            <AutoScrollCarousel
              items={universityLeaders}
              getKey={(member) => member.id}
              renderItem={(member) => <LeaderCard member={member} />}
              speed={38}
              prevLabel="Scroll university leadership left"
              nextLabel="Scroll university leadership right"
              headerLeft={
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300">
                    {universityTitle}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                    • {universityLeaders.length} Authorities
                  </span>
                </div>
              }
            />
          </div>

          {/* Group 2: Hostel Administrative Council */}
          <div className="mt-10">
            <AutoScrollCarousel
              items={hacMembers}
              getKey={(member) => member.id}
              renderItem={(member) => <LeaderCard member={member} />}
              speed={34}
              loop={false}
              prevLabel="Scroll Hostel Administrative Council left"
              nextLabel="Scroll Hostel Administrative Council right"
              headerLeft={
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300">
                    {hacTitle}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                    • {hacMembers.length} Officials
                  </span>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
