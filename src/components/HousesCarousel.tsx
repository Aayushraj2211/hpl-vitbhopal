"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { hplData } from "@/data/hplData";
import { HplCrest } from "./Navbar";
import { Reveal } from "./Reveal";

export function HousesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedHouseId, setSelectedHouseId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx * 1.25;
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const nudgeScroll = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const selectedHouse = hplData.housesSection.houses.find(
    (h) => h.id === selectedHouseId
  );

  return (
    <div className="relative z-20 -mt-10 md:-mt-12 rounded-t-[32px] md:rounded-t-[40px] bg-white pt-10 md:pt-14 pb-10">
      {/* Signature centered notched tab rising from the white sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[22px] left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <svg
          width="240"
          height="24"
          viewBox="0 0 240 24"
          fill="none"
          className="block"
        >
          <path
            d="M0 24C44 24 58 2 120 2C182 2 196 24 240 24H0Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="-mt-[17px] text-[10px] font-medium tracking-wide text-neutral-500">
          scroll down
        </span>
      </div>

      {/* Section Header */}
      <section
        id="houses"
        className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-6"
      >
        <Reveal className="text-center">
          <h2 className="font-display text-4xl sm:text-5xl md:text-[56px] uppercase text-[#0B0B0D] leading-none">
            {hplData.housesSection.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs sm:text-[13px] leading-relaxed text-neutral-500">
            {hplData.housesSection.subtitle}
          </p>
        </Reveal>

        {/* Clean prev/next controls */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => nudgeScroll(-1)}
            aria-label="Scroll houses left"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0B0B0D] shadow-sm hover:border-[#0B0B0D] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => nudgeScroll(1)}
            aria-label="Scroll houses right"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0B0B0D] shadow-sm hover:border-[#0B0B0D] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </section>

      {/* Clean horizontal drag-to-scroll carousel without floating DRAG button */}
      <div
        className={`relative mt-7 md:mt-9 overflow-hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto px-4 sm:px-6 lg:px-10 pb-6 select-none"
        >
          {hplData.housesSection.houses.map((house, idx) => {
            const isSelected = selectedHouseId === house.id;
            return (
              <motion.article
                key={house.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 26,
                  delay: Math.min(idx * 0.05, 0.25),
                }}
                onClick={() => {
                  if (!dragState.current.moved) {
                    setSelectedHouseId((prev) =>
                      prev === house.id ? null : house.id
                    );
                  }
                }}
                className={`group relative flex h-[380px] sm:h-[420px] w-[265px] sm:w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#0B0B0D] p-4 shadow-xl transition-all duration-300 cursor-pointer ${
                  isSelected ? "ring-3 ring-[#C8F26B]" : ""
                }`}
              >
                {/* Subtle studio radial glow matching each house's crest colors */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500 opacity-80 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 44%, ${house.glowColor} 0%, rgba(11,11,13,0.92) 68%, #0B0B0D 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25"
                />

                {/* Top row: Crest + Incharge Badge */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <HplCrest className="h-8 w-8" />
                  <span className="rounded-full bg-[#C8F26B] px-3 py-1 text-[11px] font-semibold text-[#0B0B0D]">
                    {house.incharge}
                  </span>
                </div>

                {/* Centerpiece: Full uncropped house crest PNG */}
                <div className="relative z-10 my-auto flex items-center justify-center py-1">
                  <img
                    src={house.image}
                    alt={house.alt}
                    draggable={false}
                    className="h-[190px] sm:h-[215px] w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Bottom row: House Name + Captains */}
                <div className="relative z-10 space-y-2.5">
                  <h3 className="px-0.5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {house.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm">
                    <div className="min-w-0">
                      <span className="block text-[9px] font-semibold uppercase tracking-wider text-white/50">
                        Captain (G)
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] font-medium text-white">
                        {house.captainG}
                      </span>
                    </div>
                    <div className="min-w-0 border-l border-white/10 pl-2.5">
                      <span className="block text-[9px] font-semibold uppercase tracking-wider text-white/50">
                        Captain (B)
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] font-medium text-white">
                        {house.captainB}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Smooth animated house focus pill on click */}
      <AnimatePresence>
        {selectedHouse && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="mx-auto mt-2 flex max-w-xl items-center justify-between gap-4 rounded-full border border-neutral-200 bg-[#0B0B0D] px-5 py-2.5 text-xs text-white shadow-lg"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C8F26B]" />
              <span className="font-semibold">{selectedHouse.name}</span>
              <span className="text-white/70">
                • Incharge: {selectedHouse.incharge} • Captains: {selectedHouse.captainG} &amp; {selectedHouse.captainB}
              </span>
            </div>
            <a
              href="#results"
              className="font-semibold text-[#C8F26B] hover:underline"
            >
              View Standings →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
