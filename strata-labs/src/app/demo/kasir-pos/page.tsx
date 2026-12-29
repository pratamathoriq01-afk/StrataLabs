"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ReceiptText,
  UtensilsCrossed,
  BarChart3,
  Search,
  Plus,
  Minus,
  Printer,
  Sparkles,
  CheckCircle2,
  Trash2,
  Download,
  Bell,
  X,
} from "lucide-react";
import {
  DEMO_BRAND,
  DEMO_VOUCHERS,
  type DemoMenuItem,
  type DemoOrderItem,
  type DemoTransaction,
} from "@/data/demoSeed";
import { formatIDR, useSandboxStore } from "@/lib/demoStore";
import { SandboxTopBar } from "@/components/demo/SandboxTopBar";
import { cn } from "@/lib/utils";

type PosTab = "kasir" | "menu" | "laporan";

interface PosCartItem {
  item: DemoMenuItem;
  qty: number;
}

export default function KasirPosDemoPage() {
  const {
    menu,
    transactions,
    createOrder,
    completeOnlineOrder,
    deleteTransaction,
    toggleMenuAvailability,
    updateMenuPricing,
    resetSandbox,
  } = useSandboxStore();

  const [activeTab, setActiveTab] = useState<PosTab>("kasir");
  const [search, setSearch] = useState("");
  const [posCart, setPosCart] = useState<Record<string, PosCartItem>>({});
  const [customerName, setCustomerName] = useState("Pelanggan Walk-In");
  const [orderType, setOrderType] = useState<"Dine-In" | "Takeaway">("Dine-In");
  const [selectedVoucher, setSelectedVoucher] = useState("");
  const [manualDiscount, setManualDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] =
    useState<DemoTransaction["paymentMethod"]>("QRIS Dinamis");
  const [receiptTx, setReceiptTx] = useState<DemoTransaction | null>(null);
  const [aiRefreshTick, setAiRefreshTick] = useState(0);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const onlineQueue = useMemo(
    () => transactions.filter((t) => t.status === "Antrean Online"),
    [transactions]
  );

  const cartList = Object.values(posCart);
  const subtotal = cartList.reduce((s, e) => s + e.item.price * e.qty, 0);

  const voucherDiscount = useMemo(() => {
    const v = DEMO_VOUCHERS.find((x) => x.code === selectedVoucher);
    if (!v) return 0;
    if ("flat" in v) return v.flat;
    return Math.min(Math.round((subtotal * v.pct) / 100), v.max);
  }, [selectedVoucher, subtotal]);

  const totalDiscount = Math.min(
    subtotal,
    voucherDiscount + Math.max(0, manualDiscount)
  );
  const netRevenue = Math.max(0, subtotal - totalDiscount);
  const pb1Tax = Math.round(netRevenue * 0.1);
  const grandTotal = netRevenue + pb1Tax;

  const handleCheckout = () => {
    if (cartList.length === 0) return;
    const orderItems: DemoOrderItem[] = cartList.map((e) => ({
      menuId: e.item.id,
      name: e.item.name,
      qty: e.qty,
      unitPrice: e.item.price,
      unitHpp: e.item.hpp,
    }));

    const id = createOrder({
      customerName,
      channel: orderType,
      tableOrNote: orderType === "Dine-In" ? "Kasir Utama" : "Bungkus",
      status: "Lunas",
      items: orderItems,
      discount: totalDiscount,
      voucherCode: selectedVoucher || undefined,
      paymentMethod,
    });

    const totalHpp = orderItems.reduce((s, i) => s + i.unitHpp * i.qty, 0);
    setReceiptTx({
      id,
      createdAt: "Baru saja",
      customerName,
      channel: orderType,
      status: "Lunas",
      items: orderItems,
      subtotal,
      discount: totalDiscount,
      voucherCode: selectedVoucher || undefined,
      pb1Tax,
      netRevenue,
      totalHpp,
      netProfit: netRevenue - totalHpp,
      paymentMethod,
    });

    setPosCart({});
    setSelectedVoucher("");
    setManualDiscount(0);
  };

  // Keyboard shortcuts: "/" search, "F2" checkout
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== "kasir") return;
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "F2") {
        e.preventDefault();
        handleCheckout();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Financial Report Metrics (PSAK 118 & SAK EMKM)
  const report = useMemo(() => {
    const totalRevenue = transactions.reduce((s, t) => s + t.netRevenue, 0);
    const totalHpp = transactions.reduce((s, t) => s + t.totalHpp, 0);
    const totalProfit = transactions.reduce((s, t) => s + t.netProfit, 0);
    const totalPb1 = transactions.reduce((s, t) => s + t.pb1Tax, 0);
    const grossMarginPct =
      totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;
    const aov = transactions.length > 0 ? totalRevenue / transactions.length : 0;

    // Profitability per menu item
    const perMenuMap = new Map<
      string,
      { name: string; qty: number; revenue: number; hpp: number; profit: number }
    >();

    for (const tx of transactions) {
      const discountRatio = tx.subtotal > 0 ? tx.discount / tx.subtotal : 0;
      for (const it of tx.items) {
        const gross = it.unitPrice * it.qty;
        const net = Math.round(gross * (1 - discountRatio));
        const hpp = it.unitHpp * it.qty;
        const curr = perMenuMap.get(it.menuId) ?? {
          name: it.name,
          qty: 0,
          revenue: 0,
          hpp: 0,
          profit: 0,
        };
        curr.qty += it.qty;
        curr.revenue += net;
        curr.hpp += hpp;
        curr.profit += net - hpp;
        perMenuMap.set(it.menuId, curr);
      }
    }

    const perMenu = Array.from(perMenuMap.values()).sort((a, b) => b.qty - a.qty);
    const topMenu = perMenu[0];

    const channelCounts = transactions.reduce<Record<string, number>>((acc, t) => {
      acc[t.channel] = (acc[t.channel] ?? 0) + 1;
      return acc;
    }, {});
    const topChannel =
      Object.entries(channelCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
      "Menu Digital";

    return {
      totalRevenue,
      totalHpp,
      totalProfit,
      totalPb1,
      grossMarginPct,
      aov,
      perMenu,
      topMenu,
      topChannel,
    };
  }, [transactions]);

  const handleExportCsv = () => {
    const header = "Nota,Waktu,Pelanggan,Kanal,Status,OmzetNetto,HPP,LabaBersih,PB1\n";
    const rows = transactions
      .map(
        (t) =>
          `${t.id},"${t.createdAt}","${t.customerName}",${t.channel},${t.status},${t.netRevenue},${t.totalHpp},${t.netProfit},${t.pb1Tax}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-servecore-sandbox.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const addPosItem = (item: DemoMenuItem) => {
    if (!item.available) return;
    setPosCart((prev) => ({
      ...prev,
      [item.id]: { item, qty: prev[item.id] ? prev[item.id].qty + 1 : 1 },
    }));
  };

  const updatePosQty = (id: string, delta: number) => {
    setPosCart((prev) => {
      const curr = prev[id];
      if (!curr) return prev;
      const next = curr.qty + delta;
      if (next <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: { ...curr, qty: next } };
    });
  };

  const filteredPosMenu = menu.filter(
    (m) =>
      search.trim() === "" ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-[100dvh] bg-[#F9F9FB] text-[#141416]">
      <SandboxTopBar
        active="kasir-pos"
        onReset={() => {
          resetSandbox();
          setPosCart({});
          setReceiptTx(null);
        }}
        onlineQueueCount={onlineQueue.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Workspace Header + 3 Module Tabs */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#141416] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                {DEMO_BRAND.suiteName}
              </span>
              <span className="font-mono text-xs text-emerald-700">
                ● Live Sync ke Menu Digital
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#141416]">
              ServeCore POS & Laporan PSAK 118 ({DEMO_BRAND.name})
            </h1>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E5E6EC] bg-white p-1 shadow-2xs">
            {[
              { id: "kasir" as const, label: "Kasir POS", icon: ReceiptText },
              {
                id: "menu" as const,
                label: "Kelola Menu & Margin",
                icon: UtensilsCrossed,
              },
              {
                id: "laporan" as const,
                label: "Laporan & AI PSAK 118",
                icon: BarChart3,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all",
                    isActive
                      ? "bg-[#141416] text-white"
                      : "text-[#64646E] hover:text-[#141416]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1 — KASIR POS */}
        {activeTab === "kasir" && (
          <div className="mt-6 space-y-6">
            {/* Live Online Order Queue from /demo/menu-digital */}
            <section className="rounded-[22px] border border-[#DFE2F7] bg-[#F5F6FF] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-indigo-600" />
                  <h2 className="text-sm font-bold text-[#141416]">
                    Antrean Pesanan Online Realtime ({onlineQueue.length})
                  </h2>
                </div>
                <Link
                  href="/demo/menu-digital"
                  className="text-xs font-semibold text-indigo-700 hover:underline"
                >
                  + Simulasikan Pesanan Baru di Menu Digital →
                </Link>
              </div>

              {onlineQueue.length === 0 ? (
                <p className="mt-2 text-xs text-[#64646E]">
                  Semua pesanan online sudah selesai diproses. Coba buat pesanan
                  di tab <strong>Menu Digital AI</strong> untuk melihatnya masuk
                  otomatis di sini.
                </p>
              ) : (
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {onlineQueue.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col justify-between rounded-2xl border border-white bg-white p-4 shadow-2xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-indigo-700">
                            {order.id}
                          </span>
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
                            {order.paymentMethod}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-[#141416]">
                          {order.customerName}
                        </p>
                        <p className="font-mono text-[11px] text-[#64646E]">
                          {order.tableOrNote} · {order.createdAt}
                        </p>
                        <ul className="mt-2.5 space-y-1 border-t border-[#F1F1F5] pt-2 text-xs text-[#64646E]">
                          {order.items.map((it, idx) => (
                            <li key={idx}>
                              {it.qty}× {it.name}{" "}
                              {it.note ? `(${it.note})` : ""}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#F1F1F5] pt-3">
                        <span className="font-mono text-xs font-bold text-[#141416]">
                          {formatIDR(order.netRevenue)}
                        </span>
                        <button
                          type="button"
                          onClick={() => completeOnlineOrder(order.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Selesaikan
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* POS Main Split */}
            <div className="grid items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A9AA6]" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Ketik '/' untuk cari cepat menu kasir..."
                    className="w-full rounded-2xl border border-[#E5E6EC] bg-white py-3 pr-4 pl-10 text-sm text-[#141416] outline-none focus:border-[#141416]"
                  />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {filteredPosMenu.map((item) => {
                    const qty = posCart[item.id]?.qty ?? 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!item.available}
                        onClick={() => addPosItem(item)}
                        className={cn(
                          "flex flex-col justify-between rounded-[20px] border bg-white p-4 text-left transition-all",
                          qty > 0
                            ? "border-[#141416] ring-1 ring-[#141416]"
                            : "border-[#E8E8EC] hover:border-[#B8B8C4]",
                          !item.available && "cursor-not-allowed opacity-50"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold text-[#64646E]">
                            {item.category}
                          </span>
                          {qty > 0 && (
                            <span className="rounded-full bg-[#141416] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                              {qty}×
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm font-bold text-[#141416]">
                          {item.name}
                        </p>
                        <div className="mt-3 flex items-center justify-between font-mono text-xs">
                          <span className="font-bold text-[#141416]">
                            {formatIDR(item.price)}
                          </span>
                          <span className="text-[10px] text-emerald-700">
                            Laba {formatIDR(item.price - item.hpp)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* POS Receipt Panel */}
              <div className="rounded-[24px] border border-[#E8E8EC] bg-white p-5 shadow-xs lg:sticky lg:top-20 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-[#F1F1F5] pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-[#141416]">
                      Struk Pesanan Kasir
                    </h2>
                    <p className="font-mono text-[10px] text-[#64646E]">
                      Tekan F2 untuk proses pembayaran cepat
                    </p>
                  </div>
                  <div className="inline-flex rounded-full bg-[#F4F5FA] p-0.5 text-[11px] font-semibold">
                    {(["Dine-In", "Takeaway"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setOrderType(t)}
                        className={cn(
                          "rounded-full px-2.5 py-1",
                          orderType === t
                            ? "bg-[#141416] text-white"
                            : "text-[#64646E]"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-mono text-[10px] text-[#64646E]">
                      Nama Pelanggan
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1.5 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-[#64646E]">
                      Metode Bayar
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) =>
                        setPaymentMethod(
                          e.target.value as DemoTransaction["paymentMethod"]
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1.5 text-xs font-medium"
                    >
                      <option value="QRIS Dinamis">QRIS Dinamis</option>
                      <option value="Tunai">Tunai</option>
                      <option value="Transfer">Transfer</option>
                    </select>
                  </div>
                </div>

                {cartList.length === 0 ? (
                  <div className="my-5 rounded-2xl border border-dashed border-[#E2E2EA] bg-[#FAFAFC] p-6 text-center text-xs text-[#64646E]">
                    Ketuk kartu menu di sisi kiri untuk menambahkan pesanan ke
                    struk kasir.
                  </div>
                ) : (
                  <div className="my-4 max-h-48 space-y-2 overflow-y-auto pr-1">
                    {cartList.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl bg-[#FAFAFC] px-3 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#141416]">
                            {item.name}
                          </p>
                          <p className="font-mono text-[10px] text-[#64646E]">
                            {formatIDR(item.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updatePosQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E5E6EC] bg-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-mono font-bold">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updatePosQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#141416] text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5 border-t border-[#F1F1F5] pt-3">
                  <div>
                    <label className="font-mono text-[10px] text-[#64646E]">
                      Voucher Promo
                    </label>
                    <select
                      value={selectedVoucher}
                      onChange={(e) => setSelectedVoucher(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-2.5 py-1.5 text-xs"
                    >
                      <option value="">Tanpa Voucher</option>
                      {DEMO_VOUCHERS.map((v) => (
                        <option key={v.code} value={v.code}>
                          {v.code} · {v.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-[#64646E]">
                      Diskon Manual (Rp)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      value={manualDiscount}
                      onChange={(e) =>
                        setManualDiscount(Math.max(0, Number(e.target.value) || 0))
                      }
                      className="mt-1 w-full rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-2.5 py-1.5 font-mono text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[#F1F1F5] pt-3 font-mono text-xs">
                  <div className="flex justify-between text-[#64646E]">
                    <span>Subtotal</span>
                    <span>{formatIDR(subtotal)}</span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-rose-600">
                      <span>Diskon / Voucher</span>
                      <span>− {formatIDR(totalDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#64646E]">
                    <span>PB1 (10%)</span>
                    <span>{formatIDR(pb1Tax)}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-extrabold text-[#141416]">
                    <span>Total Tagihan</span>
                    <span>{formatIDR(grandTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={cartList.length === 0}
                  onClick={handleCheckout}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30] disabled:cursor-not-allowed disabled:bg-[#C8C8D2]"
                >
                  <Printer className="h-4 w-4" />
                  Proses Pembayaran & Cetak Struk (F2)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2 — KELOLA MENU & MARGIN */}
        {activeTab === "menu" && (
          <section className="mt-6 rounded-[24px] border border-[#E8E8EC] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#141416]">
                  Katalog Produk & Kontrol Margin HPP
                </h2>
                <p className="text-xs text-[#64646E]">
                  Ubah status ketersediaan atau harga/HPP simulasi, dan perubahan
                  langsung tersinkron ke Menu Digital AI.
                </p>
              </div>
              <span className="rounded-full bg-[#F4F5FA] px-3 py-1 font-mono text-xs font-semibold text-[#141416]">
                {menu.filter((m) => m.available).length} / {menu.length} Menu Aktif
              </span>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#EFEFF4] font-mono text-[10px] uppercase text-[#64646E]">
                    <th className="py-3 pr-3">Produk</th>
                    <th className="px-3 py-3">Kategori</th>
                    <th className="px-3 py-3">Harga Jual</th>
                    <th className="px-3 py-3">HPP / Modal</th>
                    <th className="px-3 py-3">Laba Bersih</th>
                    <th className="px-3 py-3">Margin</th>
                    <th className="py-3 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4F4F8]">
                  {menu.map((item) => {
                    const profit = item.price - item.hpp;
                    const margin =
                      item.price > 0 ? (profit / item.price) * 100 : 0;
                    return (
                      <tr key={item.id}>
                        <td className="py-3.5 pr-3 font-semibold text-[#141416]">
                          {item.name}
                        </td>
                        <td className="px-3 py-3.5 text-[#64646E]">
                          {item.category}
                        </td>
                        <td className="px-3 py-3.5">
                          <input
                            type="number"
                            step={500}
                            value={item.price}
                            onChange={(e) =>
                              updateMenuPricing(
                                item.id,
                                Number(e.target.value) || 0,
                                item.hpp
                              )
                            }
                            className="w-24 rounded-lg border border-[#E5E6EC] bg-[#FAFAFC] px-2 py-1 font-mono font-semibold"
                          />
                        </td>
                        <td className="px-3 py-3.5">
                          <input
                            type="number"
                            step={250}
                            value={item.hpp}
                            onChange={(e) =>
                              updateMenuPricing(
                                item.id,
                                item.price,
                                Number(e.target.value) || 0
                              )
                            }
                            className="w-24 rounded-lg border border-[#E5E6EC] bg-[#FAFAFC] px-2 py-1 font-mono font-semibold"
                          />
                        </td>
                        <td
                          className={cn(
                            "px-3 py-3.5 font-mono font-bold",
                            profit >= 0 ? "text-emerald-700" : "text-rose-600"
                          )}
                        >
                          {profit >= 0 ? "+" : ""}
                          {formatIDR(profit)}
                        </td>
                        <td className="px-3 py-3.5 font-mono font-semibold text-[#141416]">
                          {margin.toFixed(1)}%
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => toggleMenuAvailability(item.id)}
                            className={cn(
                              "rounded-full px-3 py-1 font-mono text-[10px] font-bold transition-colors",
                              item.available
                                ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                : "bg-rose-50 text-rose-700 hover:bg-rose-100"
                            )}
                          >
                            {item.available ? "Tersedia" : "Habis"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3 — LAPORAN PSAK 118 & AI COPILOT */}
        {activeTab === "laporan" && (
          <div className="mt-6 space-y-6">
            {/* 5 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  label: "Omzet Netto",
                  value: formatIDR(report.totalRevenue),
                  sub: `${transactions.length} transaksi simulasi`,
                  accent: "text-[#141416]",
                },
                {
                  label: "Total HPP / Modal",
                  value: formatIDR(report.totalHpp),
                  sub: "Beban pokok bahan & porsi",
                  accent: "text-[#141416]",
                },
                {
                  label: "Laba Bersih SAK EMKM",
                  value: formatIDR(report.totalProfit),
                  sub: "Omzet Netto − HPP",
                  accent: "text-emerald-700",
                },
                {
                  label: "Gross Profit Margin",
                  value: `${report.grossMarginPct.toFixed(1)}%`,
                  sub: `AOV ${formatIDR(report.aov)}`,
                  accent: "text-indigo-700",
                },
                {
                  label: "Kepatuhan Pajak PB1",
                  value: formatIDR(report.totalPb1),
                  sub: "Alokasi PB1 10% terpisah",
                  accent: "text-[#141416]",
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl border border-[#E8E8EC] bg-white p-4"
                >
                  <p className="font-mono text-[10px] uppercase text-[#64646E]">
                    {kpi.label}
                  </p>
                  <p className={cn("mt-1.5 font-mono text-lg font-extrabold", kpi.accent)}>
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#64646E]">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* AI Executive Summary Copilot */}
            <section className="rounded-[24px] border border-[#DCE0F7] bg-gradient-to-br from-[#F4F5FF] via-white to-[#F2FBF7] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#141416] text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                      AI Executive Summary & Copilot · PSAK 118
                    </p>
                    <h2 className="text-base font-bold text-[#141416]">
                      Analisis Otomatis Berbasis Transaksi Sandbox Saat Ini
                    </h2>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAiRefreshTick((n) => n + 1)}
                    className="rounded-full border border-[#DCE0F7] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141416] hover:border-[#141416]"
                  >
                    Perbarui Analisis AI
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2A2A30]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white bg-white/90 p-4 text-xs leading-relaxed">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#64646E]">
                    Ringkasan Finansial
                  </p>
                  <p className="mt-1.5 text-[#141416]">
                    Tercatat <strong>{transactions.length} transaksi</strong>{" "}
                    dengan omzet netto{" "}
                    <strong>{formatIDR(report.totalRevenue)}</strong> dan laba
                    bersih SAK EMKM{" "}
                    <strong className="text-emerald-700">
                      {formatIDR(report.totalProfit)}
                    </strong>{" "}
                    (margin {report.grossMarginPct.toFixed(1)}%, AOV{" "}
                    {formatIDR(report.aov)}).
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/90 p-4 text-xs leading-relaxed">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#64646E]">
                    Menu & Kanal Unggulan
                  </p>
                  <p className="mt-1.5 text-[#141416]">
                    Menu terlaris saat ini:{" "}
                    <strong>
                      {report.topMenu?.name ?? "Belum ada transaksi"}
                    </strong>{" "}
                    ({report.topMenu?.qty ?? 0} porsi). Kanal transaksi paling
                    aktif berasal dari <strong>{report.topChannel}</strong>.
                  </p>
                </div>

                <div className="rounded-2xl border border-white bg-white/90 p-4 text-xs leading-relaxed">
                  <p className="font-mono text-[10px] font-bold uppercase text-indigo-700">
                    Rekomendasi Strategi {aiRefreshTick > 0 ? `#${aiRefreshTick + 1}` : ""}
                  </p>
                  <p className="mt-1.5 text-[#141416]">
                    Bundling{" "}
                    <strong>
                      {report.topMenu?.name ?? "Menu Utama"}
                    </strong>{" "}
                    dengan <strong>Kopi Susu Gula Aren</strong> (margin ~65%)
                    atau <strong>Es Jeruk</strong> untuk mendongkrak AOV di atas{" "}
                    {formatIDR(report.aov + 12000)} sambil menyisihkan PB1{" "}
                    {formatIDR(report.totalPb1)}.
                  </p>
                </div>
              </div>
            </section>

            {/* Per-Menu Profitability Table */}
            <section className="rounded-[24px] border border-[#E8E8EC] bg-white p-5 sm:p-6">
              <h3 className="text-base font-bold text-[#141416]">
                Performa Profitabilitas Per Menu (Setelah Alokasi Diskon)
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EFEFF4] font-mono text-[10px] uppercase text-[#64646E]">
                      <th className="py-2.5 pr-3">Nama Menu</th>
                      <th className="px-3 py-2.5">Qty</th>
                      <th className="px-3 py-2.5">Omzet Netto</th>
                      <th className="px-3 py-2.5">Total HPP</th>
                      <th className="py-2.5 pl-3 text-right">Laba Bersih</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F4F8]">
                    {report.perMenu.map((row) => (
                      <tr key={row.name}>
                        <td className="py-3 pr-3 font-semibold text-[#141416]">
                          {row.name}
                        </td>
                        <td className="px-3 py-3 font-mono">{row.qty}</td>
                        <td className="px-3 py-3 font-mono">
                          {formatIDR(row.revenue)}
                        </td>
                        <td className="px-3 py-3 font-mono text-[#64646E]">
                          {formatIDR(row.hpp)}
                        </td>
                        <td
                          className={cn(
                            "py-3 pl-3 text-right font-mono font-bold",
                            row.profit >= 0
                              ? "text-emerald-700"
                              : "text-rose-600"
                          )}
                        >
                          {row.profit >= 0 ? "+" : ""}
                          {formatIDR(row.profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Transaction History */}
            <section className="rounded-[24px] border border-[#E8E8EC] bg-white p-5 sm:p-6">
              <h3 className="text-base font-bold text-[#141416]">
                Riwayat Transaksi Simulasi ({transactions.length})
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[620px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EFEFF4] font-mono text-[10px] uppercase text-[#64646E]">
                      <th className="py-2.5 pr-3">Nota & Waktu</th>
                      <th className="px-3 py-2.5">Pelanggan</th>
                      <th className="px-3 py-2.5">Kanal</th>
                      <th className="px-3 py-2.5">Status</th>
                      <th className="px-3 py-2.5">Omzet Netto</th>
                      <th className="px-3 py-2.5">Laba Bersih</th>
                      <th className="py-2.5 pl-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4F4F8]">
                    {transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td className="py-3 pr-3">
                          <p className="font-mono font-bold text-[#141416]">
                            {tx.id}
                          </p>
                          <p className="text-[10px] text-[#64646E]">
                            {tx.createdAt}
                          </p>
                        </td>
                        <td className="px-3 py-3 font-medium text-[#141416]">
                          {tx.customerName}
                        </td>
                        <td className="px-3 py-3 text-[#64646E]">{tx.channel}</td>
                        <td className="px-3 py-3">
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold",
                              tx.status === "Lunas"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-800"
                            )}
                          >
                            {tx.status}
                          </span>
                        </td>
                        <td className="px-3 py-3 font-mono font-semibold">
                          {formatIDR(tx.netRevenue)}
                        </td>
                        <td className="px-3 py-3 font-mono font-bold text-emerald-700">
                          +{formatIDR(tx.netProfit)}
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => deleteTransaction(tx.id)}
                            title="Hapus transaksi simulasi"
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#9A9AA6] hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Thermal Receipt 58mm Preview Modal */}
      {receiptTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xs rounded-[24px] border border-[#E8E8EC] bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-dashed border-[#DCDCE4] pb-3">
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-700">
                Preview Struk Thermal 58mm
              </span>
              <button
                type="button"
                onClick={() => setReceiptTx(null)}
                className="text-[#64646E] hover:text-[#141416]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-4 rounded-xl bg-[#FAFAFC] p-4 font-mono text-[11px] text-[#141416]">
              <div className="text-center">
                <p className="text-xs font-extrabold uppercase">
                  {DEMO_BRAND.name}
                </p>
                <p className="text-[10px] text-[#64646E]">
                  {DEMO_BRAND.suiteName} · Mode Simulasi
                </p>
              </div>
              <div className="my-2.5 border-y border-dashed border-[#D6D6DF] py-2 text-[10px] text-[#64646E]">
                <p>Nota: {receiptTx.id}</p>
                <p>Pelanggan: {receiptTx.customerName}</p>
                <p>
                  Layanan: {receiptTx.channel} ({receiptTx.paymentMethod})
                </p>
              </div>
              <div className="space-y-1.5">
                {receiptTx.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between gap-2">
                    <span className="truncate">
                      {it.qty}× {it.name}
                    </span>
                    <span className="shrink-0">
                      {formatIDR(it.unitPrice * it.qty)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 space-y-1 border-t border-dashed border-[#D6D6DF] pt-2">
                <div className="flex justify-between text-[#64646E]">
                  <span>Subtotal</span>
                  <span>{formatIDR(receiptTx.subtotal)}</span>
                </div>
                {receiptTx.discount > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Diskon</span>
                    <span>− {formatIDR(receiptTx.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#64646E]">
                  <span>PB1 (10%)</span>
                  <span>{formatIDR(receiptTx.pb1Tax)}</span>
                </div>
                <div className="flex justify-between pt-1 text-xs font-extrabold">
                  <span>TOTAL</span>
                  <span>{formatIDR(receiptTx.netRevenue + receiptTx.pb1Tax)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setReceiptTx(null);
                  setActiveTab("laporan");
                }}
                className="flex-1 rounded-full bg-[#141416] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2A2A30]"
              >
                Lihat di Laporan AI →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
