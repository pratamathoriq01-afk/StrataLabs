"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FileCheck2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

const STEP_NUMBERS = ["01", "02", "03", "04"] as const;

export function ProcessStepsInteractive() {
  const { c } = useLanguage();
  const proc = c.process;
  const closeLabel = c.pillars.closeDetail;
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Desktop: null by default (calm 4-card overview); clicking active card or X closes smoothly.
  const [desktopOpenIdx, setDesktopOpenIdx] = useState<number | null>(null);

  // Mobile: active slide index (0-3) + collapsible detail drawer (closed by default so cards stay compact & swipeable).
  const [mobileSlideIdx, setMobileSlideIdx] = useState<number>(0);
  const [mobileDetailOpen, setMobileDetailOpen] = useState<boolean>(false);

  const mobileStep = proc.steps[mobileSlideIdx] ?? proc.steps[0];
  const mobileStepNum = STEP_NUMBERS[mobileSlideIdx] ?? "01";

  const goMobileSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(proc.steps.length - 1, nextIdx));
    if (clamped !== mobileSlideIdx) {
      setMobileSlideIdx(clamped);
      setMobileDetailOpen(false);
    }
  };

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
      if (dx < 0 && mobileSlideIdx < proc.steps.length - 1) {
        goMobileSlide(mobileSlideIdx + 1);
      } else if (dx > 0 && mobileSlideIdx > 0) {
        goMobileSlide(mobileSlideIdx - 1);
      }
    }
  };

  const renderDetailContent = (
    idx: number,
    step: (typeof proc.steps)[number],
    num: string,
    onClose: () => void,
    onNext: () => void,
    isMobileView: boolean
  ) => (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-indigo-600 px-2.5 py-1 font-sans text-[11px] font-bold tabular-nums text-white">
              {proc.stepBadge} {num} / 04
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#F4F5FA] px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
              <Clock className="h-3 w-3" />
              {step.duration}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            title={closeLabel}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E5E7F0] bg-white text-[#52525C] transition-colors hover:border-indigo-300 hover:bg-[#F5F6FF] hover:text-indigo-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!isMobileView && (
          <h4 className="mt-3 text-balance text-lg font-bold tracking-[-0.02em] text-[#18181B] sm:text-xl">
            {step.title}
          </h4>
        )}

        <div className="mt-4 rounded-xl bg-[#F7F8FC] p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700">
            <FileCheck2 className="h-3.5 w-3.5" />
            {proc.prepHeading}
          </p>
          <p className="mt-1.5 text-pretty text-xs leading-[1.65] text-[#18181B]">
            {step.clientPrep}
          </p>
        </div>
      </div>

      {/* Open Hairline Output Rows (De-Boxed Mekari Enterprise Style) */}
      <div className="flex flex-col justify-between lg:col-span-7">
        <div>
          <p className="text-xs font-semibold text-[#64646E]">
            {proc.outputHeading}
          </p>
          <ul className="mt-3 divide-y divide-[#F0F1F6] border-y border-[#F0F1F6]">
            {step.outputs.map((out) => (
              <li
                key={out}
                className="flex items-start gap-2.5 py-3 text-xs font-medium leading-[1.55] text-[#18181B] sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{out}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
          {idx < proc.steps.length - 1 ? (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
            >
              {proc.nextStepLabel} ({STEP_NUMBERS[idx + 1]})
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="text-xs font-semibold text-emerald-700">
              {proc.doneNote}
            </span>
          )}

          <a
            href="#brief"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(79,70,229,0.2)] transition-colors hover:bg-indigo-700"
          >
            {proc.startStep1Btn}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
            {proc.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
            {proc.title}
          </h2>
        </div>
        <span className="hidden text-xs text-[#64646E] lg:inline">
          {proc.hint}
        </span>
      </div>

      {/* MOBILE & TABLET (< lg): 01-04 Stepper + Full Overview Card (Swipeable!) + Collapsible Details */}
      <div className="mt-5 lg:hidden">
        <div
          role="tablist"
          aria-label={proc.eyebrow}
          className="grid grid-cols-4 gap-1.5 rounded-2xl border border-[#E5E6EC] bg-white p-1.5 shadow-2xs"
        >
          {STEP_NUMBERS.map((num, idx) => {
            const isActive = idx === mobileSlideIdx;
            const isDone = idx < mobileSlideIdx;
            return (
              <button
                key={num}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => goMobileSlide(idx)}
                className={cn(
                  "flex min-h-[44px] flex-col items-center justify-center rounded-xl py-1.5 transition-all cursor-pointer",
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : isDone
                      ? "bg-emerald-50/80 text-emerald-800"
                      : "text-[#52525C] hover:bg-[#F5F6FA]"
                )}
              >
                <span className="font-sans text-xs font-bold tabular-nums">
                  {num}
                </span>
                <span className="mt-0.5 text-[9px] font-medium opacity-85">
                  {proc.stepBadge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Swipeable Overview Card Matching Desktop Card Structure */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-3 touch-pan-y"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mobileStepNum}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative overflow-hidden rounded-2xl border bg-white p-5 transition-all",
                mobileDetailOpen
                  ? "border-indigo-500/45 shadow-[0_14px_34px_rgba(79,70,229,0.1)]"
                  : "border-[#E4E6F0] shadow-[0_8px_24px_rgba(24,24,27,0.04)]"
              )}
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-indigo-600" />

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 font-sans text-xs font-bold tabular-nums text-white">
                  {mobileStepNum}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#F4F5FA] px-2.5 py-1 text-[11px] font-medium text-[#52525C]">
                  <Clock className="h-3 w-3 text-indigo-600" />
                  {mobileStep.duration}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold tracking-[-0.015em] text-[#18181B]">
                {mobileStep.title}
              </h3>
              <p className="mt-2 text-pretty text-xs leading-[1.65] text-[#52525C]">
                {mobileStep.summary}
              </p>

              {/* Toggle Open / Close Details Button */}
              <button
                type="button"
                aria-expanded={mobileDetailOpen}
                onClick={() => setMobileDetailOpen((open) => !open)}
                className={cn(
                  "mt-4 flex min-h-[42px] w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer",
                  mobileDetailOpen
                    ? "border-indigo-200 bg-[#F5F6FF] text-indigo-700"
                    : "border-[#E6E7EE] bg-[#FAFAFC] text-[#18181B] hover:border-indigo-300"
                )}
              >
                <span>{mobileDetailOpen ? closeLabel : proc.detailLabel}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    mobileDetailOpen
                      ? "rotate-180 text-indigo-600"
                      : "text-[#64646E]"
                  )}
                />
              </button>

              {/* Smooth Collapsible Detail Drawer Inside Card */}
              <AnimatePresence initial={false}>
                {mobileDetailOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 border-t border-[#EFEFF6] pt-4">
                      {renderDetailContent(
                        mobileSlideIdx,
                        mobileStep,
                        mobileStepNum,
                        () => setMobileDetailOpen(false),
                        () => {
                          setMobileSlideIdx((i) =>
                            Math.min(proc.steps.length - 1, i + 1)
                          );
                          setMobileDetailOpen(true);
                        },
                        true
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live Pagination Dots + Mini Prev/Next Arrows */}
        <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5">
          <div className="flex items-center gap-1.5">
            {STEP_NUMBERS.map((num, idx) => (
              <button
                key={num}
                type="button"
                aria-label={`${proc.stepBadge} ${num}`}
                onClick={() => goMobileSlide(idx)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === mobileSlideIdx
                    ? "w-6 bg-indigo-600"
                    : "w-2 bg-[#CFCFD9]"
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-sans text-[11px] font-semibold tabular-nums text-[#64646E]">
              {mobileSlideIdx + 1} / {STEP_NUMBERS.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => goMobileSlide(mobileSlideIdx - 1)}
                disabled={mobileSlideIdx === 0}
                aria-label="Tahap sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E6EC] bg-white text-[#18181B] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goMobileSlide(mobileSlideIdx + 1)}
                disabled={mobileSlideIdx >= STEP_NUMBERS.length - 1}
                aria-label="Tahap selanjutnya"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E6EC] bg-white text-[#18181B] disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP 4-COLUMN STEP CARDS + COLLAPSIBLE DETAIL PANEL (lg+) */}
      <div className="hidden lg:block">
        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {proc.steps.map((step, idx) => {
            const isActive = desktopOpenIdx === idx;
            const num = STEP_NUMBERS[idx];
            return (
              <button
                key={num}
                type="button"
                onClick={() =>
                  setDesktopOpenIdx((prev) => (prev === idx ? null : idx))
                }
                aria-expanded={isActive}
                className={cn(
                  "relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600",
                  isActive
                    ? "border-indigo-500/45 shadow-[0_14px_34px_rgba(79,70,229,0.1)]"
                    : "border-[#E6E7EE] hover:border-indigo-300/70"
                )}
              >
                {isActive && (
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-indigo-600" />
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-xl font-sans text-xs font-bold tabular-nums transition-colors",
                        isActive
                          ? "bg-indigo-600 text-white"
                          : "bg-[#F4F5FA] text-indigo-700"
                      )}
                    >
                      {num}
                    </span>
                    <span className="text-[11px] font-medium text-[#64646E]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold tracking-[-0.015em] text-[#18181B]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty text-xs leading-[1.6] text-[#52525C]">
                    {step.summary}
                  </p>
                </div>

                <div
                  className={cn(
                    "mt-4 flex items-center justify-between border-t border-[#F1F1F5] pt-3 text-[11px] font-semibold",
                    isActive ? "text-indigo-700" : "text-[#52525C]"
                  )}
                >
                  <span>{isActive ? closeLabel : proc.detailLabel}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      isActive
                        ? "rotate-180 text-indigo-600"
                        : "text-[#8A8A96]"
                    )}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {desktopOpenIdx !== null && (
            <motion.div
              key={STEP_NUMBERS[desktopOpenIdx]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 rounded-2xl border border-[#E4E6F0] bg-white p-6 shadow-[0_12px_32px_rgba(24,24,27,0.05)] sm:p-7"
            >
              {renderDetailContent(
                desktopOpenIdx,
                proc.steps[desktopOpenIdx] ?? proc.steps[0],
                STEP_NUMBERS[desktopOpenIdx] ?? "01",
                () => setDesktopOpenIdx(null),
                () =>
                  setDesktopOpenIdx((prev) =>
                    prev === null
                      ? 0
                      : Math.min(proc.steps.length - 1, prev + 1)
                  ),
                false
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
