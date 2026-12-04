"use client";

import { motion } from "framer-motion";
import { hplData } from "@/data/hplData";
import { Reveal } from "./Reveal";

export function TeamSection() {
  return (
    <section id="team" className="bg-white pt-6 pb-20 text-[#0B0B0D]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-t border-neutral-200 pt-14 md:pt-16">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
              {hplData.team.title}
            </h2>
            <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-neutral-500">
              {hplData.team.subtitle}
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hplData.team.members.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.06}>
                <motion.article
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="group overflow-hidden rounded-[24px] border border-neutral-200 bg-[#F8F9FA] p-3 cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden rounded-[18px] bg-neutral-200">
                    <img
                      src={member.photo}
                      alt={member.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pt-3.5 pb-2">
                    <h3 className="text-base font-semibold text-[#0B0B0D]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      {member.role}
                    </p>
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
