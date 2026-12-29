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
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

const STEP_NUMBERS = ["01", "02", "03", "04"] as const;

export function ProcessStepsInteractive() {
  const { c } = useLanguage();
  const proc = c.process;
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = proc.steps[activeIdx] ?? proc.steps[0];
  const currentNumber = STEP_NUMBERS[activeIdx] ?? "01";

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
      if (dx < 0 && activeIdx < proc.steps.length - 1) {
        setActiveIdx(activeIdx + 1);
      } else if (dx > 0 && activeIdx > 0) {
        setActiveIdx(activeIdx - 1);
      }
    }
  };

  const renderStepDetail = (
    idx: number,
    step: (typeof proc.steps)[number],
    num: string
  ) => (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-indigo-600 px-2.5 py-1 font-sans text-[11px] font-bold tabular-nums text-white">
            {proc.stepBadge} {num} / 04
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F4F5FA] px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
            <Clock className="h-3 w-3" />
            {step.duration}
          </span>
        </div>
        <h4 className="mt-3 text-balance text-lg font-bold tracking-[-0.02em] text-[#18181B] sm:text-xl">
          {step.title}
        </h4>
        <p className="mt-1.5 text-pretty text-xs leading-[1.65] text-[#52525C] lg:hidden">
          {step.summary}
        </p>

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
              onClick={() => setActiveIdx(idx + 1)}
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

      {/* MOBILE & TABLET TOUCH-SWIPE + TAP 4-STEP STEPPER (< lg) */}
      <div className="mt-5 lg:hidden">
        <div
          role="tablist"
          aria-label={proc.eyebrow}
          className="grid grid-cols-4 gap-1.5 rounded-2xl border border-[#E5E6EC] bg-white p-1.5 shadow-2xs"
        >
          {STEP_NUMBERS.map((num, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <button
                key={num}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "flex min-h-[44px] flex-col items-center justify-center rounded-xl py-1.5 transition-all cursor-pointer",
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : isDone
                      ? "bg-emerald-50/80 text-emerald-800"
                      : "text-[#52525C] hover:bg-[#F5F6FA]"
                )}
              >
                <span className="font-sans text-xs font-bold tabular-nums">{num}</span>
                <span className="mt-0.5 text-[9px] font-medium opacity-85">
                  {proc.stepBadge}
                </span>
              </button>
            );
          })}
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-3 touch-pan-y"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentNumber}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-[#E4E6F0] bg-white p-5 shadow-[0_10px_28px_rgba(24,24,27,0.04)]"
            >
              {renderStepDetail(activeIdx, current, currentNumber)}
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
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === activeIdx ? "w-6 bg-indigo-600" : "w-2 bg-[#CFCFD9]"
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-sans text-[11px] font-semibold tabular-nums text-[#64646E]">
              {activeIdx + 1} / {STEP_NUMBERS.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                disabled={activeIdx === 0}
                aria-label="Tahap sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E6EC] bg-white text-[#18181B] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((i) => Math.min(STEP_NUMBERS.length - 1, i + 1))
                }
                disabled={activeIdx >= STEP_NUMBERS.length - 1}
                aria-label="Tahap selanjutnya"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E6EC] bg-white text-[#18181B] disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP 4-COLUMN STEP CARDS + CLEAN DETAIL PANEL (lg+) */}
      <div className="hidden lg:block">
        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {proc.steps.map((step, idx) => {
            const isActive = idx === activeIdx;
            const num = STEP_NUMBERS[idx];
            return (
              <button
                key={num}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-expanded={isActive}
                className={cn(
                  "relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600",
                  isActive
                    ? "border-indigo-500/45 shadow-[0_14px_34px_rgba(79,70,229,0.1)]"
                    : "border-[#E6E7EE] hover:border-indigo-300/70"
                )}
              >
                {/* Thin Top Enterprise Indigo Accent Bar on Active Card */}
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
                  <span>{isActive ? proc.activeLabel : proc.detailLabel}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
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
          <motion.div
            key={currentNumber}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 rounded-2xl border border-[#E6E7EE] bg-white p-6 shadow-[0_10px_30px_rgba(24,24,27,0.04)] sm:p-7"
          >
            {renderStepDetail(activeIdx, current, currentNumber)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
