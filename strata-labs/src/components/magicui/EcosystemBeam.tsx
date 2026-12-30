"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

/**
 * Mekari-Inspired Split Interactive Platform Architecture (v8.1):
 * - Auto-cycles smoothly every 4.5s (with hover-pause + explicit Play/Pause button)
 * - Free open/close accordion on the left (openLayer: number | null)
 * - Labeled, icon-rich 3D Isometric Platform Stack + Live Data-Flow Callout Card on the right
 */
export function EcosystemBeam() {
  const { locale, t, c } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";

  // Visual 3D highlight index (always 0..3 so the 3D diagram stays alive)
  const [visualLayer, setVisualLayer] = useState<number>(0);
  // Left accordion open index (number | null so user can freely open OR close any item!)
  const [openLayer, setOpenLayer] = useState<number | null>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const autoRunning = !isPaused && !isHovered;

  useEffect(() => {
    if (!autoRunning) return;
    const timer = setInterval(() => {
      setVisualLayer((prev) => {
        const next = (prev + 1) % 4;
        setOpenLayer((currOpen) => (currOpen === null ? null : next));
        return next;
      });
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [autoRunning]);

  const layers = [
    {
      id: "order",
      icon: UtensilsCrossed,
      eyebrow: c.beam.input1Eyebrow,
      title: c.beam.input1Title,
      flowNote: isIdOrMs
        ? "Aliran Data: Pesanan QRIS pelanggan langsung mengalir masuk ke antrean dapur & ServeCore POS."
        : "Data Flow: Customer QRIS orders stream directly into the kitchen queue & ServeCore POS.",
      desc: isIdOrMs
        ? "Pelanggan memesan mandiri via QRIS dinamis dengan bantuan Asisten Menu AI, langsung masuk ke antrean kasir tanpa catat manual."
        : "Customers self-order via dynamic QRIS guided by the AI Menu Assistant, streaming directly into the kitchen & cashier queue.",
      bullets: isIdOrMs
        ? [
            "Mode Dine-In, Takeaway & Delivery dalam satu katalog cepat",
            "Upselling otomatis oleh Asisten Menu AI 24/7",
            "Sinkronisasi instan ke layar ServeCore POS",
          ]
        : [
            "Dine-In, Takeaway & Delivery in one responsive catalog",
            "Automated 24/7 upselling via AI Menu Assistant",
            "Instant real-time sync into ServeCore POS",
          ],
    },
    {
      id: "costing",
      icon: Calculator,
      eyebrow: c.beam.input2Eyebrow,
      title: c.beam.input2Title,
      flowNote: isIdOrMs
        ? "Aliran Data: Tiap menu yang terjual otomatis dicocokkan dengan HPP 3 pilar SAK EMKM (Rp 10.450/porsi)."
        : "Data Flow: Every sold item automatically matches against 3-pillar SAK EMKM costing (Rp 10,450/serving).",
      desc: isIdOrMs
        ? "Setiap porsi yang terjual dihitung berdasarkan HPP 3 pilar SAK EMKM (bahan baku, BOP variabel, & kemasan) agar margin tidak pernah bocor."
        : "Every dish sold is tracked against 3-pillar SAK EMKM costing (ingredients, variable overhead, & packaging) so margins stay protected.",
      bullets: isIdOrMs
        ? [
            "Pemisahan otomatis bahan utama, gas/listrik, dan kemasan",
            "Simulasi komisi & promo aplikasi pesan-antar sebelum aktif",
            "Deteksi instan menu dengan margin tipis atau rugi",
          ]
        : [
            "Automatic breakdown of ingredients, utilities, and packaging",
            "Delivery promo & commission payout simulator before launch",
            "Instant alerts for low-margin or loss-making items",
          ],
    },
    {
      id: "core",
      icon: ReceiptText,
      eyebrow: c.beam.coreEyebrow,
      title: "ServeCore POS Hub",
      flowNote: isIdOrMs
        ? "Aliran Data: Seluruh transaksi tunai, QRIS, & cetak struk 58mm tersimpan aman di database privat Anda."
        : "Data Flow: Cash, QRIS checkout, and 58mm receipts record straight into your private client database.",
      desc: isIdOrMs
        ? "Pusat operasional harian kasir & dapur berbasis database privat milik Anda sendiri dengan 0% biaya sewa per outlet."
        : "Your daily cashier and kitchen operational hub running on your own private cloud database with 0% monthly software rent.",
      bullets: isIdOrMs
        ? [
            "Cetak struk thermal 58mm & shortcut keyboard cepat",
            "Pemisahan peran akses Owner, Admin, dan Kasir/Dapur",
            "100% database privat & kode sumber milik perusahaan Anda",
          ]
        : [
            "58mm thermal receipt support & fast keyboard shortcuts",
            "Role-based access for Owner, Admin, and Cashier/Kitchen",
            "100% private database & source code owned by your company",
          ],
    },
    {
      id: "insights",
      icon: Sparkles,
      eyebrow: isIdOrMs ? "Output · Keputusan" : "Output · Insights",
      title: isIdOrMs
        ? "Laba Rugi, PB1 & AI Copilot"
        : "Profit Reports, PB1 & AI Copilot",
      flowNote: isIdOrMs
        ? "Aliran Data: Omzet netto, HPP, pajak PB1 10%, & saran bundling AI tersusun otomatis tiap hari."
        : "Data Flow: Net revenue, COGS, 10% PB1 tax, and AI bundling tips compile automatically every day.",
      desc: isIdOrMs
        ? "Seluruh transaksi otomatis dirangkum menjadi laporan laba rugi harian, alokasi pajak PB1 10%, serta rekomendasi bisnis dari AI Copilot."
        : "Every transaction rolls up into automated daily profit & loss reports, 10% PB1 tax splits, and executive AI Copilot insights.",
      bullets: isIdOrMs
        ? [
            "Omzet netto, total HPP, dan laba bersih terhitung otomatis",
            "Alokasi pajak restoran PB1 (10%) rapi dan siap audit",
            "AI Executive Summary memberi saran bundling & stok harian",
          ]
        : [
            "Net revenue, total COGS, and net profit calculated automatically",
            "Clean 10% restaurant PB1 tax tracking ready for reporting",
            "AI Executive Summary recommends daily bundles & stock actions",
          ],
    },
  ];

  const stackLabels: PlatformLayerLabel[] = isIdOrMs
    ? [
        { tag: "01 · INPUT ORDER", title: "Menu Digital AI & QRIS", metric: "8 Item" },
        { tag: "02 · HITUNG MODAL", title: "MarginLab 3 Pilar HPP", metric: "SAK EMKM" },
        { tag: "03 · CORE ENGINE", title: "ServeCore POS Hub", metric: "Realtime" },
        { tag: "04 · OUTPUT OWNER", title: "Laba Rugi & AI Copilot", metric: "PB1 10%" },
      ]
    : [
        { tag: "01 · ORDER INPUT", title: "AI Digital Menu & QRIS", metric: "8 Items" },
        { tag: "02 · COST ENGINE", title: "MarginLab 3-Pillar COGS", metric: "SAK EMKM" },
        { tag: "03 · CORE ENGINE", title: "ServeCore POS Hub", metric: "Realtime" },
        { tag: "04 · OWNER OUTPUT", title: "Profit & AI Copilot", metric: "PB1 10%" },
      ];

  const current = layers[visualLayer] ?? layers[0];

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
            aria-label={isPaused ? "Putar simulasi otomatis" : "Jeda simulasi otomatis"}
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
              ? isIdOrMs
                ? "Auto-cycle dijeda"
                : "Auto-cycle paused"
              : isHovered
                ? isIdOrMs
                  ? "Dijeda saat diarahkan"
                  : "Paused on hover"
                : isIdOrMs
                  ? "Bergerak otomatis"
                  : "Auto-cycling"}
          </span>
        </div>
      </div>

      {/* Split 2-Column Layout (Mekari Platform & AI Pattern) */}
      <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Free Open/Close Interactive 4-Layer Accordion */}
        <div className="min-w-0 divide-y divide-[#E2E4F2] border-y border-[#E2E4F2] lg:col-span-5">
          {layers.map((layer, idx) => {
            const isOpen = openLayer === idx;
            const isHighlighted = visualLayer === idx;
            const Icon = layer.icon;

            return (
              <div key={layer.id} className="relative py-4">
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

                {/* Thin Auto-Cycle Progress Indicator */}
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

        {/* Right: Labeled 3D Isometric Platform Stack + Live Data-Flow Callout Card */}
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
                {visualLayer + 1} / {layers.length}
              </span>
            </div>

            <div className="mx-auto mt-3 w-full">
              <IsometricPlatformStack
                activeLayer={visualLayer}
                onSelectLayer={handleSlabSelect}
                labels={stackLabels}
              />
            </div>

            {/* Live Data-Flow Callout Box Explaining What Active Layer Does */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-3 rounded-2xl border border-[#E8EAF6] bg-[#F7F8FC] px-4 py-3"
              >
                <p className="text-xs leading-[1.6] font-medium text-[#3F3F46]">
                  {current.flowNote}
                </p>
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
