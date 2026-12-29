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

interface PillarDetail {
  number: string;
  title: string;
  summary: string;
  icon: typeof Calculator;
  businessProblem: string;
  deliverables: string[];
  proofLabel: string;
  proofHref: string;
  recommendedFormat: string;
}

const PILLARS: PillarDetail[] = [
  {
    number: "01",
    title: "Finance Logic",
    icon: Calculator,
    summary:
      "Sistem dirancang dengan pemahaman manajemen keuangan, HPP 3 pilar SAK EMKM, pajak PB1, dan arus kas — bukan sekadar tampilan menarik.",
    businessProblem:
      "Banyak aplikasi hanya mencatat omzet kotor, sehingga owner kaget di akhir bulan saat kas menipis akibat komisi ojol 20%, diskon promo tanpa batas, dan biaya gas/kemasan yang tidak masuk HPP.",
    deliverables: [
      "Perhitungan HPP Murni 3 Pilar (Bahan Baku, BOP Variabel, Kemasan)",
      "Simulasi Harga Toko Offline vs Harga Online + Net Payout Promo",
      "Laporan Laba Rugi Otomatis Berstandar SAK EMKM & PSAK 118",
      "Pemisahan otomatis Pajak Restoran PB1 (10%) & deteksi menu rugi",
    ],
    proofLabel: "Lihat Studi Kasus MarginLab",
    proofHref: "/projects/marginlab",
    recommendedFormat: "Dashboard Profit & Laporan Otomatis",
  },
  {
    number: "02",
    title: "Operational Systems",
    icon: Layers,
    summary:
      "Kasir POS realtime, menu digital QRIS, hingga dasbor operasional yang langsung menyatu dengan alur kerja kasir, dapur, dan owner.",
    businessProblem:
      "Sewa aplikasi kasir bulanan menghabiskan Rp 6–12 juta/tahun per outlet namun tetap kaku saat toko punya SOP unik, varian sambal/topping khusus, atau ingin bebas komisi agregator.",
    deliverables: [
      "Menu Digital QRIS Dinamis yang langsung masuk ke antrean dapur",
      "Kasir POS cepat (shortcut keyboard & dukungan printer thermal 58mm)",
      "Kontrol stok, varian add-on, dan hak akses terpisah (Owner/Admin/Kasir)",
      "Skema beli putus: 100% database & kode jadi aset milik usaha Anda",
    ],
    proofLabel: "Lihat Studi Kasus ServeCore POS",
    proofHref: "/projects/kasir-pos",
    recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
  },
  {
    number: "03",
    title: "Data & AI Engineering",
    icon: Cpu,
    summary:
      "Pengolahan data skala besar dan integrasi AI praktis (Asisten Menu & AI Copilot) untuk mempercepat keputusan bisnis harian.",
    businessProblem:
      "Data transaksi menumpuk di spreadsheet tanpa pernah dibaca, sementara tim admin kewalahan menjawab pertanyaan pelanggan yang berulang setiap hari.",
    deliverables: [
      "AI Executive Summary: ringkasan laba, menu terlaris, & saran bundling harian",
      "Asisten Menu AI 24/7 yang membantu pelanggan memilih produk & upselling",
      "Dashboard analitik multi-sumber real-time dengan validasi data ketat",
      "AI terikat pada SOP & katalog resmi bisnis Anda (anti halusinasi)",
    ],
    proofLabel: "Lihat Studi Kasus EquiLens",
    proofHref: "/projects/equilens",
    recommendedFormat: "Automasi & AI Agent Bisnis",
  },
];

export function PillarsInteractive() {
  const { c } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);
  const activePillar =
    selectedIndex !== null ? PILLARS[selectedIndex] : null;
  const activeLoc =
    selectedIndex !== null ? c.pillars.items[selectedIndex] : null;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {c.pillars.eyebrow}
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-3xl">
            {c.pillars.title}
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[#64646E]">
          {c.pillars.hint}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const locItem = c.pillars.items[idx];
          const isSelected = selectedIndex === idx;
          return (
            <button
              key={pillar.number}
              type="button"
              onClick={() =>
                setSelectedIndex((curr) => (curr === idx ? null : idx))
              }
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

      {/* Expanded Interactive Detail Panel */}
      <AnimatePresence mode="wait">
        {activePillar && activeLoc && (
          <motion.div
            key={activePillar.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 rounded-[24px] border border-[#DFE2F7] bg-gradient-to-br from-[#F7F8FF] via-white to-[#F4FBF8] p-6 shadow-xs sm:p-7"
          >
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                  {c.pillars.detailPrefix} {activePillar.number} ·{" "}
                  {activePillar.title}
                </span>
                <h4 className="mt-3 text-lg font-bold tracking-[-0.02em] text-[#141416]">
                  {c.pillars.problemHeading}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#64646E]">
                  {activeLoc.businessProblem}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <Link
                    href={activePillar.proofHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                  >
                    {activeLoc.proofLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={`?format=${encodeURIComponent(activePillar.recommendedFormat)}#brief`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDDDE4] bg-white px-4 py-2 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416]"
                  >
                    {c.pillars.discussBtn}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64646E]">
                  {c.pillars.deliverablesHeading}
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeLoc.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white bg-white/90 p-3.5 text-xs leading-relaxed font-medium text-[#141416] shadow-2xs"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
