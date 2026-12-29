"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, QrCode } from "lucide-react";
import { cn } from "@/lib/utils";

export function MenuDigitalPreview({
  expanded = false,
}: {
  expanded?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-20px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[18px] border border-[#F0EAE2] bg-gradient-to-br from-[#FCF7F1] via-[#FAF8F5] to-[#F4F6FA] p-4",
        expanded && "p-6 md:p-7"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(156,111,68,0.06)] backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-[#F1F1F4] pb-2.5">
          <div>
            <p className="text-xs font-semibold text-[#141416]">
              Kedai Nusantara · Demo Sandbox
            </p>
            <p className="font-mono text-[10px] text-[#64646E]">
              Dine-In, Takeaway & Delivery · 24 Jam
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
            <QrCode className="h-3 w-3" />
            QRIS Dinamis
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.55 }}
          className="mt-3 rounded-xl border border-[#ECEEF6] bg-[#F7F8FC] p-3"
        >
          <div className="flex items-start gap-2">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <Sparkles className="h-3 w-3" />
            </span>
            <div className="text-xs leading-relaxed text-[#141416]">
              <span className="font-semibold">Asisten Menu AI: </span>
              <span className="text-[#64646E]">
                Rekomendasi best seller —{" "}
                <strong className="font-medium text-[#141416]">
                  Ayam Geprek Sambal Matah
                </strong>{" "}
                + Kopi Susu Gula Aren. Langsung tersinkron ke Kasir POS.
              </span>
            </div>
          </div>
        </motion.div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-[#64646E]">
          <span className="font-mono">Pilih Menu → QRIS → POS</span>
          <span className="font-mono font-semibold text-emerald-700">
            Sandbox Live Sync
          </span>
        </div>

        {expanded && (
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-[#F8F9FB] p-2.5 font-mono text-[10px]">
            <div className="text-[#64646E]">
              Status Demo:{" "}
              <span className="font-semibold text-emerald-700">Aktif 24 Jam</span>
            </div>
            <div className="text-right text-[#64646E]">
              Kustomisasi:{" "}
              <span className="font-semibold text-[#141416]">Level 0–3</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
