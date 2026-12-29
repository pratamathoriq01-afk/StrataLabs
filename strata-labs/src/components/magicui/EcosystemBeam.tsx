"use client";

import { motion } from "framer-motion";
import {
  UtensilsCrossed,
  Calculator,
  ReceiptText,
  BarChart3,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Connected System Architecture Diagram (Unwrapped to breathe directly inside
 * the full-bleed soft lavender band, Mekari enterprise style).
 */
export function EcosystemBeam() {
  const { t, c } = useLanguage();

  return (
    <div className="w-full min-w-0">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
          {t.sections.beamEyebrow}
        </p>
        <h2 className="mt-2 text-balance text-[clamp(1.45rem,2.6vw,2.15rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
          {t.sections.beamTitle}
        </h2>
        <p className="mt-2.5 text-pretty text-sm leading-[1.68] text-[#52525C]">
          {t.sections.beamSub}
        </p>
      </div>

      {/* Animated Beam Diagram — Direct inside band, zero double white card! */}
      <div className="relative mt-8 sm:mt-10">
        {/* Desktop Animated SVG Beams */}
        <svg
          viewBox="0 0 900 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="beamGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0" />
              <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Higher-contrast static guide paths */}
          <path d="M 240 60 C 330 60, 350 110, 420 110" stroke="#C7CBEF" strokeWidth="2" />
          <path d="M 240 160 C 330 160, 350 110, 420 110" stroke="#C7CBEF" strokeWidth="2" />
          <path d="M 480 110 C 550 110, 570 60, 660 60" stroke="#C7CBEF" strokeWidth="2" />
          <path d="M 480 110 C 550 110, 570 160, 660 160" stroke="#C7CBEF" strokeWidth="2" />

          {/* Glowing animated beams */}
          <motion.path
            d="M 240 60 C 330 60, 350 110, 420 110"
            stroke="url(#beamGrad1)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0.28, pathOffset: 0 }}
            animate={{ pathOffset: [0, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M 240 160 C 330 160, 350 110, 420 110"
            stroke="url(#beamGrad2)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0.28, pathOffset: 0 }}
            animate={{ pathOffset: [0, 1] }}
            transition={{
              duration: 2.6,
              delay: 0.7,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.path
            d="M 480 110 C 550 110, 570 60, 660 60"
            stroke="url(#beamGrad2)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0.28, pathOffset: 0 }}
            animate={{ pathOffset: [0, 1] }}
            transition={{
              duration: 2.6,
              delay: 0.35,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.path
            d="M 480 110 C 550 110, 570 160, 660 160"
            stroke="url(#beamGrad1)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0.28, pathOffset: 0 }}
            animate={{ pathOffset: [0, 1] }}
            transition={{
              duration: 2.6,
              delay: 1.05,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </svg>

        <div className="relative z-10 grid items-center gap-4 md:grid-cols-3 md:gap-6">
          {/* Left Inputs */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-3 rounded-2xl border border-[#E4E6F5] bg-white p-4 shadow-[0_6px_20px_rgba(49,46,129,0.05)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <UtensilsCrossed className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-amber-800">
                  {c.beam.input1Eyebrow}
                </p>
                <p className="truncate text-sm font-bold text-[#18181B]">
                  {c.beam.input1Title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#E4E6F5] bg-white p-4 shadow-[0_6px_20px_rgba(49,46,129,0.05)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Calculator className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-emerald-700">
                  {c.beam.input2Eyebrow}
                </p>
                <p className="truncate text-sm font-bold text-[#18181B]">
                  {c.beam.input2Title}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Flow Connector: Inputs -> Core */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center py-0.5 md:hidden"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#D4D8FA] bg-white text-indigo-600 shadow-2xs">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </span>
          </div>

          {/* Center Core Hub — Deep Indigo Enterprise Gradient (Zero Pitch-Black Box!) */}
          <div className="flex justify-center">
            <div className="w-full max-w-[260px] rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4338CA] p-5 text-center text-white shadow-[0_18px_40px_rgba(49,46,129,0.25)]">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-emerald-300">
                <ReceiptText className="h-5 w-5" />
              </span>
              <p className="mt-3 text-[11px] font-semibold text-indigo-200">
                {c.beam.coreEyebrow}
              </p>
              <p className="mt-1 text-base font-extrabold tracking-[-0.015em]">
                ServeCore POS Hub
              </p>
              <p className="mt-1 text-xs text-indigo-100/80">
                {c.beam.coreSub}
              </p>
            </div>
          </div>

          {/* Mobile Flow Connector: Core -> Outputs */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center py-0.5 md:hidden"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-600 shadow-2xs">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce [animation-delay:250ms]" />
            </span>
          </div>

          {/* Right Outputs */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-3 rounded-2xl border border-[#E4E6F5] bg-white p-4 shadow-[0_6px_20px_rgba(49,46,129,0.05)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <BarChart3 className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-sky-700">
                  {c.beam.output1Eyebrow}
                </p>
                <p className="truncate text-sm font-bold text-[#18181B]">
                  {c.beam.output1Title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#E4E6F5] bg-white p-4 shadow-[0_6px_20px_rgba(49,46,129,0.05)]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-indigo-700">
                  {c.beam.output2Eyebrow}
                </p>
                <p className="truncate text-sm font-bold text-[#18181B]">
                  {c.beam.output2Title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
