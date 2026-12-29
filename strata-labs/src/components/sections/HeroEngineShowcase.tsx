"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
    stat1Suffix?: string;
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
    stat1Suffix: "+",
  },
  "menu-digital": {
    badge: "QRIS + AI",
    stat1Val: 8,
    stat1Suffix: " item",
  },
  "kasir-pos": {
    badge: "PSAK 118",
    stat1Val: 735000,
    stat1Prefix: "Rp ",
  },
};

export function HeroEngineShowcase() {
  const { c } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const stat = TAB_STATS[activeProject.slug];
  const locStat = c.showcase.stats[activeProject.slug];
  const locProject = c.projects[activeProject.slug];
  const autoRunning = !isPaused && !isHovered;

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
      className="mist-hero relative scroll-mt-20 overflow-hidden rounded-[26px] border border-[#E8E8EC] p-4 shadow-[0_20px_60px_rgba(20,20,22,0.04)] sm:rounded-[28px] sm:p-6 lg:p-8"
    >
      <div className="dot-grid-subtle pointer-events-none absolute inset-0 opacity-45" />

      {/* Top Tab Bar: Crisp 2x2 grid on small mobile, clean inline pill bar on sm+ */}
      <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Pilih Sistem Live Strata Labs"
          className="grid grid-cols-2 gap-1 rounded-2xl border border-white/80 bg-white/85 p-1 shadow-sm backdrop-blur-md sm:inline-flex sm:flex-wrap sm:rounded-full"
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
                  "relative overflow-hidden rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416] sm:rounded-full sm:px-3.5 sm:py-1.5",
                  isActive
                    ? "bg-[#141416] text-white shadow-sm"
                    : "text-[#52525C] hover:text-[#141416]"
                )}
              >
                <span className="relative z-10 flex items-center justify-center gap-1.5 truncate">
                  <span className="font-mono text-[10px] opacity-65">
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
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-emerald-400"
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#141416] shadow-sm backdrop-blur-md transition-colors hover:bg-white cursor-pointer"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#141416] shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {c.showcase.topBadge}
          </div>
        </div>
      </div>

      {/* Floating Frosted Glass Engine Window (Touch-Swipeable, Zero Horizontal X-Shift Wobble) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 mt-4 touch-pan-y overflow-hidden rounded-[22px] border border-white/90 bg-white/95 p-5 shadow-[0_14px_40px_rgba(20,20,22,0.06)] backdrop-blur-md sm:mt-5 sm:p-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-6 lg:grid-cols-12"
          >
            <div className="min-w-0 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                  {activeProject.number} · {activeProject.category}
                </span>
                <span className="rounded-full bg-[#F3F4F8] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#52525C]">
                  {stat.badge}
                </span>
              </div>

              <h2 className="mt-3 text-balance text-2xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-3xl">
                {activeProject.title}
              </h2>
              <p className="mt-2 text-pretty text-sm leading-[1.6] text-[#52525C]">
                {locProject.tagline}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#ECECF0] bg-[#FAFAFC] p-3">
                  <p className="font-mono text-[10px] text-[#64646E]">
                    {locStat.stat1Label}
                  </p>
                  <p className="mt-1 font-mono text-base font-bold text-[#141416]">
                    <NumberTicker
                      value={stat.stat1Val}
                      prefix={stat.stat1Prefix}
                      suffix={stat.stat1Suffix}
                    />
                  </p>
                </div>
                <div className="rounded-xl border border-[#ECECF0] bg-[#FAFAFC] p-3">
                  <p className="font-mono text-[10px] text-[#64646E]">
                    {locStat.stat2Label}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-emerald-700 sm:text-sm">
                    {locStat.stat2Text}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {activeProject.isInternalDemo ? (
                  <Link
                    href={activeProject.liveUrl}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    {c.showcase.openDemo}
                  </Link>
                ) : (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                  >
                    {c.showcase.openDemo}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E2E2E8] bg-white px-4 py-2 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416]"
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

      {/* Bottom Controls Strip (Deduped: focuses cleanly on interactive slide controls) */}
      <div className="relative z-10 mt-4 flex items-center justify-between gap-3 px-1 text-xs text-[#52525C]">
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
                    ? "w-6 bg-[#141416]"
                    : "w-2 bg-[#C8C8D4] hover:bg-[#8E8E9E]"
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
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#52525C]">
            {activeIndex + 1} / {PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Putar auto-slide" : "Jeda auto-slide"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#141416] shadow-2xs sm:hidden cursor-pointer"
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
