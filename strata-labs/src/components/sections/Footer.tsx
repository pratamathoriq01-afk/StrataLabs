"use client";

import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { PROJECTS } from "@/data/projects";
import { SocialLinksRow } from "@/components/ui/SocialIcons";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { t, c, localeMeta } = useLanguage();
  const f = c.footer;

  const openAi = () => {
    window.dispatchEvent(new CustomEvent("strata-open-ai-agent"));
  };

  return (
    <footer className="border-t border-[#E4E6EF] bg-[#F6F7FB]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4">
            <Link href="/site" className="inline-flex items-center">
              <Image
                src="/images/stratalab-logo.png"
                alt={SITE_CONFIG.STUDIO_NAME}
                width={132}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 max-w-xs text-pretty text-xs leading-[1.68] text-[#52525C] sm:text-sm">
              {f.studioTagline}
            </p>
            <p className="mt-3 text-xs font-medium text-[#64646E]">
              {localeMeta.location} · {SITE_CONFIG.HANDLE}
            </p>
          </div>

          {/* Column 2: 4 Live Systems */}
          <div className="lg:col-span-3">
            <p className="text-xs font-bold text-[#18181B]">
              {f.colSystems}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#52525C]">
              {PROJECTS.map((proj) => (
                <li key={proj.slug}>
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-700"
                  >
                    <span>{proj.title}</span>
                    <span className="text-[11px] font-medium text-[#8E8E98]">
                      {localeMeta.shortTags[proj.slug]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Studio & Model */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold text-[#18181B]">
              {f.colStudio}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#52525C]">
              <li>
                <Link
                  href="/site#kepemilikan"
                  className="transition-colors hover:text-indigo-700"
                >
                  {t.nav.ownership}
                </Link>
              </li>
              <li>
                <Link
                  href="/site#alur"
                  className="transition-colors hover:text-indigo-700"
                >
                  {t.nav.process}
                </Link>
              </li>
              <li>
                <Link
                  href="/site#faq"
                  className="transition-colors hover:text-indigo-700"
                >
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-indigo-700"
                >
                  {t.nav.linkBio}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & AI */}
          <div className="lg:col-span-3">
            <p className="text-xs font-bold text-[#18181B]">
              {f.colConnect}
            </p>
            <div className="mt-3.5 flex flex-col items-start gap-2.5 text-sm">
              <Link
                href="/site#brief"
                className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:underline"
              >
                {t.nav.ctaWa}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={openAi}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525C] transition-colors hover:text-indigo-700 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                {f.openAiLink}
              </button>
              <div className="pt-1">
                <SocialLinksRow />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Ownership Bar (Extra Right Clearance for 52px Circular AI Button) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E4E6EF] pt-6 text-xs text-[#64646E] sm:flex-row sm:items-center sm:pr-16">
          <p>{t.bio.footer}</p>
          <p className="text-xs font-medium text-[#64646E]">{f.legalRight}</p>
        </div>
      </div>
    </footer>
  );
}
