"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AutoScrollCarouselProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, copyIndex: number) => ReactNode;
  headerLeft?: ReactNode;
  /** Scroll speed in pixels per second (default: 36). */
  speed?: number;
  /** When true, duplicates track items for an infinite loop; when false (default), shows exact items and smoothly pans within bounds. */
  loop?: boolean;
  /** Optional custom width/sizing classes for each carousel item wrapper. */
  cardClassName?: string;
  prevLabel?: string;
  nextLabel?: string;
}

/**
 * Smooth auto-scrolling horizontal card carousel.
 * Supports bounded ping-pong panning (loop=false, default) or optional infinite looping (loop=true),
 * pausing on hover/focus/interaction with drag-to-scroll and prev/next arrow buttons.
 */
export function AutoScrollCarousel<T>({
  items,
  getKey,
  renderItem,
  headerLeft,
  speed = 36,
  loop = false,
  cardClassName = "w-[215px] sm:w-[265px] lg:w-[295px] shrink-0",
  prevLabel = "Scroll carousel left",
  nextLabel = "Scroll carousel right",
}: AutoScrollCarouselProps<T>) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const inViewRef = useRef(false);
  const cachedPeriodRef = useRef(0);
  const cachedMaxScrollRef = useRef(0);
  const floatScrollRef = useRef(0);
  const lastProgrammaticScrollRef = useRef(-1);
  const directionRef = useRef<1 | -1>(1);
  const pauseUntilRef = useRef(0);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  // Cache layout geometry & pause rAF auto-scroll when carousel is offscreen
  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion || items.length === 0) return;

    const measure = () => {
      cachedPeriodRef.current = firstGroupRef.current?.offsetWidth ?? 0;
      cachedMaxScrollRef.current = Math.max(0, track.scrollWidth - track.clientWidth);
    };

    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(track);
    if (firstGroupRef.current) ro?.observe(firstGroupRef.current);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      if (!inViewRef.current || document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (
        !hoveredRef.current &&
        !focusedRef.current &&
        !dragState.current.active &&
        now >= pauseUntilRef.current
      ) {
        if (loop) {
          const period = cachedPeriodRef.current;
          if (period > 0) {
            floatScrollRef.current += speed * dt;
            if (floatScrollRef.current >= period) {
              floatScrollRef.current -= period;
            }
            track.scrollLeft = floatScrollRef.current;
            lastProgrammaticScrollRef.current = track.scrollLeft;
          }
        } else {
          const maxScroll = cachedMaxScrollRef.current;
          if (maxScroll > 2) {
            floatScrollRef.current += speed * dt * directionRef.current;
            if (floatScrollRef.current >= maxScroll) {
              floatScrollRef.current = maxScroll;
              directionRef.current = -1;
              pauseUntilRef.current = now + 1000;
            } else if (floatScrollRef.current <= 0) {
              floatScrollRef.current = 0;
              directionRef.current = 1;
              pauseUntilRef.current = now + 1000;
            }
            track.scrollLeft = floatScrollRef.current;
            lastProgrammaticScrollRef.current = track.scrollLeft;
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    const startRaf = () => {
      if (!rafId && inViewRef.current && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };

    const stopRaf = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries.some((e) => e.isIntersecting);
              if (inViewRef.current) {
                measure();
                startRaf();
              } else {
                stopRaf();
              }
            },
            { rootMargin: "120px" }
          )
        : null;

    if (io) {
      io.observe(track);
    } else {
      inViewRef.current = true;
      startRaf();
    }

    const onVisibility = () => {
      if (document.hidden) stopRaf();
      else startRaf();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopRaf();
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [prefersReducedMotion, items.length, speed, loop]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const track = trackRef.current;
    const dx = e.clientX - dragState.current.startX;
    let nextScroll = dragState.current.startScrollLeft - dx * 1.25;

    if (loop) {
      const period = firstGroupRef.current?.offsetWidth ?? 0;
      if (period > 0) {
        if (nextScroll < 0) {
          nextScroll += period;
          dragState.current.startScrollLeft += period;
        } else if (nextScroll >= period) {
          nextScroll -= period;
          dragState.current.startScrollLeft -= period;
        }
      }
    } else {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      nextScroll = Math.max(0, Math.min(maxScroll, nextScroll));
    }

    track.scrollLeft = nextScroll;
    lastProgrammaticScrollRef.current = track.scrollLeft;
    floatScrollRef.current = nextScroll;
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    pauseUntilRef.current = performance.now() + 450;
  };

  const nudgeScroll = (dir: -1 | 1) => {
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    if (!track || !firstGroup) return;

    const step = window.innerWidth < 640 ? 240 : 320;
    pauseUntilRef.current = performance.now() + 700;
    lastProgrammaticScrollRef.current = -1;

    if (loop) {
      const period = firstGroup.offsetWidth;
      if (period > 0) {
        if (dir === -1 && track.scrollLeft < step) {
          track.scrollLeft += period;
        } else if (dir === 1 && track.scrollLeft + step >= period * 1.85) {
          track.scrollLeft -= period;
        }
      }
    } else {
      directionRef.current = dir;
    }

    floatScrollRef.current = track.scrollLeft;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    // Ignore scroll events triggered by our own fractional rAF steps
    if (
      lastProgrammaticScrollRef.current >= 0 &&
      Math.abs(track.scrollLeft - lastProgrammaticScrollRef.current) <= 2
    ) {
      return;
    }

    if (loop && performance.now() >= pauseUntilRef.current) {
      const period = firstGroupRef.current?.offsetWidth ?? 0;
      if (period > 0 && track.scrollLeft >= period) {
        track.scrollLeft -= period;
        lastProgrammaticScrollRef.current = track.scrollLeft;
      }
    }

    floatScrollRef.current = track.scrollLeft;
  };

  return (
    <div>
      {(headerLeft || items.length > 1) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="min-w-0">{headerLeft}</div>
          <div className="flex shrink-0 items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => nudgeScroll(-1)}
              aria-label={prevLabel}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#17181E] text-[#0B0B0D] dark:text-white shadow-sm transition-colors hover:border-[#0B0B0D] dark:hover:border-[#C8F26B] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => nudgeScroll(1)}
              aria-label={nextLabel}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 dark:border-white/15 bg-white dark:bg-[#17181E] text-[#0B0B0D] dark:text-white shadow-sm transition-colors hover:border-[#0B0B0D] dark:hover:border-[#C8F26B] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      )}

      <div
        className="relative"
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
          endDrag();
        }}
        onFocusCapture={() => {
          focusedRef.current = true;
        }}
        onBlurCapture={() => {
          focusedRef.current = false;
        }}
      >
        {/* Subtle edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 sm:w-8 bg-gradient-to-r from-white dark:from-[#0F1014] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 bg-gradient-to-l from-white dark:from-[#0F1014] to-transparent"
        />

        <div
          ref={trackRef}
          style={{ scrollBehavior: "auto" }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onScroll={handleScroll}
          className={`no-scrollbar flex overflow-x-auto py-2 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Copy 1 */}
          <div
            ref={firstGroupRef}
            className={`flex shrink-0 gap-3 sm:gap-5 ${
              loop ? "pr-3 sm:pr-5" : "pr-1"
            }`}
          >
            {items.map((item) => (
              <div
                key={`${getKey(item)}-copy-0`}
                className={cardClassName}
              >
                {renderItem(item, 0)}
              </div>
            ))}
          </div>

          {/* Copy 2 (only rendered when infinite looping is enabled) */}
          {loop && (
            <div
              aria-hidden="true"
              className="flex shrink-0 gap-3 sm:gap-5 pr-3 sm:pr-5"
            >
              {items.map((item) => (
                <div
                  key={`${getKey(item)}-copy-1`}
                  className={cardClassName}
                >
                  {renderItem(item, 1)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
