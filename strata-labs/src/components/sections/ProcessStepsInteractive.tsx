"use client";

import { useState } from "react";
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
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = proc.steps[activeIdx];
  const currentNumber = STEP_NUMBERS[activeIdx];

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

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                "flex h-full flex-col justify-between rounded-[22px] border bg-white p-5 text-left transition-all cursor-pointer",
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
          );
        })}
      </div>

      {/* Step Detail Drawer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNumber}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-[24px] border border-[#E8E8EC] bg-white p-6 shadow-[0_10px_30px_rgba(20,20,22,0.04)] sm:p-7"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#141416] px-3 py-1 font-mono text-[10px] font-bold text-white">
                  {proc.stepBadge} {currentNumber} / 04
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F5FA] px-3 py-1 font-mono text-[10px] font-semibold text-indigo-700">
                  <Clock className="h-3 w-3" />
                  {current.duration}
                </span>
              </div>
              <h4 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#141416]">
                {current.title}
              </h4>

              <div className="mt-4 rounded-2xl border border-[#EFEFF4] bg-[#FAFAFC] p-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#64646E]">
                  <FileCheck2 className="h-3.5 w-3.5 text-indigo-600" />
                  {proc.prepHeading}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#141416]">
                  {current.clientPrep}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64646E]">
                  {proc.outputHeading}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {current.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-start gap-2.5 rounded-xl border border-[#F1F1F5] bg-[#FAFAFC] px-4 py-3 text-xs font-medium text-[#141416]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F1F5] pt-4">
                {activeIdx < proc.steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
                  >
                    {proc.nextStepLabel} ({STEP_NUMBERS[activeIdx + 1]})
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
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
