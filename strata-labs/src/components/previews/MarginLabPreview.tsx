"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export function MarginLabPreview({ expanded = false }: { expanded?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-20px" });

  const pillars = [
    { label: "Bahan Utama", value: "Rp 7.850", pct: 75.1, bar: "bg-emerald-500" },
    { label: "BOP Variabel", value: "Rp 1.550", pct: 14.8, bar: "bg-indigo-500" },
    { label: "Kemasan", value: "Rp 1.050", pct: 10.1, bar: "bg-amber-500" },
  ];

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[18px] border border-[#E6EFEA] bg-gradient-to-br from-[#F0FBF6] via-[#F7FCF9] to-[#F3F5FA] p-4",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(16,185,129,0.06)] backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F1F4] pb-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
            Kalkulator HPP 3 Pilar · SAK EMKM
          </span>
          <motion.span
            animate={inView ? { scale: [1, 1.03, 1] } : undefined}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700"
          >
            Promo Aman +Rp 24.450
          </motion.span>
        </div>

        <div className="mt-3 space-y-2.5">
          {pillars.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#64646E]">{item.label}</span>
                <span className="font-mono font-semibold text-[#141416]">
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

        <div className="mt-3 flex items-center justify-between border-t border-[#F1F1F4] pt-2.5">
          <span className="text-xs font-medium text-[#64646E]">
            Total HPP Murni / Porsi (Contoh)
          </span>
          <span className="font-mono text-sm font-bold text-[#141416]">
            Rp 10.450
          </span>
        </div>

        {expanded && (
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg bg-[#F8F9FB] p-2.5 text-center">
            <div>
              <p className="font-mono text-[10px] text-[#64646E]">Harga Toko</p>
              <p className="font-mono text-xs font-semibold text-[#141416]">
                Rp 24.900
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-[#64646E]">Harga Online</p>
              <p className="font-mono text-xs font-semibold text-[#141416]">
                Rp 32.400
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] text-[#64646E]">Net Payout</p>
              <p className="font-mono text-xs font-semibold text-emerald-700">
                Rp 61.760
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
