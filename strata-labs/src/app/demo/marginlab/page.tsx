"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  Plus,
  Trash2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  MARGINLAB_PRESETS,
  type MarginRecipePreset,
} from "@/data/demoSeed";
import { formatIDR, useSandboxStore } from "@/lib/demoStore";
import { SandboxTopBar } from "@/components/demo/SandboxTopBar";
import { cn } from "@/lib/utils";

function clonePreset(preset: MarginRecipePreset): MarginRecipePreset {
  return {
    ...preset,
    directMaterials: preset.directMaterials.map((d) => ({ ...d })),
    variableOverhead: preset.variableOverhead.map((o) => ({ ...o })),
    packaging: preset.packaging.map((p) => ({ ...p })),
  };
}

function roundToHundred(val: number) {
  return Math.ceil(val / 100) * 100;
}

export default function MarginLabDemoPage() {
  const { transactions } = useSandboxStore();
  const onlineQueueCount = transactions.filter(
    (t) => t.status === "Antrean Online"
  ).length;

  const [selectedPresetId, setSelectedPresetId] = useState(
    MARGINLAB_PRESETS[0].id
  );
  const [recipe, setRecipe] = useState<MarginRecipePreset>(() =>
    clonePreset(MARGINLAB_PRESETS[0])
  );

  const handleSelectPreset = (presetId: string) => {
    const found =
      MARGINLAB_PRESETS.find((p) => p.id === presetId) ?? MARGINLAB_PRESETS[0];
    setSelectedPresetId(found.id);
    setRecipe(clonePreset(found));
  };

  const handleReset = () => {
    handleSelectPreset(selectedPresetId);
  };

  const calc = useMemo(() => {
    const portions = Math.max(1, recipe.portionsPerBatch);
    const materialPerPortion =
      recipe.directMaterials.reduce((s, i) => s + Math.max(0, i.totalCost), 0) /
      portions;
    const bopPerPortion =
      recipe.variableOverhead.reduce((s, i) => s + Math.max(0, i.totalCost), 0) /
      portions;
    const packagingPerPortion = recipe.packaging.reduce(
      (s, i) => s + Math.max(0, i.unitCost),
      0
    );

    const totalHpp = materialPerPortion + bopPerPortion + packagingPerPortion;
    const safeTotal = Math.max(1, totalHpp);

    const materialPct = (materialPerPortion / safeTotal) * 100;
    const bopPct = (bopPerPortion / safeTotal) * 100;
    const packagingPct = (packagingPerPortion / safeTotal) * 100;

    const marginRatio = Math.min(0.88, Math.max(0.1, recipe.targetMarginPct / 100));
    const offlinePrice = roundToHundred(totalHpp / (1 - marginRatio));
    const offlineProfit = offlinePrice - totalHpp;

    const commRatio = Math.min(0.4, Math.max(0, recipe.appCommissionPct / 100));
    const onlinePrice = roundToHundred(
      (offlinePrice + recipe.fixedAppFee) / (1 - commRatio)
    );

    const orderGross = onlinePrice * Math.max(1, recipe.promoQty);
    const rawDiscount = orderGross * (recipe.promoDiscountPct / 100);
    const appliedDiscount = Math.min(rawDiscount, Math.max(0, recipe.promoDiscountCap));
    const customerPays = Math.max(0, orderGross - appliedDiscount);
    const appCommissionAmt = Math.round(orderGross * commRatio);
    const netPayout =
      orderGross - appliedDiscount - appCommissionAmt - recipe.fixedAppFee;
    const orderTotalHpp = totalHpp * Math.max(1, recipe.promoQty);
    const promoNetProfit = netPayout - orderTotalHpp;
    const promoMarginPct =
      netPayout > 0 ? (promoNetProfit / netPayout) * 100 : -100;

    return {
      materialPerPortion,
      bopPerPortion,
      packagingPerPortion,
      totalHpp,
      materialPct,
      bopPct,
      packagingPct,
      offlinePrice,
      offlineProfit,
      onlinePrice,
      orderGross,
      appliedDiscount,
      customerPays,
      appCommissionAmt,
      netPayout,
      orderTotalHpp,
      promoNetProfit,
      promoMarginPct,
      isPromoSafe: promoNetProfit > 0 && promoMarginPct >= 20,
    };
  }, [recipe]);

  const advisorMessage = useMemo(() => {
    if (calc.promoNetProfit <= 0) {
      return `Peringatan kebocoran margin! Diskon ${recipe.promoDiscountPct}% (cap ${formatIDR(recipe.promoDiscountCap)}) membuat pesanan ${recipe.promoQty} porsi mengalami rugi ${formatIDR(Math.abs(calc.promoNetProfit))}. Turunkan cap diskon atau naikkan minimal pembelian ke ${recipe.promoQty + 1} porsi.`;
    }
    if (calc.promoMarginPct < 22) {
      return `Promo masih menghasilkan laba ${formatIDR(calc.promoNetProfit)}, namun margin bersih menipis di ${calc.promoMarginPct.toFixed(1)}%. Pertimbangkan paket bundling minuman margin tinggi (+Rp 8.000) agar net payout lebih sehat.`;
    }
    return `Struktur harga sehat! Bahan utama menyerap ${calc.materialPct.toFixed(1)}% dari HPP (${formatIDR(calc.totalHpp)}/porsi). Kampanye promo tetap menghasilkan laba bersih aman sebesar ${formatIDR(calc.promoNetProfit)} (${calc.promoMarginPct.toFixed(1)}% dari net payout).`;
  }, [calc, recipe.promoDiscountCap, recipe.promoDiscountPct, recipe.promoQty]);

  return (
    <div className="min-h-[100dvh] bg-[#F9F9FB] text-[#141416]">
      <SandboxTopBar active="marginlab" onReset={handleReset} onlineQueueCount={onlineQueueCount} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header + Preset Switcher */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E8EC] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
              <Calculator className="h-3.5 w-3.5" />
              MARGINLAB FINANCIAL ENGINE · STANDAR SAK EMKM
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-3xl">
              Simulasi HPP 3 Pilar & Proteksi Margin Promo
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#64646E]">
              Ubah angka bahan baku, BOP variabel, kemasan, atau diskon ojol di
              bawah ini agar seluruh perhitungan HPP & net payout langsung berubah
              real-time menggunakan 100% data resep fiktif.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {MARGINLAB_PRESETS.map((preset) => {
              const active = preset.id === selectedPresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
                    active
                      ? "border-[#141416] bg-[#141416] text-white"
                      : "border-[#E5E6EC] bg-white text-[#64646E] hover:border-[#141416] hover:text-[#141416]"
                  )}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-12">
          {/* LEFT: 3-Pillar Inputs & Pricing Controls */}
          <div className="space-y-6 lg:col-span-7">
            {/* Batch Info */}
            <section className="rounded-[22px] border border-[#E8E8EC] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                    Modul 01 · Konfigurasi Resep Simulasi
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-[#141416]">
                    {recipe.name}
                  </h2>
                  <p className="text-xs text-[#64646E]">{recipe.category}</p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#EAEBF0] bg-[#FAFAFC] px-3.5 py-2">
                  <label
                    htmlFor="portions-input"
                    className="text-xs font-medium text-[#64646E]"
                  >
                    Hasil / Batch:
                  </label>
                  <input
                    id="portions-input"
                    type="number"
                    min={1}
                    max={500}
                    value={recipe.portionsPerBatch}
                    onChange={(e) =>
                      setRecipe((prev) => ({
                        ...prev,
                        portionsPerBatch: Math.max(1, Number(e.target.value) || 1),
                      }))
                    }
                    className="w-16 rounded-lg border border-[#DDDDE4] bg-white px-2 py-1 text-center font-mono text-sm font-bold text-[#141416]"
                  />
                  <span className="font-mono text-xs text-[#64646E]">porsi</span>
                </div>
              </div>

              {/* A. Bahan Baku Utama */}
              <div className="mt-6 border-t border-[#F1F1F5] pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#141416]">
                      A. Bahan Baku Utama (Direct Material)
                    </h3>
                    <p className="text-xs text-[#64646E]">
                      Total biaya beli bahan utama untuk 1 batch ({recipe.portionsPerBatch} porsi)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRecipe((prev) => ({
                        ...prev,
                        directMaterials: [
                          ...prev.directMaterials,
                          {
                            id: `dm-${Date.now()}`,
                            name: "Bahan Tambahan Baru",
                            totalCost: 10000,
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1 text-xs font-semibold text-[#141416] hover:border-[#141416]"
                  >
                    <Plus className="h-3 w-3" />
                    Tambah
                  </button>
                </div>

                <div className="mt-3 space-y-2.5">
                  {recipe.directMaterials.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 items-center gap-2 rounded-xl border border-[#EFEFF4] bg-[#FAFAFC] p-2.5"
                    >
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          setRecipe((prev) => ({
                            ...prev,
                            directMaterials: prev.directMaterials.map((x) =>
                              x.id === item.id ? { ...x, name: e.target.value } : x
                            ),
                          }))
                        }
                        className="col-span-6 rounded-lg border border-transparent bg-transparent px-2 py-1 text-xs font-medium text-[#141416] focus:border-[#DDDDE4] focus:bg-white focus:outline-none sm:col-span-7"
                      />
                      <div className="col-span-5 flex items-center gap-1 sm:col-span-4">
                        <span className="font-mono text-[11px] text-[#64646E]">Rp</span>
                        <input
                          type="number"
                          min={0}
                          step={500}
                          value={item.totalCost}
                          onChange={(e) =>
                            setRecipe((prev) => ({
                              ...prev,
                              directMaterials: prev.directMaterials.map((x) =>
                                x.id === item.id
                                  ? { ...x, totalCost: Number(e.target.value) || 0 }
                                  : x
                              ),
                            }))
                          }
                          className="w-full rounded-lg border border-[#E2E2E8] bg-white px-2 py-1 font-mono text-xs font-semibold text-[#141416]"
                        />
                      </div>
                      <button
                        type="button"
                        aria-label="Hapus bahan"
                        onClick={() =>
                          setRecipe((prev) => ({
                            ...prev,
                            directMaterials:
                              prev.directMaterials.length > 1
                                ? prev.directMaterials.filter((x) => x.id !== item.id)
                                : prev.directMaterials,
                          }))
                        }
                        className="col-span-1 flex justify-center text-[#9A9AA6] hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* B. BOP Variabel */}
              <div className="mt-5 border-t border-[#F1F1F5] pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#141416]">
                      B. Biaya Operasional Produksi (BOP Variabel)
                    </h3>
                    <p className="text-xs text-[#64646E]">
                      Gas LPG, listrik, minyak goreng, air & bumbu pelengkap per batch
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRecipe((prev) => ({
                        ...prev,
                        variableOverhead: [
                          ...prev.variableOverhead,
                          {
                            id: `op-${Date.now()}`,
                            name: "Utilitas Tambahan",
                            totalCost: 3000,
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1 text-xs font-semibold text-[#141416] hover:border-[#141416]"
                  >
                    <Plus className="h-3 w-3" />
                    Tambah
                  </button>
                </div>

                <div className="mt-3 space-y-2.5">
                  {recipe.variableOverhead.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 items-center gap-2 rounded-xl border border-[#EFEFF4] bg-[#FAFAFC] p-2.5"
                    >
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          setRecipe((prev) => ({
                            ...prev,
                            variableOverhead: prev.variableOverhead.map((x) =>
                              x.id === item.id ? { ...x, name: e.target.value } : x
                            ),
                          }))
                        }
                        className="col-span-6 rounded-lg border border-transparent bg-transparent px-2 py-1 text-xs font-medium text-[#141416] focus:border-[#DDDDE4] focus:bg-white focus:outline-none sm:col-span-7"
                      />
                      <div className="col-span-5 flex items-center gap-1 sm:col-span-4">
                        <span className="font-mono text-[11px] text-[#64646E]">Rp</span>
                        <input
                          type="number"
                          min={0}
                          step={500}
                          value={item.totalCost}
                          onChange={(e) =>
                            setRecipe((prev) => ({
                              ...prev,
                              variableOverhead: prev.variableOverhead.map((x) =>
                                x.id === item.id
                                  ? { ...x, totalCost: Number(e.target.value) || 0 }
                                  : x
                              ),
                            }))
                          }
                          className="w-full rounded-lg border border-[#E2E2E8] bg-white px-2 py-1 font-mono text-xs font-semibold text-[#141416]"
                        />
                      </div>
                      <button
                        type="button"
                        aria-label="Hapus BOP"
                        onClick={() =>
                          setRecipe((prev) => ({
                            ...prev,
                            variableOverhead:
                              prev.variableOverhead.length > 1
                                ? prev.variableOverhead.filter((x) => x.id !== item.id)
                                : prev.variableOverhead,
                          }))
                        }
                        className="col-span-1 flex justify-center text-[#9A9AA6] hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* C. Kemasan */}
              <div className="mt-5 border-t border-[#F1F1F5] pt-5">
                <h3 className="text-sm font-bold text-[#141416]">
                  C. Kemasan Produksi (Biaya per Porsi)
                </h3>
                <div className="mt-3 space-y-2.5">
                  {recipe.packaging.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 items-center gap-2 rounded-xl border border-[#EFEFF4] bg-[#FAFAFC] p-2.5"
                    >
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) =>
                          setRecipe((prev) => ({
                            ...prev,
                            packaging: prev.packaging.map((x) =>
                              x.id === item.id ? { ...x, name: e.target.value } : x
                            ),
                          }))
                        }
                        className="col-span-7 rounded-lg border border-transparent bg-transparent px-2 py-1 text-xs font-medium text-[#141416] focus:border-[#DDDDE4] focus:bg-white focus:outline-none sm:col-span-8"
                      />
                      <div className="col-span-5 flex items-center gap-1 sm:col-span-4">
                        <span className="font-mono text-[11px] text-[#64646E]">Rp</span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={item.unitCost}
                          onChange={(e) =>
                            setRecipe((prev) => ({
                              ...prev,
                              packaging: prev.packaging.map((x) =>
                                x.id === item.id
                                  ? { ...x, unitCost: Number(e.target.value) || 0 }
                                  : x
                              ),
                            }))
                          }
                          className="w-full rounded-lg border border-[#E2E2E8] bg-white px-2 py-1 font-mono text-xs font-semibold text-[#141416]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Modul 02–04: Harga Toko, Komisi Ojol & Simulasi Promo */}
            <section className="rounded-[22px] border border-[#E8E8EC] bg-white p-5 sm:p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                Modul 02–04 · Strategi Harga & Simulasi Promo Aplikasi
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#141416]">
                Atur Margin, Komisi Ojol & Skema Diskon
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#141416]">
                      Target Gross Margin Toko
                    </span>
                    <span className="font-mono font-bold text-indigo-600">
                      {recipe.targetMarginPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={75}
                    value={recipe.targetMarginPct}
                    onChange={(e) =>
                      setRecipe((prev) => ({
                        ...prev,
                        targetMarginPct: Number(e.target.value),
                      }))
                    }
                    className="mt-2 w-full accent-[#141416]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-[#141416]">
                      Komisi Aplikasi (GoFood / Grab / Shopee)
                    </span>
                    <span className="font-mono font-bold text-indigo-600">
                      {recipe.appCommissionPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={30}
                    value={recipe.appCommissionPct}
                    onChange={(e) =>
                      setRecipe((prev) => ({
                        ...prev,
                        appCommissionPct: Number(e.target.value),
                      }))
                    }
                    className="mt-2 w-full accent-[#141416]"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-4 border-t border-[#F1F1F5] pt-5 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#141416]">
                    Jumlah Porsi Promo
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={recipe.promoQty}
                    onChange={(e) =>
                      setRecipe((prev) => ({
                        ...prev,
                        promoQty: Math.max(1, Number(e.target.value) || 1),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E2E2E8] bg-[#FAFAFC] px-3 py-2 font-mono text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416]">
                    Diskon Promo (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={recipe.promoDiscountPct}
                    onChange={(e) =>
                      setRecipe((prev) => ({
                        ...prev,
                        promoDiscountPct: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E2E2E8] bg-[#FAFAFC] px-3 py-2 font-mono text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416]">
                    Maksimal Diskon / Cap (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={recipe.promoDiscountCap}
                    onChange={(e) =>
                      setRecipe((prev) => ({
                        ...prev,
                        promoDiscountCap: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E2E2E8] bg-[#FAFAFC] px-3 py-2 font-mono text-sm font-semibold"
                  />
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT: Sticky Real-Time Financial Summary & AI Advisor */}
          <aside className="space-y-5 lg:sticky lg:top-20 lg:col-span-5">
            <div className="rounded-[24px] border border-[#E8E8EC] bg-white p-6 shadow-[0_12px_36px_rgba(20,20,22,0.04)]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64646E]">
                  Total HPP Murni / Porsi
                </span>
                <span className="rounded-full bg-[#F4F5FA] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-700">
                  Live SAK EMKM
                </span>
              </div>

              <p className="mt-2 font-mono text-3xl font-extrabold tracking-tight text-[#141416]">
                {formatIDR(calc.totalHpp)}
              </p>

              {/* 3-Pillar Proportion Bar */}
              <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-[#F1F2F6]">
                <div
                  style={{ width: `${calc.materialPct}%` }}
                  className="bg-emerald-500 transition-all duration-300"
                />
                <div
                  style={{ width: `${calc.bopPct}%` }}
                  className="bg-indigo-500 transition-all duration-300"
                />
                <div
                  style={{ width: `${calc.packagingPct}%` }}
                  className="bg-amber-500 transition-all duration-300"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-xl bg-[#FAFAFC] p-2.5">
                  <p className="text-[10px] text-[#64646E]">Bahan Utama</p>
                  <p className="mt-0.5 font-mono font-bold text-[#141416]">
                    {formatIDR(calc.materialPerPortion)}
                  </p>
                  <p className="font-mono text-[10px] text-emerald-700">
                    {calc.materialPct.toFixed(1)}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAFC] p-2.5">
                  <p className="text-[10px] text-[#64646E]">BOP Variabel</p>
                  <p className="mt-0.5 font-mono font-bold text-[#141416]">
                    {formatIDR(calc.bopPerPortion)}
                  </p>
                  <p className="font-mono text-[10px] text-indigo-700">
                    {calc.bopPct.toFixed(1)}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAFC] p-2.5">
                  <p className="text-[10px] text-[#64646E]">Kemasan</p>
                  <p className="mt-0.5 font-mono font-bold text-[#141416]">
                    {formatIDR(calc.packagingPerPortion)}
                  </p>
                  <p className="font-mono text-[10px] text-amber-700">
                    {calc.packagingPct.toFixed(1)}%
                  </p>
                </div>
              </div>

              {/* Offline vs Online Price Cards */}
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#F1F1F5] pt-4">
                <div className="rounded-2xl border border-[#ECECF0] bg-[#FAFAFC] p-3.5">
                  <p className="font-mono text-[10px] text-[#64646E]">
                    Harga Toko (Offline)
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#141416]">
                    {formatIDR(calc.offlinePrice)}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-emerald-700">
                    Laba {formatIDR(calc.offlineProfit)}/porsi
                  </p>
                </div>
                <div className="rounded-2xl border border-[#ECECF0] bg-[#FAFAFC] p-3.5">
                  <p className="font-mono text-[10px] text-[#64646E]">
                    Harga Online (Ojol)
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#141416]">
                    {formatIDR(calc.onlinePrice)}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-indigo-700">
                    Termasuk Komisi {recipe.appCommissionPct}%
                  </p>
                </div>
              </div>

              {/* Struk Simulasi App */}
              <div className="mt-5 rounded-2xl border border-[#EAEBF0] bg-[#FAFAFC] p-4">
                <div className="flex items-center justify-between border-b border-dashed border-[#DCDCE4] pb-2.5">
                  <span className="font-mono text-xs font-bold text-[#141416]">
                    Struk Simulasi Promo App
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold",
                      calc.isPromoSafe
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    )}
                  >
                    {calc.isPromoSafe ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        Promo Aman
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3 w-3" />
                        Margin Tipis / Rugi
                      </>
                    )}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 font-mono text-xs">
                  <div className="flex justify-between text-[#64646E]">
                    <span>Pesanan ({recipe.promoQty} porsi)</span>
                    <span className="text-[#141416]">
                      {formatIDR(calc.orderGross)}
                    </span>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>Diskon (Cap {formatIDR(recipe.promoDiscountCap)})</span>
                    <span>− {formatIDR(calc.appliedDiscount)}</span>
                  </div>
                  <div className="flex justify-between text-[#64646E]">
                    <span>Dibayar Konsumen</span>
                    <span className="font-semibold text-[#141416]">
                      {formatIDR(calc.customerPays)}
                    </span>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>Komisi App ({recipe.appCommissionPct}%)</span>
                    <span>− {formatIDR(calc.appCommissionAmt)}</span>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>Biaya Layanan Tetap</span>
                    <span>− {formatIDR(recipe.fixedAppFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-[#DCDCE4] pt-2 text-[#141416]">
                    <span>Net Payout ke Toko</span>
                    <span className="font-bold">{formatIDR(calc.netPayout)}</span>
                  </div>
                  <div className="flex justify-between text-[#64646E]">
                    <span>Modal HPP ({recipe.promoQty} porsi)</span>
                    <span>− {formatIDR(calc.orderTotalHpp)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#DCDCE4] pt-2 text-sm font-extrabold">
                    <span className="text-[#141416]">Laba Bersih Promo</span>
                    <span
                      className={
                        calc.promoNetProfit > 0
                          ? "text-emerald-700"
                          : "text-rose-600"
                      }
                    >
                      {calc.promoNetProfit >= 0 ? "+" : ""}
                      {formatIDR(calc.promoNetProfit)}
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Advisor Card */}
              <div className="mt-4 rounded-2xl border border-[#DFE2F7] bg-[#F5F6FF] p-4">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                      AI Margin Advisor (Simulasi)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#383A4E]">
                      {advisorMessage}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
