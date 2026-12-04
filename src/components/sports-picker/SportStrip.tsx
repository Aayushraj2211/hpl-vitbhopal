"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { SportPickerItem } from "@/data/sportsPickerData";

const HEIGHT_PATTERN = ["88%", "98%", "84%", "95%", "90%", "100%"] as const;
const OFFSET_PATTERN = [-18, 16, -12, 20, -16, 12] as const;

interface SportStripProps {
  item: SportPickerItem;
  index: number;
  isHovered: boolean;
  hasAnyHovered: boolean;
  isSelected: boolean;
  selectedIndex: number;
  reducedMotion: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: (triggerEl: HTMLButtonElement) => void;
  onKeyNavigate: (direction: -1 | 1) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}

export function SportStrip({
  item,
  index,
  isHovered,
  hasAnyHovered,
  isSelected,
  selectedIndex,
  reducedMotion,
  onHoverStart,
  onHoverEnd,
  onSelect,
  onKeyNavigate,
  buttonRef,
}: SportStripProps) {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Subtle cursor-follow tilt (max 4 degrees)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || !isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawRotateY.set(Math.max(-4, Math.min(4, nx * 4)));
    rawRotateX.set(Math.max(-4, Math.min(4, -ny * 4)));
  };

  const resetTilt = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const heightPct = HEIGHT_PATTERN[index % HEIGHT_PATTERN.length];
  const verticalOffset = reducedMotion ? 0 : OFFSET_PATTERN[index % OFFSET_PATTERN.length];

  const baseWidth = isDesktop ? 132 : 94;
  const targetWidth = isDesktop
    ? isHovered
      ? 204
      : hasAnyHovered
      ? 112
      : baseWidth
    : baseWidth;

  const someoneElseSelected = selectedIndex !== -1 && !isSelected;
  const driftX = someoneElseSelected
    ? index < selectedIndex
      ? -72
      : 72
    : 0;
  const driftDelay = someoneElseSelected
    ? Math.min(Math.abs(index - selectedIndex) * 0.03, 0.24)
    : 0;

  const isDimmedNeighbour = hasAnyHovered && !isHovered && !someoneElseSelected;

  return (
    <motion.div
      className="relative flex h-full shrink-0 snap-center items-center justify-center border-r border-white/10 px-2 first:border-l first:border-white/10"
      animate={{
        width: targetWidth,
        x: reducedMotion ? 0 : driftX,
        opacity: someoneElseSelected ? 0.12 : isDimmedNeighbour ? 0.5 : 1,
      }}
      transition={{
        width: { type: "spring", stiffness: 200, damping: 25 },
        x: { duration: 0.45, delay: driftDelay, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.3, delay: driftDelay },
      }}
      style={{
        perspective: 900,
        filter: someoneElseSelected
          ? "blur(3px)"
          : isDimmedNeighbour
          ? "grayscale(40%)"
          : "none",
      }}
    >
      <div
        className="relative flex w-full items-center justify-center"
        style={{
          height: heightPct,
          transform: `translateY(${verticalOffset}px)`,
        }}
      >
        {isSelected ? (
          /* Keeps slot space while the shared layoutId card floats to center */
          <div aria-hidden="true" className="h-full w-full opacity-0" />
        ) : (
          <motion.button
            ref={buttonRef}
            type="button"
            layoutId={reducedMotion ? undefined : `sport-strip-card-${item.id}`}
            aria-label={`${item.title} (${item.category}) — view details`}
            onPointerEnter={onHoverStart}
            onPointerLeave={() => {
              onHoverEnd();
              resetTilt();
            }}
            onPointerMove={handlePointerMove}
            onFocus={onHoverStart}
            onBlur={() => {
              onHoverEnd();
              resetTilt();
            }}
            onClick={(e) => onSelect(e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                onKeyNavigate(1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                onKeyNavigate(-1);
              }
            }}
            style={
              reducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            whileTap={{ scale: 0.97 }}
            className={`group relative h-full w-full overflow-hidden rounded-[18px] border bg-ink text-center shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent ${
              isHovered
                ? "border-lime-accent/70 shadow-[0_18px_50px_rgba(200,242,107,0.16)]"
                : "border-white/12"
            }`}
          >
            {/* Dark gradient fallback + preloaded portrait image */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-white/5 via-ink to-ink"
            />
            <img
              src={item.image}
              alt={item.title}
              draggable={false}
              className={`h-full w-full object-cover object-center transition-transform duration-500 ${
                isHovered ? "scale-105 brightness-110" : "brightness-90"
              }`}
            />

            {/* Dark readability gradient overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/35 to-ink/85"
            />

            {/* Subtle top category micro-dot */}
            <span
              aria-hidden="true"
              className={`absolute top-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full transition-colors ${
                isHovered ? "bg-lime-accent" : "bg-white/30"
              }`}
            />

            {/* Centered bold uppercase title */}
            <div className="absolute inset-0 flex items-center justify-center px-2">
              <motion.span
                animate={{ scale: isHovered ? 1.08 : 1 }}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
                className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] leading-snug"
              >
                {item.title}
              </motion.span>
            </div>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
