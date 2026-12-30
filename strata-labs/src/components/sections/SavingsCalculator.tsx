"use client";

import { useState } from "react";
import { ArrowRight, Calculator, TrendingDown } from "lucide-react";
import { NumberTicker } from "@/components/magicui/NumberTicker";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type SaasTier = "pro" | "prime";

const SAAS_RATES: Record<SaasTier, { monthlyPerOutlet: number }> = {
  pro: { monthlyPerOutlet: 499_000 },
  prime: { monthlyPerOutlet: 999_000 },
};

const ILLUSTRATIVE_ONETIME_BUILD = 5_500_000;

export function SavingsCalculator() {
  const { c, v8 } = useLanguage();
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
    <div className="mt-10 rounded-3xl border border-[#E4E6F0] bg-white p-5 shadow-[0_12px_36px_rgba(24,24,27,0.04)] sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F0F1F6] pb-5">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
            <Calculator className="h-3.5 w-3.5" />
            {calc.eyebrow}
          </div>
          <h3 className="mt-1.5 text-balance text-xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#18181B] sm:text-2xl">
            {calc.title}
          </h3>
          <p className="mt-1.5 text-pretty text-xs leading-[1.65] text-[#52525C] sm:text-sm">
            {calc.sub}
          </p>
        </div>

        {/* SaaS Tier Selector */}
        <div className="inline-flex rounded-xl border border-[#E5E6EC] bg-[#F6F7FB] p-1">
          {(["pro", "prime"] as SaasTier[]).map((key) => {
            const active = tier === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTier(key)}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-[#64646E] hover:text-[#18181B]"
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
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="calc-outlets"
                className="font-semibold text-[#18181B]"
              >
                {calc.outletsLabel}
              </label>
              <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#F4F5FA] px-2.5 py-0.5 font-sans font-bold tabular-nums text-indigo-700">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E8EAF5] accent-indigo-600"
            />
            <div className="mt-1.5 flex justify-between font-sans text-[11px] font-medium tabular-nums text-[#8E8E98]">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
            </div>
          </div>

          {/* Years Slider */}
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <label
                htmlFor="calc-years"
                className="font-semibold text-[#18181B]"
              >
                {calc.yearsLabel}
              </label>
              <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#F4F5FA] px-2.5 py-0.5 font-sans font-bold tabular-nums text-indigo-700">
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
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E8EAF5] accent-indigo-600"
            />
            <div className="mt-1.5 flex justify-between font-sans text-[11px] font-medium tabular-nums text-[#8E8E98]">
              <span>1 {calc.yearUnit}</span>
              <span>2 {calc.yearUnit}</span>
              <span>3 {calc.yearUnit}</span>
            </div>
          </div>

          {/* Assumptions — Hairline Open Layout (Zero Mobile Wrapping Glitches) */}
          <div className="space-y-2 border-t border-[#F0F1F6] pt-4 text-xs text-[#64646E]">
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0">{calc.refSaasLabel}</span>
              <span className="shrink-0 whitespace-nowrap text-right font-sans font-semibold tabular-nums text-[#18181B]">
                {tier === "pro"
                  ? v8.calculatorRates.pro
                  : v8.calculatorRates.prime}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0">{calc.onetimeBuildLabel}</span>
              <span className="shrink-0 whitespace-nowrap text-right font-sans font-semibold tabular-nums text-emerald-700">
                Rp {ILLUSTRATIVE_ONETIME_BUILD.toLocaleString("id-ID")} (1×)
              </span>
            </div>
          </div>
        </div>

        {/* Right Live Breakdown — Single Flattened Container on Mobile */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-[#F7F8FC] p-4 sm:border sm:border-[#E4E7F5] sm:p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#EAECF4] bg-white p-3.5">
                <p className="text-[11px] font-medium text-[#64646E]">
                  {calc.totalSaasLabel} ({years} {calc.yearUnit})
                </p>
                <p className="mt-1 font-sans text-sm font-bold tabular-nums text-[#64646E] line-through decoration-[#9A9AA8] sm:text-base">
                  <NumberTicker
                    value={totalSaasCost}
                    prefix="Rp "
                    durationMs={340}
                  />
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5">
                <p className="text-[11px] font-medium text-emerald-800">
                  {calc.breakEvenLabel}
                </p>
                <p className="mt-1 font-sans text-sm font-extrabold tabular-nums text-emerald-800 sm:text-base">
                  ~{breakEvenMonths} {calc.monthUnit}
                </p>
              </div>
            </div>

            {/* Unified Obsidian Charcoal Savings Card (Zero Blue-on-Blue Clash) */}
            <div className="relative mt-3.5 overflow-hidden rounded-2xl border border-[#242634] bg-[#14151C] p-4 text-white shadow-[0_14px_34px_rgba(20,21,28,0.16)] sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-indigo-500/15 blur-2xl"
              />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                  <TrendingDown className="h-3.5 w-3.5 shrink-0" />
                  {calc.netSavingsLabel}
                </span>
                <span className="shrink-0 whitespace-nowrap rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 font-sans text-[11px] font-medium tabular-nums text-zinc-300">
                  {outlets} {calc.outletUnit} · {years} {calc.yearUnit}
                </span>
              </div>
              <p className="relative z-10 mt-2 font-sans text-2xl font-extrabold tracking-tight tabular-nums text-white sm:text-3xl">
                <NumberTicker
                  value={netSavings}
                  prefix="Rp "
                  durationMs={380}
                />
              </p>
              <p className="relative z-10 mt-1 text-xs text-zinc-400">
                {calc.netSavingsSub}
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-[#64646E]">*{calc.footnote}</p>
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("strata-prefill-calculator", {
                      detail: {
                        outlets,
                        years,
                        tierLabel:
                          tier === "pro" ? calc.tierPro : calc.tierPrime,
                        netSavings,
                        breakEvenMonths,
                      },
                    })
                  );
                  document
                    .getElementById("brief")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(79,70,229,0.2)] transition-colors hover:bg-indigo-700 sm:w-auto cursor-pointer"
              >
                {calc.cta}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
