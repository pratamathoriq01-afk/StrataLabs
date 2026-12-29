"use client";

import { useState } from "react";
import { ArrowRight, Calculator, TrendingDown } from "lucide-react";
import { NumberTicker } from "@/components/magicui/NumberTicker";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type SaasTier = "pro" | "prime";

const SAAS_RATES: Record<
  SaasTier,
  { monthlyPerOutlet: number; noteId: string; noteEn: string }
> = {
  pro: {
    monthlyPerOutlet: 499_000,
    noteId: "Rp 499rb / outlet / bln",
    noteEn: "Rp 499k / outlet / mo",
  },
  prime: {
    monthlyPerOutlet: 999_000,
    noteId: "Rp 999rb / outlet / bln",
    noteEn: "Rp 999k / outlet / mo",
  },
};

const ILLUSTRATIVE_ONETIME_BUILD = 5_500_000;

export function SavingsCalculator() {
  const { locale, c } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";
  const calc = c.calculator;
  const [outlets, setOutlets] = useState<number>(2);
  const [years, setYears] = useState<number>(2);
  const [tier, setTier] = useState<SaasTier>("pro");

  const monthlyRate = SAAS_RATES[tier].monthlyPerOutlet;
  const totalMonths = years * 12;
  const totalSaasCost = outlets * monthlyRate * totalMonths;
  const netSavings = Math.max(0, totalSaasCost - ILLUSTRATIVE_ONETIME_BUILD);
  const breakEvenMonths = Math.max(
    1,
    Math.ceil(ILLUSTRATIVE_ONETIME_BUILD / (outlets * monthlyRate))
  );

  return (
    <div className="mt-10 rounded-[28px] border border-[#E2E4F0] bg-white p-6 shadow-[0_12px_36px_rgba(20,20,22,0.04)] sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F1F1F5] pb-5">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
            <Calculator className="h-3.5 w-3.5" />
            {calc.eyebrow}
          </div>
          <h3 className="mt-1.5 text-xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-2xl">
            {calc.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#64646E]">
            {calc.sub}
          </p>
        </div>

        {/* SaaS Tier Selector */}
        <div className="inline-flex rounded-full border border-[#E5E6EC] bg-[#F6F6FA] p-1">
          {(["pro", "prime"] as SaasTier[]).map((key) => {
            const active = tier === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTier(key)}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[#141416] text-white shadow-xs"
                    : "text-[#64646E] hover:text-[#141416]"
                )}
              >
                {key === "pro" ? calc.tierPro : calc.tierPrime}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-6">
          {/* Outlets Slider */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="calc-outlets"
                className="font-semibold text-[#141416]"
              >
                {calc.outletsLabel}
              </label>
              <span className="rounded-full bg-[#F4F5FA] px-2.5 py-0.5 font-mono font-bold text-indigo-700">
                {outlets} {calc.outletUnit}
              </span>
            </div>
            <input
              id="calc-outlets"
              type="range"
              min={1}
              max={5}
              step={1}
              value={outlets}
              onChange={(e) => setOutlets(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E8EAF2] accent-[#141416]"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#8E8E98]">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
            </div>
          </div>

          {/* Years Slider */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="calc-years"
                className="font-semibold text-[#141416]"
              >
                {calc.yearsLabel}
              </label>
              <span className="rounded-full bg-[#F4F5FA] px-2.5 py-0.5 font-mono font-bold text-indigo-700">
                {years} {calc.yearUnit} ({totalMonths} {calc.monthUnit})
              </span>
            </div>
            <input
              id="calc-years"
              type="range"
              min={1}
              max={3}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E8EAF2] accent-[#141416]"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#8E8E98]">
              <span>1 {calc.yearUnit}</span>
              <span>2 {calc.yearUnit}</span>
              <span>3 {calc.yearUnit}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#EFEFF5] bg-[#FAFAFC] p-3.5 text-xs text-[#64646E]">
            <div className="flex items-center justify-between gap-2">
              <span>{calc.refSaasLabel}</span>
              <span className="font-mono font-semibold text-[#141416]">
                {isIdOrMs ? SAAS_RATES[tier].noteId : SAAS_RATES[tier].noteEn}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span>{calc.onetimeBuildLabel}</span>
              <span className="font-mono font-semibold text-emerald-700">
                Rp {ILLUSTRATIVE_ONETIME_BUILD.toLocaleString("id-ID")} (1×)
              </span>
            </div>
          </div>
        </div>

        {/* Right Live Breakdown Card */}
        <div className="lg:col-span-6">
          <div className="rounded-[22px] border border-[#DCE0F7] bg-gradient-to-br from-[#F5F6FF] via-white to-[#F2FBF7] p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#ECECF2] bg-white p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase text-[#64646E]">
                  {calc.totalSaasLabel} ({years} {calc.yearUnit})
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#64646E] line-through decoration-rose-400">
                  <NumberTicker
                    value={totalSaasCost}
                    prefix="Rp "
                    durationMs={340}
                  />
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase text-emerald-800">
                  {calc.breakEvenLabel}
                </p>
                <p className="mt-1 font-mono text-base font-extrabold text-emerald-800">
                  ~{breakEvenMonths} {calc.monthUnit}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#141416]/10 bg-[#141416] p-4 text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  <TrendingDown className="h-3.5 w-3.5" />
                  {calc.netSavingsLabel}
                </span>
                <span className="font-mono text-[10px] text-white/65">
                  {outlets} {calc.outletUnit} · {years} {calc.yearUnit}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                <NumberTicker
                  value={netSavings}
                  prefix="Rp "
                  durationMs={380}
                />
              </p>
              <p className="mt-1 text-[11px] text-white/70">
                {calc.netSavingsSub}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] text-[#64646E]">*{calc.footnote}</p>
              <a
                href="#brief"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
              >
                {calc.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
