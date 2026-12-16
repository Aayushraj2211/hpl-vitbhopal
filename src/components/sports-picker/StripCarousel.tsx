"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SportPickerItem } from "@/data/sportsPickerData";
import { SportStrip } from "./SportStrip";

interface StripCarouselProps {
  items: SportPickerItem[];
  selectedId: string | null;
  reducedMotion: boolean;
  onSelect: (item: SportPickerItem, triggerEl: HTMLButtonElement) => void;
}

export function StripCarousel({
  items,
  selectedId,
  reducedMotion,
  onSelect,
}: StripCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stripRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Clear hover state on filter change or modal toggle so no strip gets stuck dimmed
  useEffect(() => {
    setHoveredId(null);
  }, [items, selectedId]);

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
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx * 1.15;
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const nudgeScroll = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const selectedIndex = selectedId
    ? items.findIndex((i) => i.id === selectedId)
    : -1;

  const handleKeyNavigate = (currentIdx: number, direction: -1 | 1) => {
    const nextIdx = Math.max(0, Math.min(items.length - 1, currentIdx + direction));
    const targetBtn = stripRefs.current[nextIdx];
    targetBtn?.focus();
    targetBtn?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Subtle full-height vertical background grid lines behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:132px_100%]"
      />

      {/* Left & Right edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-5 sm:w-16 bg-gradient-to-r from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-5 sm:w-16 bg-gradient-to-l from-ink to-transparent"
      />

      {/* Scroll arrow nudges */}
      <button
        type="button"
        onClick={() => nudgeScroll(-1)}
        aria-label="Scroll sports left"
        className="absolute top-1/2 left-3 z-30 hidden sm:flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-white/80 backdrop-blur-md transition-colors hover:border-lime-accent hover:text-lime-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => nudgeScroll(1)}
        aria-label="Scroll sports right"
        className="absolute top-1/2 right-3 z-30 hidden sm:flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-ink/80 text-white/80 backdrop-blur-md transition-colors hover:border-lime-accent hover:text-lime-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Single horizontal scrollable row */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className={`no-scrollbar relative z-10 flex h-[370px] sm:h-[490px] items-center overflow-x-auto snap-x snap-mandatory px-4 sm:px-16 select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {items.length === 0 ? (
          <div className="mx-auto text-center text-sm text-white/50">
            No matching sports or events found.
          </div>
        ) : (
          items.map((item, idx) => (
            <SportStrip
              key={item.id}
              item={item}
              index={idx}
              isHovered={hoveredId === item.id}
              hasAnyHovered={hoveredId !== null}
              isSelected={selectedId === item.id}
              selectedIndex={selectedIndex}
              reducedMotion={reducedMotion}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() =>
                setHoveredId((prev) => (prev === item.id ? null : prev))
              }
              onSelect={(triggerEl) => {
                if (!dragState.current.moved) {
                  onSelect(item, triggerEl);
                }
              }}
              onKeyNavigate={(dir) => handleKeyNavigate(idx, dir)}
              buttonRef={(el) => {
                stripRefs.current[idx] = el;
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}
