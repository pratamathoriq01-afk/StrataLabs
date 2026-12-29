"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const TICKERS = [
  { code: "BBCA", metric: "Big 4 Bank", val: "ROE 21,4%", delta: "MoS +12%", up: true },
  { code: "ADRO", metric: "Energi", val: "Div 11,8%", delta: "DER 0,18x", up: true },
  { code: "ICBP", metric: "Consumer", val: "NPM 14,2%", delta: "FCF +", up: true },
];

export function EquiLensPreview({ expanded = false }: { expanded?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[18px] border border-[#E6E8F7] bg-gradient-to-br from-[#F1F3FF] via-[#F7F8FD] to-[#EEF4FF] p-4",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(79,70,229,0.06)] backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-[#F1F1F4] pb-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
            30 Indikator Fundamental · IDX
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            841+ Emiten
          </span>
        </div>

        <div className="mt-2.5 divide-y divide-[#F4F4F7]">
          {TICKERS.map((t, i) => (
            <motion.div
              key={t.code}
              initial={{ opacity: 0, x: -6 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="flex items-center justify-between py-2 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-[#141416]">
                  {t.code}
                </span>
                <span className="text-[11px] text-[#64646E]">{t.metric}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono">
                <span className="text-[#141416]">{t.val}</span>
                <span
                  className={cn(
                    "rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                    t.up
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-600"
                  )}
                >
                  {t.delta}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#F7F8FC] px-3 py-2">
          <span className="font-mono text-[10px] text-[#64646E]">
            TV · YF · GF · Supabase 4-Tier
          </span>
          <svg
            viewBox="0 0 88 22"
            className="h-5 w-20 overflow-visible"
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
          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#64646E]">
            {["Altman Z-Score", "Margin of Safety", "88 Pro Chart", "Demo Rp 100M"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-md border border-[#E8E8EC] bg-white px-2 py-0.5"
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
