"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, QrCode } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function MenuDigitalPreview({
  expanded = false,
}: {
  expanded?: boolean;
}) {
  const { v8 } = useLanguage();
  const p = v8.previews.menuDigital;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#EFEAE3] bg-gradient-to-br from-[#FCF8F3] via-[#FAF8F6] to-[#F4F6FA] p-3.5",
        expanded && "p-4 sm:p-6"
      )}
    >
      <div className="rounded-xl border border-white/90 bg-white/95 p-3.5 shadow-[0_6px_24px_rgba(156,111,68,0.05)] backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 border-b border-[#F1F1F5] pb-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#18181B]">
              Kedai Nusantara · Demo Sandbox
            </p>
            <p className="truncate text-[10px] font-medium text-[#64646E]">
              {p.channels}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
            <QrCode className="h-3 w-3" />
            {p.qrisBadge}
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
            <div className="text-xs leading-relaxed text-[#18181B]">
              <span className="font-semibold">{p.aiPrefix}</span>
              <span className="text-[#52525C]">
                {p.aiRecBefore}
                <strong className="font-medium text-[#18181B]">
                  Ayam Geprek Sambal Matah
                </strong>{" "}
                {p.aiRecAfter}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-[#52525C]">
          <span className="font-medium">{p.flowSteps}</span>
          <span className="font-semibold text-emerald-700">
            Sandbox Live Sync
          </span>
        </div>

        {expanded && (
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-[#F8F9FC] p-2.5 text-[11px]">
            <div className="text-[#64646E]">
              {p.demoStatusLabel}
              <span className="font-semibold text-emerald-700">
                {p.demoStatusVal}
              </span>
            </div>
            <div className="text-right text-[#64646E]">
              {p.optionsLabel}
              <span className="font-semibold text-[#18181B]">Level 0–3</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
