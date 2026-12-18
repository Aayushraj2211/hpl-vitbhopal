"use client";

import { hplData } from "@/data/hplData";
import { Reveal } from "./Reveal";

export function RegistrationBanner() {
  return (
    <section id="registration" className="bg-white dark:bg-[#0F1014] py-10 md:py-16 transition-colors duration-300">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="relative flex min-h-[260px] sm:min-h-[300px] items-center justify-center overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#0B0B0D] px-6 py-12 sm:p-12 text-center shadow-2xl">
            {/* Full-bleed action photo */}
            <img
              src={hplData.registration.bannerImage}
              alt={hplData.registration.bannerImageAlt}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/65 to-black/75" />

            {/* Subtle angled geometric vector accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 500"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              preserveAspectRatio="none"
            >
              <path
                d="M120 0L430 0L530 220L360 500H140"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-[#C8F26B] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B0B0D]">
                Registrations
              </span>
              <h2 className="font-display mt-4 uppercase text-white text-4xl sm:text-5xl md:text-[58px] leading-[0.96]">
                Registrations Are Closed
              </h2>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
