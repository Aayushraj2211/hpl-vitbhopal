"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { hplData, type GalleryPhoto } from "@/data/hplData";
import { Reveal } from "./Reveal";

export function GallerySection() {
  const photos = hplData.gallery.photos;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const stepPhoto = useCallback(
    (delta: number) => {
      setSelectedIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + photos.length) % photos.length;
      });
    },
    [photos.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") stepPhoto(1);
      if (e.key === "ArrowLeft") stepPhoto(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, closeModal, stepPhoto]);

  const activePhoto: GalleryPhoto | null =
    selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-white py-16 md:py-20 text-[#0B0B0D]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] uppercase leading-none">
            {hplData.gallery.title}
          </h2>
          <p className="mt-2.5 max-w-lg text-xs sm:text-sm text-neutral-500">
            {hplData.gallery.subtitle}
          </p>
        </Reveal>

        {/* Masonry grid */}
        <div className="mt-8 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <Reveal key={photo.id} delay={Math.min(index * 0.05, 0.25)}>
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                onClick={() => setSelectedIndex(index)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-[24px] bg-neutral-100 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0B0B0D]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    photo.tall ? "h-[360px]" : "h-[250px]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="absolute inset-x-4 bottom-4">
                  <span className="inline-block rounded-full bg-[#C8F26B] px-2.5 py-0.5 text-[10px] font-semibold text-[#0B0B0D]">
                    {photo.sport}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Smooth Animated Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[28px] bg-[#111216] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={closeModal}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md hover:bg-white hover:text-[#0B0B0D] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </motion.button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-full object-contain bg-black"
              />

              <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
                <div>
                  <span className="inline-block rounded-full bg-[#C8F26B] px-2.5 py-0.5 text-[10px] font-semibold text-[#0B0B0D]">
                    {activePhoto.sport}
                  </span>
                  <p className="mt-1 text-sm font-semibold">
                    {activePhoto.caption}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-[#0B0B0D] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:bg-white hover:text-[#0B0B0D] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
