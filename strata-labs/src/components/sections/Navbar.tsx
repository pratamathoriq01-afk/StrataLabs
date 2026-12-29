"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.liveWork, href: "/site#ekosistem" },
    { label: t.nav.ownership, href: "/site#kepemilikan" },
    { label: t.nav.process, href: "/site#alur" },
    { label: t.nav.faq, href: "/site#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E8EC]/90 bg-[#F9F9FB]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Link
            href="/site"
            className="group flex items-center gap-2 text-[#141416]"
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
          <Link
            href="/"
            className="rounded-full border border-[#E8E8EC] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#64646E] transition-colors hover:border-[#141416] hover:text-[#141416]"
          >
            {t.nav.linkBio}
          </Link>
        </div>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Utama">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#64646E] transition-colors hover:text-[#141416]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link
            href="/site#brief"
            className="hidden rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#2A2A30] sm:inline-flex"
          >
            {t.nav.ctaWa}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E8EC] bg-white text-[#141416] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E8E8EC] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#141416] hover:bg-[#F4F5F8]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/site#brief"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-[#141416] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t.nav.ctaWa} →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
