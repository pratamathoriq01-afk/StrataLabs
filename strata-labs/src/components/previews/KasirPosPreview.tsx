"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function KasirPosPreview({ expanded = false }: { expanded?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-20px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[18px] border border-[#E4EDF7] bg-gradient-to-br from-[#F0F7FF] via-[#F7FAFD] to-[#F3F4FA] p-4",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(14,165,233,0.06)] backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-[#F1F1F4] pb-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
            Laporan Laba Rugi · PSAK 118
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            ServeCore v4.2
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.45 }}
            className="rounded-lg border border-[#F1F1F4] bg-[#F9FAFC] p-2.5"
          >
            <p className="font-mono text-[10px] text-[#64646E]">
              Omzet Netto (Simulasi)
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#141416]">
              Rp 735.000
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-lg border border-emerald-100 bg-emerald-50/50 p-2.5"
          >
            <p className="font-mono text-[10px] text-emerald-800">
              Laba Bersih SAK EMKM
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-emerald-700">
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
          <p className="text-[11px] leading-snug text-[#64646E]">
            <strong className="font-semibold text-[#141416]">AI Copilot:</strong>{" "}
            Bundling Ayam Geprek + Kopi Susu Aren (margin 65%) & alokasi PB1
            otomatis (Rp 73.500).
          </p>
        </motion.div>

        {expanded && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F1F4] pt-2.5 font-mono text-[10px] text-[#64646E]">
            <span>Antrean Online Realtime · Shortcut / & F2</span>
            <span>Struk 58mm · Export CSV</span>
          </div>
        )}
      </div>
    </div>
  );
}
