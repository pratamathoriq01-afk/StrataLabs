"use client";

import { Lock, Code2, Unlock, LifeBuoy } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { MobileSnapCarousel } from "@/components/ui/MobileSnapCarousel";

const TRUST_ICONS = [Lock, Code2, Unlock, LifeBuoy] as const;

export function EnterpriseTrustStrip() {
  const { c } = useLanguage();
  const trust = c.enterpriseTrust;

  return (
    <div className="rounded-[28px] border border-[#E6E7F0] bg-white p-5 shadow-[0_10px_32px_rgba(20,20,22,0.03)] sm:p-8">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
          {trust.eyebrow}
        </p>
        <h2 className="mt-2 text-balance text-[clamp(1.35rem,2.4vw,2rem)] font-extrabold leading-[1.15] tracking-[-0.035em] text-[#141416]">
          {trust.title}
        </h2>
      </div>

      <MobileSnapCarousel
        itemCount={trust.items.length}
        gridFrom="sm"
        desktopGridClassName="sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
        slideClassName="w-[84%] max-w-[290px]"
        className="mt-6"
        ariaLabel={trust.eyebrow}
      >
        {trust.items.map((item, idx) => {
          const Icon = TRUST_ICONS[idx] ?? Lock;
          return (
            <div
              key={item.title}
              className="flex h-full flex-col rounded-2xl border border-[#EFEFF5] bg-[#FAFAFC] p-4 transition-colors hover:border-[#D6D8EA] hover:bg-white sm:p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6E8F6] bg-white text-[#141416] shadow-2xs">
                <Icon className="h-4 w-4 text-indigo-600" />
              </span>
              <h3 className="mt-3.5 text-sm font-bold tracking-[-0.02em] text-[#141416]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-pretty text-xs leading-[1.6] text-[#52525C]">
                {item.desc}
              </p>
            </div>
          );
        })}
      </MobileSnapCarousel>
    </div>
  );
}
