"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function MarginLabPreview({ expanded = false }: { expanded?: boolean }) {
  const { locale } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  const pillars = [
    {
      label: isIdOrMs ? "Bahan Utama" : "Main Ingredients",
      value: "Rp 7.850",
      pct: 75.1,
      bar: "bg-emerald-500",
    },
    {
      label: isIdOrMs ? "BOP Variabel" : "Variable Overhead",
      value: "Rp 1.550",
      pct: 14.8,
      bar: "bg-indigo-500",
    },
    {
      label: isIdOrMs ? "Kemasan" : "Packaging",
      value: "Rp 1.050",
      pct: 10.1,
      bar: "bg-amber-500",
    },
  ];

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#E4EFEA] bg-gradient-to-br from-[#F2FBF7] via-[#F8FCFA] to-[#F4F5FA] p-3.5",
        expanded && "p-4 sm:p-6"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(16,185,129,0.05)] backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F1F5] pb-2.5">
          <span className="text-[11px] font-semibold text-[#52525C]">
            {isIdOrMs
              ? "Kalkulator HPP 3 Pilar · SAK EMKM"
              : "3-Pillar COGS Calculator · SAK EMKM"}
          </span>
          <motion.span
            animate={inView ? { scale: [1, 1.03, 1] } : undefined}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="whitespace-nowrap rounded-lg bg-emerald-50 px-2.5 py-0.5 font-sans text-[11px] font-semibold tabular-nums text-emerald-700"
          >
            {isIdOrMs ? "Promo Aman +Rp 24.450" : "Safe Promo +Rp 24,450"}
          </motion.span>
        </div>

        <div className="mt-3 space-y-2.5">
          {pillars.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#52525C]">{item.label}</span>
                <span className="font-sans font-semibold tabular-nums text-[#18181B]">
                  {item.value}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F1F2F6]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${item.pct}%` } : { width: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn("h-full rounded-full", item.bar)}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[#F1F1F5] pt-2.5">
          <span className="text-xs font-medium text-[#52525C]">
            {isIdOrMs
              ? "Total HPP Murni / Porsi (Contoh)"
              : "Pure Unit COGS / Serving (Sample)"}
          </span>
          <span className="font-sans text-sm font-bold tabular-nums text-[#18181B]">
            Rp 10.450
          </span>
        </div>

        {expanded && (
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-[#F8F9FC] p-2.5 text-center">
            <div>
              <p className="text-[10px] font-medium text-[#64646E]">
                {isIdOrMs ? "Harga Toko" : "In-Store Price"}
              </p>
              <p className="font-sans text-xs font-bold tabular-nums text-[#18181B]">
                Rp 24.900
              </p>
            </div>
            <div>
              <p className="text-[10px] font-medium text-[#64646E]">
                {isIdOrMs ? "Harga Online" : "Delivery Price"}
              </p>
              <p className="font-sans text-xs font-bold tabular-nums text-[#18181B]">
                Rp 32.400
              </p>
            </div>
            <div>
              <p className="text-[10px] font-medium text-[#64646E]">Net Payout</p>
              <p className="font-sans text-xs font-bold tabular-nums text-emerald-700">
                Rp 61.760
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
