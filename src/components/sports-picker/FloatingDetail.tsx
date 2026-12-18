"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    const rafId = window.requestAnimationFrame(() => {
      backButtonRef.current?.focus({ preventScroll: true });
    });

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
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
    };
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
      transition={{ duration: 0.22, ease: "easeOut" }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 md:p-8"
    >
      {/* Centered compact lightbox on mobile, split floating gallery on desktop */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="no-scrollbar relative flex max-h-[90dvh] w-full max-w-[460px] md:max-w-[1060px] flex-col md:flex-row items-center gap-3.5 sm:gap-5 md:gap-10 overflow-y-auto md:overflow-visible rounded-[24px] md:rounded-none border border-white/15 md:border-none bg-ink md:bg-transparent p-3.5 sm:p-5 md:p-0 shadow-2xl md:shadow-none"
      >
        {/* Left-Center: Floating Card hugging the active photo cleanly */}
        <div className="relative flex w-full md:max-w-[440px] shrink-0 flex-col items-center">
          <motion.div
            layoutId={reducedMotion ? undefined : `sport-strip-card-${item.id}`}
            transition={{
              layout: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                mass: 0.85,
              },
            }}
            className="w-full will-change-transform"
          >
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : {
                      y: [0, -4, 0, 4, 0],
                    }
              }
              transition={
                reducedMotion
                  ? undefined
                  : {
                      delay: 0.45,
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="relative flex w-full items-center justify-center overflow-hidden rounded-[18px] sm:rounded-[24px] border border-lime-accent/45 bg-black/50 md:bg-ink shadow-2xl"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={800}
                  height={600}
                  decoding="async"
                  initial={reducedMotion ? undefined : { opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0.35 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="block max-h-[38dvh] sm:max-h-[42dvh] md:max-h-[500px] w-full object-contain"
                />
              </AnimatePresence>

              {/* Photo index counter */}
              <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 rounded-full border border-white/20 bg-ink/85 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-white">
                {activePhotoIndex + 1} / {photos.length}
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Right / Bottom: Title controls + thumbnails */}
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, transition: { duration: 0.14 } }}
          transition={{
            duration: 0.24,
            delay: reducedMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full flex-1 md:rounded-[28px] md:border md:border-white/15 md:bg-ink md:p-7 text-white md:shadow-2xl"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id={`sport-gallery-title-${item.id}`}
              className="font-display text-xl sm:text-3xl uppercase leading-none text-white truncate"
            >
              {item.title}
            </h2>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-lime-accent hover:text-lime-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
            </div>
          </div>

          <div className="no-scrollbar mt-3 md:mt-5 grid grid-cols-3 md:grid-cols-2 md:max-h-[380px] gap-2 sm:gap-3 md:overflow-y-auto p-0.5 md:p-1">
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
                  className={`relative aspect-[4/3] overflow-hidden rounded-[12px] sm:rounded-[16px] md:rounded-[18px] border bg-ink cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent ${
                    isCurrent
                      ? "border-lime-accent ring-2 ring-lime-accent/60"
                      : "border-white/12 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={180}
                    height={135}
                    loading="lazy"
                    decoding="async"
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
