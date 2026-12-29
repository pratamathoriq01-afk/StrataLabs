"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Check } from "lucide-react";
import { LOCALES_LIST } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    LOCALES_LIST.find((l) => l.code === locale) ?? LOCALES_LIST[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Pilih Bahasa"
        aria-expanded={open}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E5E6EC] bg-white px-3 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416] cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 text-[#64646E]" />
        <span className="font-mono text-[11px]">{current.shortLabel}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-[#E5E6EC] bg-white p-1.5 shadow-[0_16px_44px_rgba(20,20,22,0.12)]"
        >
          <p className="px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
            8 Languages
          </p>
          {LOCALES_LIST.map((item) => {
            const active = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLocale(item.code);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer",
                  active
                    ? "bg-[#F4F5FA] font-semibold text-[#141416]"
                    : "text-[#64646E] hover:bg-[#FAFAFC] hover:text-[#141416]"
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="w-8 font-mono text-[10px] font-bold text-indigo-600">
                    {item.shortLabel}
                  </span>
                  <span>{item.nativeName}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
