"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Layers,
  Cpu,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface PillarMeta {
  number: string;
  title: string;
  mobileShort: string;
  icon: typeof Calculator;
  proofHref: string;
  recommendedFormat: string;
}

const PILLARS: PillarMeta[] = [
  {
    number: "01",
    title: "Finance Logic",
    mobileShort: "Finance",
    icon: Calculator,
    proofHref: "/projects/marginlab",
    recommendedFormat: "Dashboard Profit & Laporan Otomatis",
  },
  {
    number: "02",
    title: "Operational Systems",
    mobileShort: "Ops & POS",
    icon: Layers,
    proofHref: "/projects/kasir-pos",
    recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
  },
  {
    number: "03",
    title: "Data & AI Engineering",
    mobileShort: "Data & AI",
    icon: Cpu,
    proofHref: "/projects/equilens",
    recommendedFormat: "Automasi & AI Agent Bisnis",
  },
];

export function PillarsInteractive() {
  const { c } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const activePillar = PILLARS[selectedIndex] ?? PILLARS[0];
  const activeLoc = c.pillars.items[selectedIndex] ?? c.pillars.items[0];
  const ActiveIcon = activePillar.icon;

  const renderDetailContent = (
    pillar: PillarMeta,
    locItem: (typeof c.pillars.items)[number]
  ) => (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700">
          {c.pillars.detailPrefix} {pillar.number} · {pillar.title}
        </span>
        <h4 className="mt-3 text-base font-bold tracking-[-0.02em] text-[#141416] sm:text-lg">
          {c.pillars.problemHeading}
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-[#64646E] sm:text-sm">
          {locItem.businessProblem}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
          <Link
            href={pillar.proofHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
          >
            {locItem.proofLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={`?format=${encodeURIComponent(pillar.recommendedFormat)}#brief`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDDDE4] bg-white px-4 py-2 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416]"
          >
            {c.pillars.discussBtn}
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E] sm:text-[11px]">
          {c.pillars.deliverablesHeading}
        </p>
        <div className="mt-2.5 grid gap-2 sm:mt-3 sm:grid-cols-2 sm:gap-2.5">
          {locItem.deliverables.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-white bg-white/90 p-3 text-xs leading-relaxed font-medium text-[#141416] shadow-2xs sm:p-3.5"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2 md:mb-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {c.pillars.eyebrow}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-3xl">
            {c.pillars.title}
          </h2>
        </div>
        <span className="hidden font-mono text-[11px] text-[#64646E] md:inline">
          {c.pillars.hint}
        </span>
      </div>

      {/* MOBILE-NATIVE IN-PLACE SEGMENTED TAB SWITCHER (< md) — Zero elongation, zero scroll jump! */}
      <div className="md:hidden">
        <div
          role="tablist"
          aria-label={c.pillars.eyebrow}
          className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[#E5E6EC] bg-white p-1.5 shadow-2xs"
        >
          {PILLARS.map((pillar, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={pillar.number}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl px-2 py-2.5 text-center transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#141416] text-white shadow-xs"
                    : "text-[#64646E] hover:bg-[#F5F6FA] hover:text-[#141416]"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-bold",
                    isSelected ? "text-emerald-300" : "text-indigo-600"
                  )}
                >
                  {pillar.number}
                </span>
                <span className="mt-0.5 text-[11px] font-bold leading-tight">
                  {pillar.mobileShort}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.number}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 rounded-[24px] border border-[#DFE2F7] bg-gradient-to-br from-[#F7F8FF] via-white to-[#F4FBF8] p-5 shadow-xs"
          >
            <div className="flex items-center gap-3 border-b border-[#EAECF7] pb-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141416] text-white">
                <ActiveIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  {activePillar.number} · {c.pillars.detailPrefix}
                </p>
                <h3 className="text-base font-extrabold tracking-[-0.02em] text-[#141416]">
                  {activePillar.title}
                </h3>
              </div>
            </div>

            <p className="mt-3.5 text-xs leading-relaxed font-medium text-[#141416]">
              {activeLoc.summary}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#64646E]">
              {activeLoc.businessProblem}
            </p>

            <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
              {c.pillars.deliverablesHeading}
            </p>
            <ul className="mt-2 space-y-2">
              {activeLoc.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-white bg-white/95 px-3 py-2.5 text-xs leading-snug font-medium text-[#141416] shadow-2xs"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-2 pt-1">
              <Link
                href={activePillar.proofHref}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#141416] px-4 py-2.5 text-xs font-semibold text-white"
              >
                {activeLoc.proofLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`?format=${encodeURIComponent(activePillar.recommendedFormat)}#brief`}
                className="inline-flex items-center justify-center rounded-full border border-[#DDDDE4] bg-white px-4 py-2.5 text-xs font-semibold text-[#141416]"
              >
                {c.pillars.discussBtn}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DESKTOP 3-COLUMN CARDS + FULL-WIDTH DETAIL DRAWER (md+) */}
      <div className="hidden md:block">
        <div className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const locItem = c.pillars.items[idx];
            const isSelected = selectedIndex === idx;

            return (
              <button
                key={pillar.number}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-expanded={isSelected}
                className={cn(
                  "group flex h-full flex-col justify-between rounded-[24px] border bg-white p-6 text-left transition-all cursor-pointer",
                  isSelected
                    ? "border-[#141416] shadow-[0_14px_36px_rgba(20,20,22,0.08)] ring-1 ring-[#141416]"
                    : "border-[#E8E8EC] shadow-[0_6px_24px_rgba(20,20,22,0.025)] hover:border-[#C5C5D0]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-indigo-600">
                      {pillar.number}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
                        isSelected
                          ? "border-[#141416] bg-[#141416] text-white"
                          : "border-[#EFEFF3] bg-[#FAFAFC] text-[#141416]"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-[#141416]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64646E]">
                    {locItem.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F1F1F5] pt-3.5 text-xs font-semibold text-[#141416]">
                  <span>
                    {isSelected ? c.pillars.closeDetail : c.pillars.openDetail}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-[#64646E] transition-transform duration-200",
                      isSelected && "rotate-180 text-[#141416]"
                    )}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 rounded-[24px] border border-[#DFE2F7] bg-gradient-to-br from-[#F7F8FF] via-white to-[#F4FBF8] p-6 shadow-xs sm:p-7"
          >
            {renderDetailContent(activePillar, activeLoc)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
