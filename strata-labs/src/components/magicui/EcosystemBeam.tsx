"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  UtensilsCrossed,
  Calculator,
  ReceiptText,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Play,
  Pause,
} from "lucide-react";
import {
  IsometricPlatformStack,
  type PlatformLayerLabel,
} from "@/components/visuals/IsometricArtwork";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

const AUTO_CYCLE_MS = 4500;
const LAYER_ICONS = [UtensilsCrossed, Calculator, ReceiptText, Sparkles] as const;
const LAYER_IDS = ["order", "costing", "core", "insights"] as const;

export function EcosystemBeam() {
  const { t, c, v8 } = useLanguage();
  const arch = v8.architecture;

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });

  const [visualLayer, setVisualLayer] = useState<number>(0);
  const [openLayer, setOpenLayer] = useState<number | null>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const autoRunning = !isPaused && !isHovered && isInView;

  // Auto-cycle ONLY the 3D diagram + fixed-height flow card while in view (ZERO accordion height shift!)
  useEffect(() => {
    if (!autoRunning) return;
    const timer = setInterval(() => {
      setVisualLayer((prev) => (prev + 1) % 4);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [autoRunning]);

  const stackLabels: PlatformLayerLabel[] = arch.layers.map((layer) => ({
    tag: layer.stackTag,
    title: layer.stackTitle,
    metric: "",
  }));

  const current = arch.layers[visualLayer] ?? arch.layers[0];
  const currentId = LAYER_IDS[visualLayer] ?? "order";

  const handleAccordionClick = (idx: number) => {
    setVisualLayer(idx);
    setOpenLayer((prev) => (prev === idx ? null : idx));
  };

  const handleSlabSelect = (idx: number) => {
    setVisualLayer(idx);
    setOpenLayer(idx);
  };

  return (
    <div
      ref={sectionRef}
      id="arsitektur"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="scroll-mt-24 w-full min-w-0"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
            {t.sections.beamEyebrow}
          </p>
          <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
            {t.sections.beamTitle}
          </h2>
          <p className="mt-2.5 text-pretty text-sm leading-[1.68] text-[#52525C]">
            {t.sections.beamSub}
          </p>
        </div>

        {/* Auto-Cycle Play/Pause Control */}
        <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCE0F2] bg-white px-3 py-1.5 text-xs font-medium text-[#52525C] shadow-2xs">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? arch.autoCycling : arch.paused}
            className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#F4F3FF] text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white cursor-pointer"
          >
            {isPaused ? (
              <Play className="h-3 w-3 fill-current" />
            ) : (
              <Pause className="h-3 w-3" />
            )}
          </button>
          <span className="text-[11px] font-semibold text-[#3F3F46]">
            {isPaused
              ? arch.paused
              : isHovered
                ? arch.pausedHover
                : arch.autoCycling}
          </span>
        </div>
      </div>

      {/* Split 2-Column Layout */}
      <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Free Open/Close Interactive 4-Layer Accordion */}
        <div className="min-w-0 divide-y divide-[#E2E4F2] border-y border-[#E2E4F2] lg:col-span-5">
          {arch.layers.map((layer, idx) => {
            const isOpen = openLayer === idx;
            const isHighlighted = visualLayer === idx;
            const Icon = LAYER_ICONS[idx] ?? Sparkles;

            return (
              <div key={LAYER_IDS[idx]} className="relative py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleAccordionClick(idx)}
                  className="group flex w-full items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                        isHighlighted
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "border border-[#E4E6F0] bg-white text-[#52525C] group-hover:border-indigo-300 group-hover:text-indigo-700"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-indigo-600">
                        {layer.eyebrow}
                      </p>
                      <h3
                        className={cn(
                          "truncate text-sm font-bold tracking-[-0.015em] sm:text-[15px]",
                          isHighlighted ? "text-[#18181B]" : "text-[#3F3F46]"
                        )}
                      >
                        {layer.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#64646E] transition-transform duration-200",
                      isOpen && "rotate-180 text-indigo-600"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pl-12 pr-2">
                        <p className="text-pretty text-xs leading-[1.65] text-[#52525C] sm:text-[13px]">
                          {layer.desc}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {layer.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-xs font-medium text-[#18181B] sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {isHighlighted && autoRunning && (
                  <motion.span
                    key={`arch-prog-${visualLayer}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: AUTO_CYCLE_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "left" }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-indigo-500/80"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Labeled 3D Isometric Platform Stack + Live Data-Flow Callout */}
        <div className="min-w-0 lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl border border-[#E2E4F5] bg-white p-5 shadow-[0_20px_54px_rgba(49,46,129,0.08)] sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#F1F2F7] pb-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="truncate text-xs font-bold text-[#18181B]">
                  {current.title}
                </span>
              </div>
              <span className="shrink-0 rounded-lg bg-[#F4F3FF] px-2.5 py-0.5 font-sans text-[11px] font-semibold tabular-nums text-indigo-700">
                {visualLayer + 1} / {arch.layers.length}
              </span>
            </div>

            <div className="mx-auto mt-3 w-full">
              <IsometricPlatformStack
                activeLayer={visualLayer}
                onSelectLayer={handleSlabSelect}
                labels={stackLabels}
              />
            </div>

            {/* Fixed-Height Live Data-Flow Box (Zero Height Jump Between Layers!) */}
            <div className="mt-3 flex min-h-[126px] flex-col justify-between rounded-2xl border border-[#E8EAF6] bg-[#F7F8FC] px-4 py-3 sm:min-h-[104px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="text-xs font-medium leading-[1.6] text-[#3F3F46]"
                >
                  {current.flowNote}
                </motion.p>
              </AnimatePresence>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEEF6] pt-2.5">
                <span className="text-[11px] font-medium text-[#64646E]">
                  {c.beam.coreSub}
                </span>
                <a
                  href="#brief"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
                >
                  {t.sections.oneTimeCta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
