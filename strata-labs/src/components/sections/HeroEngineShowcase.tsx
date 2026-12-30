"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowUpRight, ArrowRight, Play, Pause } from "lucide-react";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import { NumberTicker } from "@/components/magicui/NumberTicker";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

const AUTO_SLIDE_MS = 5500;

const TAB_STATS: Record<
  ProjectSlug,
  {
    badge: string;
    stat1Val: number;
    stat1Prefix?: string;
    suffixKey?: "stocks" | "activeItems";
  }
> = {
  marginlab: {
    badge: "SAK EMKM",
    stat1Val: 10450,
    stat1Prefix: "Rp ",
  },
  equilens: {
    badge: "Live IDX",
    stat1Val: 841,
    suffixKey: "stocks",
  },
  "menu-digital": {
    badge: "QRIS + AI",
    stat1Val: 8,
    suffixKey: "activeItems",
  },
  "kasir-pos": {
    badge: "POS + AI",
    stat1Val: 735000,
    stat1Prefix: "Rp ",
  },
};

export function HeroEngineShowcase() {
  const { c, v8, localeMeta } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isInView = useInView(containerRef, { amount: 0.25 });
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const stat = TAB_STATS[activeProject.slug];
  const locStat = c.showcase.stats[activeProject.slug];
  const locProject = c.projects[activeProject.slug];
  const autoRunning = !isPaused && !isHovered && isInView;

  useEffect(() => {
    if (!autoRunning) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [autoRunning]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
      }
    }
  };

  const selectSlideFromBottom = (idx: number) => {
    setActiveIndex(idx);
    if (containerRef.current) {
      const top = containerRef.current.getBoundingClientRect().top;
      if (top < 72) {
        containerRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden rounded-3xl border border-[#E5E7F0] bg-[#F7F8FC] p-3.5 sm:p-5 lg:p-6"
    >
      <div className="dot-grid-subtle pointer-events-none absolute inset-0 opacity-35" />

      {/* Top Tab Bar: 2x2 grid on mobile, sleek inline tabs on sm+ */}
      <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Pilih Sistem Live Strata Labs"
          className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E6E8F2] bg-white p-1.5 shadow-2xs sm:inline-flex sm:flex-wrap"
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.slug}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative overflow-hidden rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 sm:px-4",
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-[#52525C] hover:bg-[#F5F6FA] hover:text-[#18181B]"
                )}
              >
                <span className="relative z-10 flex items-center justify-center gap-1.5 truncate">
                  <span className="font-sans text-[11px] font-bold tabular-nums opacity-75">
                    {project.number}
                  </span>
                  <span className="truncate">{project.shortTitle}</span>
                </span>
                {isActive && autoRunning && (
                  <motion.span
                    key={`progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: AUTO_SLIDE_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "left" }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-emerald-300"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Putar auto-slide" : "Jeda auto-slide"}
            title={isPaused ? "Lanjutkan geser otomatis" : "Jeda geser otomatis"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E8F2] bg-white text-[#18181B] shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-700 cursor-pointer"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>

          <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6E8F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {c.showcase.topBadge}
          </div>
        </div>
      </div>

      {/* Single Clean White Stage With Locked Min-Height (Zero Vertical Jump / CLS=0!) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 mt-3.5 flex min-h-[600px] touch-pan-y items-center overflow-hidden rounded-2xl border border-[#E8EAF2] bg-white p-5 shadow-[0_12px_34px_rgba(24,24,27,0.04)] sm:mt-4 sm:min-h-[540px] sm:p-6 lg:min-h-[390px] lg:p-7"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="grid w-full items-center gap-6 lg:grid-cols-12"
          >
            <div className="min-w-0 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-indigo-600">
                  {activeProject.number} · {localeMeta.categories[activeProject.slug]}
                </span>
                <span className="rounded-lg bg-[#F4F5FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#52525C]">
                  {stat.badge}
                </span>
              </div>

              <h3 className="mt-2.5 text-balance text-2xl font-extrabold tracking-[-0.02em] text-[#18181B] sm:text-[28px]">
                {activeProject.title}
              </h3>
              <p className="mt-2 text-pretty text-sm leading-[1.65] text-[#52525C]">
                {locProject.tagline}
              </p>

              {/* Open Hairline Metric Strip (De-boxed, Tabular Sans) */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[#F0F1F6] py-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#64646E]">
                    {locStat.stat1Label}
                  </p>
                  <p className="mt-1 font-sans text-base font-bold tabular-nums text-[#18181B]">
                    <NumberTicker
                      value={stat.stat1Val}
                      prefix={stat.stat1Prefix}
                      suffix={
                        stat.suffixKey
                          ? v8.showcaseSuffixes[stat.suffixKey]
                          : undefined
                      }
                    />
                  </p>
                </div>
                <div className="min-w-0 border-l border-[#F0F1F6] pl-4">
                  <p className="text-[11px] font-medium text-[#64646E]">
                    {locStat.stat2Label}
                  </p>
                  <p className="mt-1 font-sans text-sm font-bold tabular-nums text-emerald-700 sm:text-[15px]">
                    {locStat.stat2Text}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap sm:items-center">
                {activeProject.isInternalDemo ? (
                  <Link
                    href={activeProject.liveUrl}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(79,70,229,0.2)] transition-colors hover:bg-indigo-700"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    {c.showcase.openDemo}
                  </Link>
                ) : (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(79,70,229,0.2)] transition-colors hover:bg-indigo-700"
                  >
                    {c.showcase.openDemo}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DCE0EC] bg-white px-4 py-2.5 text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-[#F5F6FF]"
                >
                  {c.showcase.caseStudy}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ProjectPreview slug={activeProject.slug} expanded />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls Strip */}
      <div className="relative z-10 mt-3.5 flex items-center justify-between gap-3 px-1 text-xs text-[#52525C]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`Slide ${idx + 1}: ${p.title}`}
                onClick={() => selectSlideFromBottom(idx)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === activeIndex
                    ? "w-6 bg-indigo-600"
                    : "w-2 bg-[#C8CAD8] hover:bg-[#8E92A8]"
                )}
              />
            ))}
          </div>
          <span className="hidden text-[11px] sm:inline">
            {isHovered && !isPaused
              ? c.showcase.autoSlideHover
              : isPaused
                ? c.showcase.autoSlidePaused
                : c.showcase.autoSlideActive}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-sans text-[11px] font-semibold tabular-nums text-[#52525C]">
            {activeIndex + 1} / {PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Putar auto-slide" : "Jeda auto-slide"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E6E8F2] bg-white text-[#18181B] shadow-2xs sm:hidden cursor-pointer"
          >
            {isPaused ? (
              <Play className="h-3 w-3 fill-current" />
            ) : (
              <Pause className="h-3 w-3" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
