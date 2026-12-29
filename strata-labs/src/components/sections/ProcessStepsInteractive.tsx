"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronDown,
  FileCheck2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

const STEP_NUMBERS = ["01", "02", "03", "04"] as const;

export function ProcessStepsInteractive() {
  const { c } = useLanguage();
  const proc = c.process;
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState<number | null>(0);
  const current = activeIdx !== null ? proc.steps[activeIdx] : null;
  const currentNumber = activeIdx !== null ? STEP_NUMBERS[activeIdx] : null;

  const goToNextStep = (nextIdx: number) => {
    setActiveIdx(nextIdx);
    requestAnimationFrame(() => {
      const el = stepRefs.current[nextIdx];
      if (el && window.innerWidth < 1024) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  };

  const renderStepDetail = (
    idx: number,
    step: (typeof proc.steps)[number],
    num: string
  ) => (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#141416] px-3 py-1 font-mono text-[10px] font-bold text-white">
            {proc.stepBadge} {num} / 04
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F5FA] px-3 py-1 font-mono text-[10px] font-semibold text-indigo-700">
            <Clock className="h-3 w-3" />
            {step.duration}
          </span>
        </div>
        <h4 className="mt-3 text-lg font-bold tracking-[-0.02em] text-[#141416] sm:text-xl">
          {step.title}
        </h4>

        <div className="mt-4 rounded-2xl border border-[#EFEFF4] bg-[#FAFAFC] p-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#64646E]">
            <FileCheck2 className="h-3.5 w-3.5 text-indigo-600" />
            {proc.prepHeading}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#141416]">
            {step.clientPrep}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between lg:col-span-7">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E] sm:text-[11px]">
            {proc.outputHeading}
          </p>
          <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
            {step.outputs.map((out) => (
              <li
                key={out}
                className="flex items-start gap-2.5 rounded-xl border border-[#F1F1F5] bg-[#FAFAFC] px-3.5 py-2.5 text-xs font-medium text-[#141416] sm:px-4 sm:py-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{out}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F1F5] pt-4">
          {idx < proc.steps.length - 1 ? (
            <button
              type="button"
              onClick={() => goToNextStep(idx + 1)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
            >
              {proc.nextStepLabel} ({STEP_NUMBERS[idx + 1]})
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <span className="font-mono text-[11px] text-emerald-700">
              {proc.doneNote}
            </span>
          )}

          <a
            href="#brief"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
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
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {proc.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[#141416] sm:text-4xl">
            {proc.title}
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[#64646E]">
          {proc.hint}
        </span>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        {proc.steps.map((step, idx) => {
          const isActive = idx === activeIdx;
          const num = STEP_NUMBERS[idx];
          return (
            <div
              key={num}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className="flex flex-col scroll-mt-20"
            >
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((curr) => (curr === idx ? null : idx))
                }
                aria-expanded={isActive}
                className={cn(
                  "flex h-full w-full flex-col justify-between rounded-[22px] border bg-white p-5 text-left transition-all cursor-pointer",
                  isActive
                    ? "border-[#141416] shadow-[0_14px_34px_rgba(20,20,22,0.08)] ring-1 ring-[#141416]"
                    : "border-[#E8E8EC] hover:border-[#C5C5D0]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors",
                        isActive
                          ? "bg-[#141416] text-white"
                          : "bg-[#F4F5FA] text-indigo-700"
                      )}
                    >
                      {num}
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#64646E]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold tracking-[-0.02em] text-[#141416]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64646E]">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#F1F1F5] pt-3 text-[11px] font-semibold text-[#141416]">
                  <span>{isActive ? proc.activeLabel : proc.detailLabel}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-[#64646E] transition-transform",
                      isActive && "rotate-180 text-[#141416]"
                    )}
                  />
                </div>
              </button>

              {/* MOBILE & TABLET INLINE ACCORDION — Opens directly below tapped step (zero scrolling needed!) */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden lg:hidden"
                  >
                    <div className="mt-3 rounded-[22px] border border-[#E2E4F0] bg-white p-5 shadow-[0_10px_28px_rgba(20,20,22,0.05)]">
                      {renderStepDetail(idx, step, num)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* DESKTOP FULL-WIDTH STEP DETAIL DRAWER (lg+) */}
      <AnimatePresence mode="wait">
        {activeIdx !== null && current && currentNumber && (
          <motion.div
            key={currentNumber}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 hidden rounded-[24px] border border-[#E8E8EC] bg-white p-6 shadow-[0_10px_30px_rgba(20,20,22,0.04)] lg:block sm:p-7"
          >
            {renderStepDetail(activeIdx, current, currentNumber)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
