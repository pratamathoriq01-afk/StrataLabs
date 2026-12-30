"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function KasirPosPreview({ expanded = false }: { expanded?: boolean }) {
  const { locale } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#E4EDF7] bg-gradient-to-br from-[#F2F7FF] via-[#F8FAFE] to-[#F4F5FA] p-3.5",
        expanded && "p-4 sm:p-6"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(79,70,229,0.05)] backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 border-b border-[#F1F1F5] pb-2.5">
          <span className="truncate text-[11px] font-semibold text-[#52525C]">
            {isIdOrMs
              ? "Laporan Laba Rugi · SAK EMKM"
              : "Profit & Loss Report · SAK EMKM"}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            ServeCore v4.2
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.45 }}
            className="rounded-lg border border-[#F1F1F5] bg-[#F9FAFC] p-2.5"
          >
            <p className="text-[10px] font-medium text-[#64646E]">
              {isIdOrMs ? "Omzet Netto (Simulasi)" : "Net Revenue (Sim)"}
            </p>
            <p className="mt-0.5 font-sans text-sm font-bold tabular-nums text-[#18181B]">
              Rp 735.000
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-lg border border-emerald-100 bg-emerald-50/50 p-2.5"
          >
            <p className="text-[10px] font-medium text-emerald-800">
              {isIdOrMs ? "Laba Bersih Estimasi" : "Est. Net Profit"}
            </p>
            <p className="mt-0.5 font-sans text-sm font-bold tabular-nums text-emerald-700">
              +Rp 428.800
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-2.5 flex items-start gap-2 rounded-lg border border-[#ECEEF6] bg-[#F7F8FC] px-3 py-2"
        >
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
          <p className="text-[11px] leading-snug text-[#52525C]">
            <strong className="font-semibold text-[#18181B]">AI Copilot:</strong>{" "}
            {isIdOrMs
              ? "Bundling Ayam Geprek + Kopi Susu Aren (margin 65%) & alokasi PB1 otomatis (Rp 73.500)."
              : "Bundle Ayam Geprek + Palm Sugar Latte (65% margin) with automated PB1 tax split (Rp 73,500)."}
          </p>
        </motion.div>

        {expanded && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F1F5] pt-2.5 text-[10px] font-medium text-[#64646E]">
            <span>
              {isIdOrMs
                ? "Antrean Online Realtime · Shortcut / & F2"
                : "Realtime Online Queue · / & F2 Shortcuts"}
            </span>
            <span>
              {isIdOrMs ? "Struk 58mm · Export CSV" : "58mm Receipt · CSV Export"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
