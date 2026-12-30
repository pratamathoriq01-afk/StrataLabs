"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { BRIEF_FORMAT_OPTIONS, BUDGET_OPTIONS } from "@/data/config";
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
    <div className="mist-cta relative overflow-hidden rounded-3xl border border-[#E4E6F0] p-6 sm:p-10 lg:p-12">
      <div className="dot-grid-subtle pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-semibold text-indigo-700 sm:text-sm">
            {t.sections.briefBadge}
          </p>
          <h2 className="mt-2.5 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
            {t.sections.briefTitle}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-[1.68] text-[#52525C] sm:text-[15px]">
            {t.sections.briefSub}
          </p>

          <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/85 px-3.5 py-2.5 text-xs text-emerald-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              <strong>{b.riskBadgeStrong}</strong> {b.riskBadgeRest}
            </span>
          </div>

          <ul className="mt-5 space-y-3 text-sm text-[#18181B]">
            {b.checkmarks.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/90 bg-white/95 p-5 shadow-[0_14px_40px_rgba(24,24,27,0.06)] backdrop-blur-md sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-name"
                  className="mb-1.5 block text-xs font-semibold text-[#18181B]"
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
                  className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-business"
                  className="mb-1.5 block text-xs font-semibold text-[#18181B]"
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
                  className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>
            </div>

            {/* Full-Width Format Sistem Select (Zero Mid-Word Truncation on Desktop & Mobile!) */}
            <div className="mt-4">
              <label
                htmlFor="brief-format"
                className="mb-1.5 block text-xs font-semibold text-[#18181B]"
              >
                {b.formatLabel}
              </label>
              <select
                id="brief-format"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3 py-2.5 text-[13px] text-[#18181B] outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 sm:px-3.5 sm:text-sm"
              >
                {BRIEF_FORMAT_OPTIONS.map((opt, idx) => (
                  <option key={opt} value={opt}>
                    {b.formatOptions[idx] ?? opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="brief-budget"
                className="mb-1.5 block text-xs font-semibold text-[#18181B]"
              >
                {b.budgetLabel}
              </label>
              <select
                id="brief-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3 py-2.5 text-[13px] text-[#18181B] outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 sm:px-3.5 sm:text-sm"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="brief-notes"
                className="mb-1.5 block text-xs font-semibold text-[#18181B]"
              >
                {b.notesLabel}
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={b.notesPlaceholder}
                className="w-full resize-none rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
              />
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(79,70,229,0.22)] transition-all hover:bg-indigo-700 active:scale-[0.99] cursor-pointer"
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
