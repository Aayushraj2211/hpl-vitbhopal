"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import {
  sportsPickerItems,
  type SportPickerItem,
} from "@/data/sportsPickerData";
import { CategoryMenu, type CategoryFilter } from "./CategoryMenu";
import { SearchBox } from "./SearchBox";
import { StripCarousel } from "./StripCarousel";

const FloatingDetail = dynamic(
  () => import("./FloatingDetail").then((m) => m.FloatingDetail),
  { ssr: false }
);

const HASH_PREFIX = "#/sport/";

export function SportsPickerSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [category, setCategory] = useState<CategoryFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const preloadedRef = useRef(false);

  // Preload strip cover images only when #gallery nears the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || preloadedRef.current) return;

    const preloadCovers = () => {
      if (preloadedRef.current) return;
      preloadedRef.current = true;
      sportsPickerItems.forEach((item) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = item.image;
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      preloadCovers();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadCovers();
          observer.disconnect();
        }
      },
      { rootMargin: "500px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sync selection with URL hash (#/sport/<id>) for deep-links & browser Back
  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith(HASH_PREFIX)) {
        const slug = hash.slice(HASH_PREFIX.length);
        const match = sportsPickerItems.find((item) => item.id === slug);
        setSelectedId(match ? match.id : null);
      } else {
        setSelectedId(null);
      }
    };

    readHash();
    window.addEventListener("hashchange", readHash);
    window.addEventListener("popstate", readHash);
    return () => {
      window.removeEventListener("hashchange", readHash);
      window.removeEventListener("popstate", readHash);
    };
  }, []);

  const openSport = useCallback(
    (item: SportPickerItem, triggerEl: HTMLButtonElement) => {
      lastTriggerRef.current = triggerEl;
      setSelectedId(item.id);
      const nextHash = `${HASH_PREFIX}${item.id}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, "", nextHash);
      }
    },
    []
  );

  const closeSport = useCallback(() => {
    setSelectedId(null);
    if (window.location.hash.startsWith(HASH_PREFIX)) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sportsPickerItems.filter((item) => {
      const matchesCategory =
        category === "ALL" ||
        (category === "SPORTS" && item.category === "Sports") ||
        (category === "ESPORTS" && item.category === "Esports") ||
        (category === "EVENT" && item.category === "Event");

      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [category, searchQuery]);

  const selectedItem = useMemo(
    () => sportsPickerItems.find((item) => item.id === selectedId) ?? null,
    [selectedId]
  );

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-label="HPL Gallery — Pick your game"
      className="relative flex min-h-[600px] md:min-h-screen flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[32px] md:rounded-[40px] bg-ink pt-10 sm:pt-14 md:pt-16 pb-10 sm:pb-14 md:pb-16 text-white mx-0"
    >
      {/* Top Bar: Search + Gallery Heading */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1380px] flex-col gap-4 px-4 sm:px-6 lg:px-10 sm:flex-row sm:items-center sm:justify-between">
        <SearchBox value={searchQuery} onChange={setSearchQuery} />

        <div className="text-left sm:text-right">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-lime-accent">
            Pick Your Game
          </p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none text-white">
            HPL GALLERY
          </h2>
        </div>
      </div>

      {/* Main Stage: Shared LayoutGroup for seamless floating card transition */}
      <LayoutGroup id="sports-picker-gallery">
        <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col md:flex-row md:items-center gap-4 md:gap-6 px-3 sm:px-6 lg:px-10 py-4 md:py-6">
          <aside className="shrink-0 md:w-32">
            <CategoryMenu active={category} onSelect={setCategory} />
          </aside>

          <StripCarousel
            items={filteredItems}
            selectedId={selectedId}
            reducedMotion={prefersReducedMotion}
            onSelect={openSport}
          />
        </div>

        {/* Floating Shared-Element Multi-Image Gallery Overlay */}
        <AnimatePresence>
          {selectedItem && (
            <FloatingDetail
              key={selectedItem.id}
              item={selectedItem}
              reducedMotion={prefersReducedMotion}
              onClose={closeSport}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>

      {/* Bottom subtle hint */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10 text-[11px] text-white/45">
        <span>Drag, swipe, or use arrow keys • Click any strip to view photos</span>
        <span className="hidden sm:inline">{filteredItems.length} galleries</span>
      </div>
    </section>
  );
}
