"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileSnapCarouselProps {
  children: React.ReactNode;
  itemCount: number;
  /** Tailwind breakpoint class where the carousel switches to a static grid, e.g. "md" or "sm" */
  gridFrom?: "sm" | "md";
  /** Desktop grid classes applied at/above gridFrom */
  desktopGridClassName: string;
  /** Width class for each slide on mobile so the next card peeks clearly */
  slideClassName?: string;
  className?: string;
  ariaLabel?: string;
}

/**
 * Reusable mobile-native horizontal snap carousel with card peek,
 * real-time pagination dots, and prev/next buttons — zero negative margins,
 * zero horizontal page wobble, seamless switch to desktop grid.
 */
export function MobileSnapCarousel({
  children,
  itemCount,
  gridFrom = "md",
  desktopGridClassName,
  slideClassName = "w-[85%] max-w-[360px]",
  className,
  ariaLabel = "Carousel",
}: MobileSnapCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const items = React.Children.toArray(children);

  const updateActiveFromScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.children.length === 0) return;

    const scrollLeft = Math.abs(el.scrollLeft);
    let closestIdx = 0;
    let smallestDist = Number.POSITIVE_INFINITY;

    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - scrollLeft);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = i;
      }
    }
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveFromScroll);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", onScroll);
    };
  }, [updateActiveFromScroll]);

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(itemCount - 1, idx));
    const el = scrollerRef.current;
    if (!el) return;
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({
        left: target.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const hideOnDesktopClass = gridFrom === "sm" ? "sm:hidden" : "md:hidden";
  const resetDesktopTrackClass =
    gridFrom === "sm"
      ? "sm:grid sm:overflow-visible sm:pb-0"
      : "md:grid md:overflow-visible md:pb-0";
  const resetDesktopSlideClass =
    gridFrom === "sm"
      ? "sm:w-auto sm:max-w-none sm:shrink"
      : "md:w-auto md:max-w-none md:shrink";

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={scrollerRef}
        role="region"
        aria-label={ariaLabel}
        className={cn(
          "flex w-full snap-x snap-mandatory gap-3.5 overflow-x-auto pb-1 no-scrollbar",
          resetDesktopTrackClass,
          desktopGridClassName
        )}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={cn(
              "shrink-0 snap-start",
              slideClassName,
              resetDesktopSlideClass
            )}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Live Mobile Pagination Dots + Mini Prev/Next Controls */}
      <div
        className={cn(
          "mt-4 flex items-center justify-between gap-3 px-0.5",
          hideOnDesktopClass
        )}
      >
        <div className="flex items-center gap-1.5" role="tablist">
          {Array.from({ length: itemCount }).map((_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${idx + 1} / ${itemCount}`}
                onClick={() => scrollToSlide(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-200 cursor-pointer",
                  active
                    ? "w-6 bg-[#141416]"
                    : "w-2 bg-[#CFCFD9] hover:bg-[#9B9BA8]"
                )}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#64646E]">
            {activeIndex + 1} / {itemCount}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Sebelumnya"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E6EC] bg-white text-[#141416] transition-colors hover:border-[#141416] disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= itemCount - 1}
              aria-label="Selanjutnya"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E6EC] bg-white text-[#141416] transition-colors hover:border-[#141416] disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
