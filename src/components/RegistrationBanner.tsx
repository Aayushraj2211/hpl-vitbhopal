"use client";

import { hplData } from "@/data/hplData";
import { ActionPillButton } from "./ActionPillButton";
import { Reveal } from "./Reveal";

export function RegistrationBanner() {
  return (
    <section id="registration" className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="relative flex min-h-[420px] flex-col justify-between gap-8 overflow-hidden rounded-[32px] bg-[#0B0B0D] p-6 sm:p-10 md:flex-row md:items-stretch md:p-12 shadow-2xl">
            {/* Full-bleed action photo */}
            <img
              src={hplData.registration.bannerImage}
              alt={hplData.registration.bannerImageAlt}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/60" />

            {/* Subtle angled geometric vector accent matching reference.jpg */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 500"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              preserveAspectRatio="none"
            >
              <path
                d="M120 0L430 0L530 220L360 500H140"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </svg>

            {/* Left headline + CTA */}
            <div className="relative z-10 flex flex-col justify-between gap-12 md:max-w-md">
              <h2 className="font-display uppercase text-white text-4xl sm:text-5xl md:text-[56px] leading-[0.94]">
                <span className="block">{hplData.registration.titleLine1}</span>
                <span className="block">{hplData.registration.titleLine2}</span>
                <span className="block">{hplData.registration.titleLine3}</span>
              </h2>

              <div>
                <p className="max-w-[240px] text-xs sm:text-[13px] leading-relaxed text-white/85">
                  {hplData.registration.subtitle}
                </p>
                <div className="mt-4">
                  <ActionPillButton
                    label={hplData.registration.ctaLabel}
                    href={hplData.registration.ctaHref}
                    variant="white"
                  />
                </div>
              </div>
            </div>

            {/* Right tall Lime Stats Panel */}
            <div className="relative z-10 flex w-full shrink-0 flex-col justify-between divide-y divide-black/15 rounded-[24px] bg-[#C8F26B] px-7 py-5 text-[#0B0B0D] shadow-xl md:w-[250px] lg:w-[270px]">
              {hplData.registration.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="py-5 first:pt-2 last:pb-2 text-center"
                >
                  <span className="block text-4xl sm:text-[44px] font-medium tracking-tight tabular-nums leading-none">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-medium text-[#0B0B0D]/75">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
