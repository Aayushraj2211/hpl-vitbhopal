"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import type { SportPickerItem } from "@/data/sportsPickerData";

interface FloatingDetailProps {
  item: SportPickerItem;
  reducedMotion: boolean;
  onClose: () => void;
}

export function FloatingDetail({
  item,
  reducedMotion,
  onClose,
}: FloatingDetailProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const photos = item.galleryImages;
  const activePhoto = photos[activePhotoIndex] ?? {
    src: item.image,
    alt: item.title,
  };

  const stepPhoto = useCallback(
    (delta: number) => {
      setActivePhotoIndex((prev) => (prev + delta + photos.length) % photos.length);
    },
    [photos.length]
  );

  // Focus trap + Escape / Arrow navigation inside photo gallery modal
  useEffect(() => {
    backButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepPhoto(1);
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepPhoto(-1);
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, stepPhoto]);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`sport-gallery-title-${item.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-ink/85 backdrop-blur-md p-0 md:p-8"
    >
      {/* Bottom sheet on mobile, centered floating gallery on desktop */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-[1060px] flex-col md:flex-row items-center gap-6 md:gap-10 overflow-y-auto md:overflow-visible rounded-t-[28px] md:rounded-none border-t border-white/15 md:border-none bg-ink md:bg-transparent p-6 pb-8 md:p-0"
      >
        {/* Left-Center: Floating Card hugging the active photo cleanly */}
        <div className="relative flex w-full max-w-[320px] sm:max-w-[380px] md:max-w-[440px] shrink-0 flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 h-24 w-4/5 rounded-full bg-lime-accent/30 blur-3xl"
          />

          <motion.div
            layoutId={reducedMotion ? undefined : `sport-strip-card-${item.id}`}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="w-full"
          >
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : {
                      y: [-8, 8, -8],
                      rotate: [-1, 1, -1],
                    }
              }
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="relative flex w-full items-center justify-center overflow-hidden rounded-[24px] border border-lime-accent/45 bg-ink shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="block max-h-[420px] md:max-h-[500px] w-full object-contain"
              />

              {/* Photo index counter */}
              <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-ink/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                {activePhotoIndex + 1} / {photos.length}
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: 2-column Grid of Sport Images (as before) */}
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
          transition={{
            duration: 0.35,
            delay: reducedMotion ? 0 : 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full flex-1 rounded-[28px] border border-white/15 bg-ink/95 p-5 sm:p-7 text-white shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-3">
            <h2
              id={`sport-gallery-title-${item.id}`}
              className="font-display text-2xl sm:text-3xl uppercase leading-none text-white"
            >
              {item.title}
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition-colors hover:border-lime-accent hover:text-lime-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Next photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition-colors hover:border-lime-accent hover:text-lime-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                ref={backButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-lime-accent hover:text-lime-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
            </div>
          </div>

          <div className="no-scrollbar mt-5 grid max-h-[380px] grid-cols-2 gap-3 overflow-y-auto pr-1">
            {photos.map((photo, idx) => {
              const isCurrent = idx === activePhotoIndex;
              return (
                <motion.button
                  key={photo.src}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={`View ${photo.alt}`}
                  aria-pressed={isCurrent}
                  className={`relative aspect-[4/3] overflow-hidden rounded-[18px] border bg-ink cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent ${
                    isCurrent
                      ? "border-lime-accent ring-2 ring-lime-accent/60"
                      : "border-white/12 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
