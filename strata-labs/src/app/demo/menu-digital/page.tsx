"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShoppingBag,
  Plus,
  Minus,
  QrCode,
  CheckCircle2,
  ArrowRight,
  Search,
  Send,
  X,
} from "lucide-react";
import { DEMO_BRAND, type DemoMenuItem, type DemoOrderItem } from "@/data/demoSeed";
import { formatIDR, useSandboxStore } from "@/lib/demoStore";
import { SandboxTopBar } from "@/components/demo/SandboxTopBar";
import { cn } from "@/lib/utils";

type CategoryFilter = "Semua" | DemoMenuItem["category"];

interface CartEntry {
  item: DemoMenuItem;
  qty: number;
  spicyLevel?: string;
}

interface AiMessage {
  role: "ai" | "user";
  text: string;
  recommendedIds?: string[];
}

const CATEGORIES: CategoryFilter[] = [
  "Semua",
  "Paket Hemat",
  "Menu Utama",
  "Cemilan",
  "Minuman",
];

const QUICK_AI_PROMPTS = [
  "Rekomendasi menu paling laris?",
  "Paket hemat di bawah Rp 28rb",
  "Menu tidak pedas + minuman segar",
];

export default function MenuDigitalDemoPage() {
  const { menu, transactions, createOrder, resetSandbox } = useSandboxStore();
  const onlineQueueCount = transactions.filter(
    (t) => t.status === "Antrean Online"
  ).length;

  const [serviceMode, setServiceMode] = useState<"Dine-In" | "Takeaway" | "Delivery">("Dine-In");
  const [category, setCategory] = useState<CategoryFilter>("Semua");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [customerName, setCustomerName] = useState("Pengunjung Demo");
  const [tableNote, setTableNote] = useState("Meja 05");

  // AI Concierge State
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([
    {
      role: "ai",
      text: "Halo! Saya Asisten Menu AI Kedai Nusantara. Mau cari menu terlaris, paket hemat, atau menu tidak pedas? Klik saran cepat di bawah atau ketik seleramu.",
      recommendedIds: ["mn-2", "mn-6"],
    },
  ]);

  // Checkout / QRIS Modal State
  const [qrisOpen, setQrisOpen] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const matchCat = category === "Semua" || item.category === category;
      const matchQuery =
        query.trim() === "" ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [menu, category, query]);

  const addToCart = (item: DemoMenuItem) => {
    if (!item.available) return;
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          qty: existing ? existing.qty + 1 : 1,
          spicyLevel: existing?.spicyLevel ?? (item.spicyOption ? "Level 1" : undefined),
        },
      };
    });
  };

  const updateQty = (menuId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[menuId];
      if (!existing) return prev;
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[menuId];
        return clone;
      }
      return { ...prev, [menuId]: { ...existing, qty: nextQty } };
    });
  };

  const setSpicy = (menuId: string, level: string) => {
    setCart((prev) => {
      const existing = prev[menuId];
      if (!existing) return prev;
      return { ...prev, [menuId]: { ...existing, spicyLevel: level } };
    });
  };

  const cartList = Object.values(cart);
  const totalItems = cartList.reduce((s, e) => s + e.qty, 0);
  const subtotal = cartList.reduce((s, e) => s + e.item.price * e.qty, 0);
  const pb1Tax = Math.round(subtotal * 0.1);
  const grandTotal = subtotal + pb1Tax;

  const handleAskAi = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();

    let reply =
      "Berdasarkan favorit pelanggan hari ini, saya rekomendasikan Paket Hemat Geprek + Es Teh dan Kopi Susu Gula Aren 250ml untuk kombinasi paling pas.";
    let recIds: string[] = ["mn-2", "mn-6"];

    if (lower.includes("tidak pedas") || lower.includes("anak") || lower.includes("manis")) {
      reply =
        "Untuk pilihan tidak pedas dan ramah keluarga, Rice Bowl Beef Teriyaki dipadukan dengan Es Jeruk Peras Murni adalah favorit utama!";
      recIds = ["mn-3", "mn-7"];
    } else if (lower.includes("hemat") || lower.includes("murah") || lower.includes("25") || lower.includes("28")) {
      reply =
        "Pilihan paling hemat & mengenyangkan: Paket Hemat Geprek + Es Teh (Rp 27.000) atau Nasi Tongkol Kemangi (Rp 22.000). Bisa tambah Tahu Walik untuk sharing!";
      recIds = ["mn-2", "mn-4", "mn-5"];
    } else if (lower.includes("minum") || lower.includes("kopi") || lower.includes("segar")) {
      reply =
        "Untuk minuman unggulan: Kopi Susu Gula Aren 250ml (creamy & balance) dan Es Jeruk Peras Murni (segar tanpa pemanis buatan).";
      recIds = ["mn-6", "mn-7"];
    } else if (lower.includes("laris") || lower.includes("best") || lower.includes("rekomen")) {
      reply =
        "Top 2 Best Seller di Kedai Nusantara: Ayam Geprek Sambal Matah (bisa atur level 0–3) dan Rice Bowl Beef Teriyaki, ditambah Kopi Susu Gula Aren.";
      recIds = ["mn-1", "mn-3", "mn-6"];
    }

    setAiMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      { role: "ai", text: reply, recommendedIds: recIds },
    ]);
    setAiInput("");
  };

  const handleSimulatePayment = () => {
    if (cartList.length === 0) return;
    const orderItems: DemoOrderItem[] = cartList.map((e) => ({
      menuId: e.item.id,
      name: e.item.name,
      qty: e.qty,
      unitPrice: e.item.price,
      unitHpp: e.item.hpp,
      note: e.spicyLevel,
    }));

    const newId = createOrder({
      customerName: customerName || "Pengunjung Demo",
      channel: "Menu Digital",
      tableOrNote: `${serviceMode} · ${tableNote || "Online"}`,
      status: "Antrean Online",
      items: orderItems,
      discount: 0,
      paymentMethod: "QRIS Dinamis",
    });

    setCompletedOrderId(newId);
    setCart({});
    setQrisOpen(false);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F9F9FB] text-[#141416]">
      <SandboxTopBar
        active="menu-digital"
        onReset={() => {
          resetSandbox();
          setCart({});
          setCompletedOrderId(null);
        }}
        onlineQueueCount={onlineQueueCount}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Completed Order Live Sync Toast Banner */}
        {completedOrderId && (
          <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-bold text-emerald-950">
                  Pembayaran Simulasi Lunas · Nota {completedOrderId} Terkirim!
                </p>
                <p className="text-xs text-emerald-800">
                  Pesananmu sudah langsung masuk ke antrean realtime di ServeCore
                  Kasir POS & memperbarui Laporan PSAK 118.
                </p>
              </div>
            </div>
            <Link
              href="/demo/kasir-pos"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2A2A30]"
            >
              Lihat di ServeCore POS
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {/* Store Hero Card */}
        <section className="mist-hero relative overflow-hidden rounded-[26px] border border-[#E8E8EC] p-6 sm:p-8">
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-700 shadow-2xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {DEMO_BRAND.hours}
                </span>
                <span className="rounded-full bg-white/85 px-3 py-1 font-mono text-[10px] font-semibold text-[#141416]">
                  ★ {DEMO_BRAND.rating} ({DEMO_BRAND.reviews})
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-3xl">
                {DEMO_BRAND.name} — Pesan Instan Tanpa Antre
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-[#64646E]">
                Simulasi menu digital F&B dengan Asisten Menu AI & QRIS Dinamis.
                Setiap pesanan yang Anda selesaikan di sini otomatis tersinkron
                ke layar Kasir POS di tab sebelah.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAiOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#141416] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#2A2A30]"
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
                Tanya Asisten Menu AI
              </button>
              <div className="inline-flex rounded-full border border-white/80 bg-white/85 p-1 backdrop-blur-sm">
                {(["Dine-In", "Takeaway", "Delivery"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setServiceMode(m)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold transition-all",
                      serviceMode === m
                        ? "bg-[#141416] text-white"
                        : "text-[#64646E] hover:text-[#141416]"
                    )}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-12">
          {/* LEFT: Menu Catalog */}
          <div className="lg:col-span-8">
            {/* Search & Categories */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                      category === cat
                        ? "border-[#141416] bg-[#141416] text-white"
                        : "border-[#E8E8EC] bg-white text-[#64646E] hover:border-[#141416] hover:text-[#141416]"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9A9AA6]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari menu..."
                  className="w-full rounded-full border border-[#E5E6EC] bg-white py-1.5 pr-3 pl-8 text-xs text-[#141416] outline-none focus:border-[#141416]"
                />
              </div>
            </div>

            {/* Menu Grid */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {filteredMenu.map((item) => {
                const inCart = cart[item.id];
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex flex-col justify-between rounded-[22px] border border-[#E8E8EC] bg-white p-5 transition-all",
                      !item.available && "opacity-60"
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-full bg-[#F4F5FA] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#64646E]">
                          {item.category}
                        </span>
                        {item.popular && item.available && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
                            Best Seller
                          </span>
                        )}
                        {!item.available && (
                          <span className="rounded-full bg-rose-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-rose-700">
                            Stok Habis
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-[15px] font-bold text-[#141416]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#64646E]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F1F1F5] pt-3.5">
                      <span className="font-mono text-sm font-extrabold text-[#141416]">
                        {formatIDR(item.price)}
                      </span>

                      {inCart ? (
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#141416] bg-[#FAFAFC] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#141416] hover:bg-[#EFEFF4]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-mono text-xs font-bold">
                            {inCart.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#141416] text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={!item.available}
                          onClick={() => addToCart(item)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#141416] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30] disabled:cursor-not-allowed disabled:bg-[#C8C8D2]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah
                        </button>
                      )}
                    </div>

                    {inCart && item.spicyOption && (
                      <div className="mt-3 flex items-center gap-1.5 pt-1">
                        <span className="font-mono text-[10px] text-[#64646E]">
                          Sambal:
                        </span>
                        {["Level 0", "Level 1", "Level 2", "Level 3"].map((lv) => (
                          <button
                            key={lv}
                            type="button"
                            onClick={() => setSpicy(item.id, lv)}
                            className={cn(
                              "rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors",
                              inCart.spicyLevel === lv
                                ? "bg-indigo-600 text-white"
                                : "bg-[#F4F5FA] text-[#64646E]"
                            )}
                          >
                            {lv}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Sticky Cart Summary */}
          <aside className="lg:sticky lg:top-20 lg:col-span-4">
            <div className="rounded-[24px] border border-[#E8E8EC] bg-white p-5 shadow-[0_10px_30px_rgba(20,20,22,0.04)]">
              <div className="flex items-center justify-between border-b border-[#F1F1F5] pb-3.5">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4 text-[#141416]" />
                  <h2 className="text-sm font-bold text-[#141416]">
                    Ringkasan Pesanan
                  </h2>
                </div>
                <span className="rounded-full bg-[#F4F5FA] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#141416]">
                  {serviceMode} · {totalItems} item
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[10px] text-[#64646E]">
                    Nama Pemesan
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1.5 text-xs font-medium text-[#141416]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-[#64646E]">
                    Meja / Catatan
                  </label>
                  <input
                    type="text"
                    value={tableNote}
                    onChange={(e) => setTableNote(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1.5 text-xs font-medium text-[#141416]"
                  />
                </div>
              </div>

              {cartList.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-dashed border-[#E2E2EA] bg-[#FAFAFC] p-6 text-center">
                  <p className="text-xs font-semibold text-[#141416]">
                    Keranjang Masih Kosong
                  </p>
                  <p className="mt-1 text-[11px] text-[#64646E]">
                    Pilih menu dari katalog atau minta rekomendasi dari Asisten
                    Menu AI.
                  </p>
                  <button
                    type="button"
                    onClick={() => setAiOpen(true)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141416] hover:border-[#141416]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                    Bantu Pilih dengan AI
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-4 max-h-56 space-y-2.5 overflow-y-auto pr-1">
                    {cartList.map(({ item, qty, spicyLevel }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl bg-[#FAFAFC] px-3 py-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#141416]">
                            {qty}× {item.name}
                          </p>
                          {spicyLevel && (
                            <p className="font-mono text-[10px] text-indigo-600">
                              {spicyLevel}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 font-mono font-bold text-[#141416]">
                          {formatIDR(item.price * qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[#F1F1F5] pt-3.5 font-mono text-xs">
                    <div className="flex justify-between text-[#64646E]">
                      <span>Subtotal</span>
                      <span>{formatIDR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#64646E]">
                      <span>PB1 Restoran (10%)</span>
                      <span>{formatIDR(pb1Tax)}</span>
                    </div>
                    <div className="flex justify-between pt-1.5 text-sm font-extrabold text-[#141416]">
                      <span>Total Bayar</span>
                      <span>{formatIDR(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQrisOpen(true)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                  >
                    <QrCode className="h-4 w-4" />
                    Bayar dengan QRIS Simulasi
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>
      </main>

      {/* AI Menu Assistant Drawer Modal */}
      {aiOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/30 p-3 backdrop-blur-xs sm:items-center sm:justify-center">
          <div className="flex max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-[26px] border border-[#E8E8EC] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFEFF4] px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#141416]">
                    Asisten Menu AI
                  </p>
                  <p className="font-mono text-[10px] text-emerald-700">
                    Online · Simulasi Concierge F&B
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8E8EC] text-[#64646E] hover:text-[#141416]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F9F9FB] p-4">
              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex flex-col gap-2",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                      msg.role === "user"
                        ? "bg-[#141416] text-white"
                        : "border border-[#E8E8EC] bg-white text-[#141416]"
                    )}
                  >
                    {msg.text}
                  </div>
                  {msg.recommendedIds && (
                    <div className="flex w-full flex-col gap-1.5">
                      {msg.recommendedIds.map((id) => {
                        const found = menu.find((m) => m.id === id);
                        if (!found) return null;
                        return (
                          <div
                            key={id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E6EC] bg-white px-3 py-2 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-[#141416]">
                                {found.name}
                              </p>
                              <p className="font-mono text-[10px] text-[#64646E]">
                                {formatIDR(found.price)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => addToCart(found)}
                              className="shrink-0 rounded-full bg-[#141416] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#2A2A30]"
                            >
                              + Keranjang
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-[#EFEFF4] bg-white p-3.5">
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {QUICK_AI_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleAskAi(q)}
                    className="rounded-full border border-[#E5E6EC] bg-[#FAFAFC] px-2.5 py-1 text-[11px] font-medium text-[#141416] hover:border-[#141416]"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskAi(aiInput);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Tanya selera menu atau budget..."
                  className="flex-1 rounded-full border border-[#E5E6EC] bg-[#FAFAFC] px-3.5 py-2 text-xs outline-none focus:border-[#141416]"
                />
                <button
                  type="submit"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141416] text-white"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* QRIS Simulation Modal */}
      {qrisOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-[26px] border border-[#E8E8EC] bg-white p-6 text-center shadow-2xl">
            <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 font-mono text-[10px] font-bold uppercase text-emerald-700">
              QRIS Dinamis · Mode Simulasi
            </span>
            <h3 className="mt-3 text-lg font-extrabold text-[#141416]">
              {formatIDR(grandTotal)}
            </h3>
            <p className="mt-1 text-xs text-[#64646E]">
              Ini adalah QR simulasi (tidak ada pemotongan saldo nyata). Klik
              tombol di bawah untuk mengirim pesanan ke Kasir POS.
            </p>

            {/* Stylized Clean Vector QR Graphic */}
            <div className="mx-auto my-5 flex h-44 w-44 items-center justify-center rounded-2xl border border-[#E8E8EC] bg-[#FAFAFC] p-4">
              <div className="grid h-full w-full grid-cols-5 grid-rows-5 gap-1.5">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "rounded-xs",
                      [0, 1, 2, 4, 5, 7, 10, 11, 12, 14, 16, 18, 20, 22, 23, 24].includes(
                        i
                      )
                        ? "bg-[#141416]"
                        : "bg-[#E8E8EC]"
                    )}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulatePayment}
              className="w-full rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white hover:bg-[#2A2A30]"
            >
              Simulasikan Pembayaran Lunas →
            </button>
            <button
              type="button"
              onClick={() => setQrisOpen(false)}
              className="mt-2.5 w-full rounded-full border border-[#E5E6EC] px-5 py-2.5 text-xs font-semibold text-[#64646E] hover:text-[#141416]"
            >
              Batal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
