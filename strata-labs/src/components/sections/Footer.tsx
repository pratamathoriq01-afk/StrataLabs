"use client";

import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/config";
import { SocialLinksRow } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#E8E8EC] bg-[#F9F9FB]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 pt-10 pb-24 sm:flex-row sm:px-6 sm:pb-10 lg:px-8">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Image
            src="/images/stratalab-logo.png"
            alt={SITE_CONFIG.STUDIO_NAME}
            width={120}
            height={28}
            className="h-6 w-auto object-contain"
          />
          <p className="text-xs text-[#64646E]">
            {t.bio.footer} · {SITE_CONFIG.LOCATION}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-4 text-xs font-medium text-[#64646E]">
            <Link href="/" className="hover:text-[#141416]">
              {t.nav.linkBio}
            </Link>
            <Link href="/site#ekosistem" className="hover:text-[#141416]">
              {t.nav.liveWork}
            </Link>
            <Link href="/site#kepemilikan" className="hover:text-[#141416]">
              {t.nav.ownership}
            </Link>
            <Link href="/site#brief" className="hover:text-[#141416]">
              {t.nav.ctaWa}
            </Link>
          </div>
          <SocialLinksRow />
        </div>
      </div>
    </footer>
  );
}
