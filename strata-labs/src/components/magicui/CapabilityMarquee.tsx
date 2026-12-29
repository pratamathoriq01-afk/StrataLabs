"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export function CapabilityMarquee() {
  const { c } = useLanguage();
  const items = c.marquee;

  return (
    <div
      dir="ltr"
      aria-label="Standar dan kapabilitas sistem Strata Labs"
      className="relative overflow-hidden border-y border-[#EAEBF0] bg-white/75 py-3.5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F9F9FB] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F9F9FB] to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-8 hover:[animation-play-state:paused]">
        {[...items, ...items].map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-3 font-mono text-[11px] font-medium text-[#64646E]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/70" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
