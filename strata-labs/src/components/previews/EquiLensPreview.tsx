"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

const TICKERS = [
  { code: "BBCA", metricId: "Big 4 Bank", metricEn: "Big 4 Bank", val: "ROE 21,4%", delta: "MoS +12%", up: true },
  { code: "ADRO", metricId: "Energi", metricEn: "Energy", val: "Div 11,8%", delta: "DER 0,18x", up: true },
  { code: "ICBP", metricId: "Consumer", metricEn: "Consumer", val: "NPM 14,2%", delta: "FCF +", up: true },
];

export function EquiLensPreview({ expanded = false }: { expanded?: boolean }) {
  const { locale } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#E4E7F7] bg-gradient-to-br from-[#F4F5FF] via-[#F9FAFE] to-[#EFF4FF] p-3.5",
        expanded && "p-4 sm:p-6"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(79,70,229,0.06)] backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 border-b border-[#F1F1F5] pb-2.5">
          <span className="truncate text-[11px] font-semibold text-[#52525C]">
            <span className="sm:hidden">
              {isIdOrMs ? "30 Indikator · IDX" : "30 Metrics · IDX"}
            </span>
            <span className="hidden sm:inline">
              {isIdOrMs
                ? "30 Indikator Fundamental · IDX"
                : "30 Fundamental Metrics · IDX"}
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-indigo-50 px-2.5 py-0.5 font-sans text-[11px] font-semibold tabular-nums text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            {isIdOrMs ? "841+ Emiten" : "841+ Stocks"}
          </span>
        </div>

        {/* Strict Grid Rows — Zero Mobile Collision on 390px */}
        <div className="mt-2 divide-y divide-[#F4F4F7]">
          {TICKERS.map((t, i) => (
            <motion.div
              key={t.code}
              initial={{ opacity: 0, x: -6 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="grid grid-cols-[48px_1fr_auto] items-center gap-2 py-2 text-xs sm:grid-cols-[54px_1fr_auto_auto] sm:gap-3"
            >
              <span className="font-sans font-bold tracking-tight text-[#18181B]">
                {t.code}
              </span>
              <span className="hidden truncate text-[11px] text-[#64646E] sm:inline">
                {isIdOrMs ? t.metricId : t.metricEn}
              </span>
              <span className="whitespace-nowrap text-right font-sans text-xs font-medium tabular-nums text-[#18181B] sm:text-left">
                {t.val}
              </span>
              <span
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 text-center font-sans text-[10px] font-semibold tabular-nums",
                  t.up
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-600"
                )}
              >
                {t.delta}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg bg-[#F7F8FC] px-3 py-2">
          <span className="truncate text-[10px] font-medium text-[#64646E]">
            <span className="sm:hidden">Multi-Source · 4-Tier DB</span>
            <span className="hidden sm:inline">TV · YF · GF · Supabase 4-Tier</span>
          </span>
          <svg
            viewBox="0 0 88 22"
            className="h-5 w-20 shrink-0 overflow-visible"
            aria-hidden="true"
          >
            <motion.path
              d="M2 17 L16 14 L30 16 L46 9 L62 11 L76 4 L86 6"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {expanded && (
          <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-medium text-[#52525C]">
            {["Altman Z-Score", "Margin of Safety", "Live Chart", "Demo Rp 100M"].map(
              (chip) => (
                <span
                  key={chip}
                  className="whitespace-nowrap rounded-md border border-[#E8E8EC] bg-white px-2 py-0.5"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
