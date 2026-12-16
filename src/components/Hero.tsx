"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { hplData } from "@/data/hplData";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[72vh] sm:min-h-[78vh] md:min-h-[84vh] flex-col justify-center overflow-hidden bg-[#0B0B0D] pt-24 sm:pt-28 pb-20 sm:pb-24"
    >
      {/* Parallax sports hero photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={hplData.hero.heroImage}
          alt={hplData.hero.heroImageAlt}
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-[#0B0B0D]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
      </motion.div>

      {/* Main Title Block */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <p className="mb-2 text-xs sm:text-sm font-medium tracking-wide text-white/85">
            {hplData.hero.eyebrow}
          </p>
          <h1 className="font-display uppercase text-white text-[clamp(2.45rem,10.2vw,7.8rem)] leading-[0.89]">
            <span className="block">{hplData.hero.titleLine1}</span>
            <span className="block">
              <span className="text-[#C8F26B]">
                {hplData.hero.titleHighlight}
              </span>{" "}
              <span>{hplData.hero.titleLine2End}</span>
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/75">
            {hplData.hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
