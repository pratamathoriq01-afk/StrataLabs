"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UtensilsCrossed,
  Calculator,
  ReceiptText,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { IsometricPlatformStack } from "@/components/visuals/IsometricArtwork";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * Mekari-Inspired Split Interactive Platform Architecture:
 * Left: 4-Layer Interactive Accordion (Menu AI -> MarginLab -> ServeCore POS -> Profit & AI Copilot)
 * Right: Bespoke 3D Isometric Layered Platform Visual with synchronized live telemetry tag.
 */
export function EcosystemBeam() {
  const { locale, t, c } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";
  const [activeLayer, setActiveLayer] = useState<number>(0);

  const layers = [
    {
      id: "order",
      icon: UtensilsCrossed,
      accentBg: "bg-amber-50 text-amber-700",
      eyebrow: c.beam.input1Eyebrow,
      title: c.beam.input1Title,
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
      accentBg: "bg-emerald-50 text-emerald-700",
      eyebrow: c.beam.input2Eyebrow,
      title: c.beam.input2Title,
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
      accentBg: "bg-indigo-50 text-indigo-700",
      eyebrow: c.beam.coreEyebrow,
      title: "ServeCore POS Hub",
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
      accentBg: "bg-sky-50 text-sky-700",
      eyebrow: isIdOrMs ? "Output · Keputusan" : "Output · Insights",
      title: isIdOrMs
        ? "Laba Rugi, PB1 & AI Copilot"
        : "Profit Reports, PB1 & AI Copilot",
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

  const current = layers[activeLayer] ?? layers[0];

  return (
    <div className="w-full min-w-0">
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

      {/* Split 2-Column Layout (Mekari Platform & AI Pattern) */}
      <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive 4-Layer Accordion */}
        <div className="min-w-0 divide-y divide-[#E2E4F2] border-y border-[#E2E4F2] lg:col-span-6">
          {layers.map((layer, idx) => {
            const isOpen = activeLayer === idx;
            const Icon = layer.icon;
            return (
              <div key={layer.id} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveLayer(idx)}
                  className="flex w-full items-center justify-between gap-3 text-left cursor-pointer group"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                        isOpen
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-white text-[#52525C] border border-[#E4E6F0] group-hover:border-indigo-300 group-hover:text-indigo-700"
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
                          "truncate text-sm font-bold tracking-[-0.015em] sm:text-base",
                          isOpen ? "text-[#18181B]" : "text-[#3F3F46]"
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
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pl-12 pr-2">
                        <p className="text-pretty text-xs leading-[1.65] text-[#52525C] sm:text-sm">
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
              </div>
            );
          })}
        </div>

        {/* Right: Bespoke 3D Isometric Platform Stack Artwork + Dynamic Layer Telemetry */}
        <div className="min-w-0 lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E2E4F5] bg-white p-5 shadow-[0_20px_54px_rgba(49,46,129,0.08)] sm:p-7">
            <div className="flex items-center justify-between gap-2 border-b border-[#F1F2F7] pb-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="truncate text-xs font-bold text-[#18181B]">
                  {current.title}
                </span>
              </div>
              <span className="shrink-0 rounded-lg bg-[#F4F3FF] px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                {activeLayer + 1} / {layers.length}
              </span>
            </div>

            <div className="mx-auto mt-3 w-full max-w-[440px]">
              <IsometricPlatformStack
                activeLayer={activeLayer}
                onSelectLayer={setActiveLayer}
              />
            </div>

            {/* Bottom Sync Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F7F8FC] px-4 py-3">
              <span className="text-xs font-medium text-[#52525C]">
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
  );
}
