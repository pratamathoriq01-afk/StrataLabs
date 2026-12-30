"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { locale, t } = useLanguage();

  const announcementCta =
    locale === "id"
      ? "Bedah alur gratis 15 menit"
      : locale === "ms"
        ? "Audit aliran percuma 15 minit"
        : locale === "zh"
          ? "免费 15 分钟流程诊断"
          : locale === "ja"
            ? "15分無料診断を予約"
            : locale === "ko"
              ? "15분 무료 진단 예약"
              : locale === "ar"
                ? "جلسة تشخيص مجانية 15 دقيقة"
                : locale === "es"
                  ? "Diagnóstico gratis de 15 min"
                  : "Free 15-min workflow audit";

  const navItems = [
    { label: t.nav.liveWork, href: "/site#ekosistem" },
    { label: t.nav.ownership, href: "/site#kepemilikan" },
    { label: t.nav.process, href: "/site#alur" },
    { label: t.nav.faq, href: "/site#faq" },
    { label: t.nav.linkBio, href: "/" },
  ];

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Mekari-Style Top Studio Announcement Strip (Fully Clickable on Both Mobile & Desktop) */}
      <div className="border-b border-[#E5E3F8] bg-[#F4F3FF]">
        <Link
          href="/site#brief"
          className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-[11px] font-medium text-[#3F3F46] transition-colors hover:text-indigo-700 sm:text-xs"
        >
          <span className="inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
          <span className="truncate">{t.bio.availability}</span>
          <span className="hidden text-[#C4C6D8] sm:inline">·</span>
          <span className="hidden shrink-0 items-center gap-1 font-semibold text-indigo-700 sm:inline-flex">
            {announcementCta}
            <ArrowRight className="h-3 w-3" />
          </span>
          <ArrowRight className="h-3 w-3 shrink-0 text-indigo-700 sm:hidden" />
        </Link>
      </div>

      <header className="border-b border-[#E8E8EC]/90 bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/site"
            className="group flex shrink-0 items-center rounded-lg text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            <Image
              src="/images/stratalab-logo.png"
              alt={SITE_CONFIG.STUDIO_NAME}
              width={132}
              height={32}
              priority
              className="h-7 w-auto object-contain transition-opacity group-hover:opacity-85"
            />
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Utama">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#52525C] transition-colors hover:text-indigo-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Link
              href="/site#brief"
              className="hidden min-h-[38px] items-center rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(79,70,229,0.22)] transition-all hover:bg-indigo-700 sm:inline-flex"
            >
              {t.nav.ctaWa}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E6F0] bg-white text-[#18181B] md:hidden cursor-pointer"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-[#E8E8EC] bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[42px] items-center rounded-xl px-3 py-2 text-sm font-medium text-[#18181B] hover:bg-[#F4F5FA]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/site#brief"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(79,70,229,0.2)] hover:bg-indigo-700"
              >
                {t.nav.ctaWa} →
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
