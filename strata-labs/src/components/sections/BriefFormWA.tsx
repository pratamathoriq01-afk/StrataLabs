"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";
import {
  BRIEF_FORMAT_OPTIONS,
  BUDGET_OPTIONS,
  SITE_CONFIG,
} from "@/data/config";
import { buildBriefWhatsAppUrl } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function BriefFormWA() {
  const { t, c } = useLanguage();
  const b = c.brief;
  const searchParams = useSearchParams();
  const initialFormatParam = searchParams.get("format");

  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [format, setFormat] = useState<string>(BRIEF_FORMAT_OPTIONS[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!initialFormatParam) return;
    const matched = BRIEF_FORMAT_OPTIONS.find(
      (opt) => opt.toLowerCase() === initialFormatParam.toLowerCase()
    );
    if (matched) {
      setFormat(matched);
    }
  }, [initialFormatParam]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildBriefWhatsAppUrl({
      name,
      businessName,
      format,
      budget,
      notes,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mist-cta relative overflow-hidden rounded-[32px] border border-[#E8E8EC] p-6 sm:p-10 lg:p-12">
      <div className="dot-grid-subtle pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 grid items-start gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-semibold text-indigo-700 sm:text-sm">
            {t.sections.briefBadge}
          </p>
          <h2 className="mt-3 text-balance text-[clamp(1.5rem,2.8vw,2.35rem)] font-extrabold leading-[1.14] tracking-[-0.035em] text-[#141416]">
            {t.sections.briefTitle}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-[1.65] text-[#52525C] sm:text-[15px]">
            {t.sections.briefSub}
          </p>

          <div className="mt-5 inline-flex items-start gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-2.5 text-xs text-emerald-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              <strong>{b.riskBadgeStrong}</strong> {b.riskBadgeRest}
            </span>
          </div>

          <ul className="mt-5 space-y-3 text-sm text-[#141416]">
            {b.checkmarks.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64646E] transition-colors hover:text-[#141416]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.sections.backToBio} ({SITE_CONFIG.HANDLE})
            </Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-[24px] border border-white/90 bg-white/95 p-5 shadow-[0_14px_40px_rgba(20,20,22,0.06)] backdrop-blur-md sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-name"
                  className="mb-1.5 block text-xs font-semibold text-[#141416]"
                >
                  {b.nameLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={b.namePlaceholder}
                  className="w-full rounded-xl border border-[#E4E4EA] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#141416] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-[#141416] focus:bg-white focus:ring-2 focus:ring-[#141416]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-business"
                  className="mb-1.5 block text-xs font-semibold text-[#141416]"
                >
                  {b.bizLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="brief-business"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={b.bizPlaceholder}
                  className="w-full rounded-xl border border-[#E4E4EA] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#141416] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-[#141416] focus:bg-white focus:ring-2 focus:ring-[#141416]/10"
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-format"
                  className="mb-1.5 block text-xs font-semibold text-[#141416]"
                >
                  {b.formatLabel}
                </label>
                <select
                  id="brief-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-xl border border-[#E4E4EA] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#141416] outline-none transition-all focus:border-[#141416] focus:bg-white focus:ring-2 focus:ring-[#141416]/10"
                >
                  {BRIEF_FORMAT_OPTIONS.map((opt, idx) => (
                    <option key={opt} value={opt}>
                      {b.formatOptions[idx] ?? opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-budget"
                  className="mb-1.5 block text-xs font-semibold text-[#141416]"
                >
                  {b.budgetLabel}
                </label>
                <select
                  id="brief-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-xl border border-[#E4E4EA] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#141416] outline-none transition-all focus:border-[#141416] focus:bg-white focus:ring-2 focus:ring-[#141416]/10"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="brief-notes"
                className="mb-1.5 block text-xs font-semibold text-[#141416]"
              >
                {b.notesLabel}
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={b.notesPlaceholder}
                className="w-full resize-none rounded-xl border border-[#E4E4EA] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#141416] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-[#141416] focus:bg-white focus:ring-2 focus:ring-[#141416]/10"
              />
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141416] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2A2A30] active:scale-[0.99]"
            >
              {t.sections.briefSubmit}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
