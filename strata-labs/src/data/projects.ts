export type ProjectSlug =
  | "marginlab"
  | "equilens"
  | "menu-digital"
  | "kasir-pos";

export interface ProjectItem {
  slug: ProjectSlug;
  number: string;
  category: string;
  shortTag: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortBenefit: string;
  liveUrl: string;
  isInternalDemo: boolean;
  highlightMetric: string;
  metrics: { label: string; value: string }[];
  roleInFunnel: string;
  accentTint: "mint" | "indigo" | "peach" | "sky";
  recommendedFormat: string;
  problem: string;
  solution: string;
  features: string[];
  productionSpecs: string[];
  demoNote?: string;
  videoPath?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "marginlab",
    number: "01",
    category: "Finance Logic",
    shortTag: "SAK EMKM",
    title: "MarginLab",
    shortTitle: "MarginLab",
    tagline:
      "Kalkulator HPP 3 Pilar SAK EMKM, Simulasi Promo Aplikasi & AI Advisor",
    shortBenefit: "Simulasi HPP & Promo Ojol Gratis",
    liveUrl: "https://marginlab-id.vercel.app/?demo=true",
    isInternalDemo: false,
    highlightMetric: "Standar SAK EMKM • Mode Simulasi Aman",
    metrics: [
      { label: "Contoh HPP Murni / Porsi", value: "Rp 10.450" },
      { label: "Laba Bersih Simulasi Promo", value: "+Rp 24.450" },
      { label: "Pilar Biaya Produksi", value: "3 Pilar SAK EMKM" },
    ],
    roleInFunnel:
      "Lead magnet utama untuk membantu pebisnis F&B mengecek kebocoran margin sebelum memasang diskon di aplikasi pesan-antar.",
    accentTint: "mint",
    recommendedFormat: "Dashboard Profit & Laporan Otomatis",
    problem:
      "Banyak pemilik usaha kuliner terlihat ramai pesanan di GoFood, GrabFood, dan ShopeeFood, tetapi arus kas justru menipis. Penyebab utamanya adalah perhitungan HPP yang melupakan BOP variabel (gas, minyak, listrik) dan kemasan, ditambah komisi aplikasi 20% + subsidi diskon promo yang tidak pernah disimulasikan sebelum kampanye berjalan.",
    solution:
      "MarginLab dirancang sebagai Financial Engine yang memandu owner menghitung modal riil per porsi berstandar SAK EMKM, menentukan harga jual offline & online yang aman, lalu menampilkan struk simulasi net payout promo secara real-time lengkap dengan AI Advisor.",
    features: [
      "Kalkulasi 3 Pilar SAK EMKM: Bahan Baku Utama, BOP Variabel (Gas, Listrik, Minyak), serta Kemasan Produksi dengan proporsi biaya otomatis.",
      "Penentuan Harga Toko (Offline) & Harga Online (Ojol) otomatis menyesuaikan target gross margin dan komisi aplikasi 10%–30%.",
      "Struk Simulasi Promo Aplikasi ('Promo Aman' vs 'Margin Tipis/Rugi'): menghitung diskon cap, komisi aplikasi, biaya layanan tetap, net payout toko, hingga laba bersih promo.",
      "AI Margin Advisor & Multi-Preset Resep untuk mengevaluasi struktur biaya tiap produk secara instan.",
    ],
    productionSpecs: [
      "Hak akses login terpisah (Owner, Finance, & Head Kitchen / Produksi).",
      "Database resep & riwayat perubahan harga bahan baku privat 100% milik klien.",
      "Model beli putus, bayar sekali tanpa biaya langganan software bulanan.",
      "Custom branding, penyesuaian struktur komisi kanal penjualan, & panduan tim.",
    ],
    demoNote:
      "Mode Simulasi Aman: seluruh resep & angka HPP di sandbox menggunakan data contoh fiktif (Ayam Geprek Matah, Kopi Susu Aren, Rice Bowl) agar bebas Anda ubah dan uji coba sepuasnya.",
  },
  {
    slug: "equilens",
    number: "02",
    category: "Data Engineering",
    shortTag: "841+ BEI",
    title: "EquiLens",
    shortTitle: "EquiLens",
    tagline:
      "Terminal Analitik & Komparasi 841+ Emiten Bursa Efek Indonesia (IDX)",
    shortBenefit: "Terminal Analitik 841+ Emiten BEI",
    liveUrl: "https://equilens-id.vercel.app/",
    isInternalDemo: false,
    highlightMetric: "841+ Emiten BEI • 30 Indikator Fundamental",
    metrics: [
      { label: "Cakupan Emiten IDX", value: "841+ Saham" },
      { label: "Matriks Fundamental", value: "30 Indikator" },
      { label: "Pro Chart Teknikal", value: "88 Indikator" },
    ],
    roleInFunnel:
      "Bukti kapabilitas rekayasa data skala besar, telemetri live multi-sumber, dan dashboard analitik kompleks tingkat institusional.",
    accentTint: "indigo",
    recommendedFormat: "Web App Operasional Bisnis",
    problem:
      "Riset fundamental dan komparasi lintas emiten di Bursa Efek Indonesia biasanya tersebar di banyak situs berbeda, lambat saat membandingkan puluhan rasio keuangan, dan rawan data tidak sinkron antara harga live dengan laporan fundamental.",
    solution:
      "EquiLens Enterprise v6.0 menyatukan pencarian instan 841+ emiten IDX (⌘K), live market ticker SSE (IHSG, USD/IDR, Emas, Brent Oil, S&P 500), validasi harga multi-sumber dengan kebijakan Zero-Fake-Data, hingga matriks 30 indikator fundamental & 88 indikator teknikal dalam satu workbench cepat.",
    features: [
      "Pencarian Cepat 841+ Emiten IDX (⌘K), 11 Filter Sektor IDX-IC, dan 6 Preset Komparasi 1-Klik (Big 4 Perbankan, Batu Bara, Consumer, Dividen, dll.).",
      "Telemetri Multi-Sumber Live: integrasi TradingView Scanner, Yahoo Finance (.JK), Google Finance validator, dan Supabase 4-Tier DB.",
      "Matriks 30 Indikator Fundamental dalam 6 pilar: Valuasi & Margin of Safety, Profitabilitas (ROE/GPM/NPM), Solvabilitas (DER, Altman Z-Score, Zmijewski X-Score), Arus Kas (OCF/FCF/SGR), Dividen, & Risiko Pasar.",
      "Pro Chart 88 Indikator (1D–5Y, Candle/Area), Akun Simulasi Demo Rp 100M, Watchlist, Jurnal, serta dukungan multi-bahasa.",
    ],
    productionSpecs: [
      "Hak akses peran terpisah untuk analis, manajemen, atau member internal.",
      "Database privat 100% milik klien dengan arsitektur pipeline data yang terisolasi.",
      "Model beli putus tanpa biaya lisensi per-seat bulanan ke Strata Labs.",
      "Custom indikator KPI, integrasi API sumber data internal perusahaan, & panduan penggunaan.",
    ],
  },
  {
    slug: "menu-digital",
    number: "03",
    category: "Operational Systems",
    shortTag: "AI MENU",
    title: "Menu Digital AI",
    shortTitle: "Menu Digital AI",
    tagline:
      "Katalog Pemesanan Instan, QRIS Dinamis & Asisten Menu AI untuk F&B",
    shortBenefit: "Simulasi Order F&B & Asisten AI",
    liveUrl: "https://kedainyamleng.vercel.app/?demo=true",
    isInternalDemo: false,
    highlightMetric: "Mode Simulasi 24 Jam • QRIS & Asisten AI",
    metrics: [
      { label: "Integrasi Dapur", value: "Live Sync POS" },
      { label: "Pembayaran Instan", value: "QRIS Dinamis" },
      { label: "Rekomendasi Menu", value: "Asisten AI 24/7" },
    ],
    roleInFunnel:
      "Bukti nyata sistem pemesanan pelanggan F&B yang terhubung langsung ke layar Kasir POS dalam simulasi lintas-tab.",
    accentTint: "peach",
    recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    problem:
      "Antrean pemesanan manual di jam makan siang sering membuat pelanggan batal membeli, kasir kewalahan mencatat request level pedas/tambahan menu di WhatsApp, dan bisnis kehilangan peluang upselling minuman atau paket hemat.",
    solution:
      "Menu Digital AI menghadirkan katalog pemesanan mobile-first untuk Dine-In, Takeaway & Delivery dengan Asisten Menu AI interaktif, kustomisasi level sambal, pembayaran QRIS dinamis, dan sinkronisasi otomatis ke antrean ServeCore Kasir POS.",
    features: [
      "Mode Dine-In, Takeaway & Delivery dengan filter kategori, pencarian cepat, dan penyesuaian level sambal per porsi.",
      "Asisten Menu AI interaktif yang merekomendasikan menu terlaris, paket hemat, atau menu non-pedas lengkap dengan tombol tambah ke keranjang 1-klik.",
      "Simulasi pembayaran QRIS Dinamis dengan pemisahan otomatis PB1 10%.",
      "Terhubung realtime ke Sandbox ServeCore Kasir POS: pesanan simulasi yang Anda buat di sini langsung muncul di antrean kasir!",
    ],
    productionSpecs: [
      "Hak akses manajemen katalog, promo, & jam buka langsung dari panel Owner/Admin.",
      "Database pesanan & data pelanggan privat 100% milik bisnis Anda (bukan milik agregator).",
      "Model beli putus dan bebas potongan komisi per transaksi seperti aplikasi pihak ketiga.",
      "Custom domain, logo & warna brand restoran/kafe Anda, serta panduan onboarding staf.",
    ],
    demoNote:
      "Mode Simulasi Aman: menggunakan brand fiktif Kedai Nusantara (buka 24 jam). Pesanan yang Anda selesaikan tersimpan lokal di browser Anda dan langsung tersinkron ke /demo/kasir-pos tanpa menyentuh database bisnis nyata.",
  },
  {
    slug: "kasir-pos",
    number: "04",
    category: "Operational Systems",
    shortTag: "PSAK 118",
    title: "ServeCore Kasir POS",
    shortTitle: "ServeCore POS",
    tagline:
      "Sistem Kasir Realtime, Laporan Laba Rugi PSAK 118 & AI Executive Summary",
    shortBenefit: "Simulasi POS, PSAK 118 & AI Copilot",
    liveUrl: "https://servecore-id.vercel.app/kasir?demo=true",
    isInternalDemo: false,
    highlightMetric: "ServeCore Suite v4.2 • Mode Simulasi PSAK 118",
    metrics: [
      { label: "Standar Laporan", value: "PSAK 118 & SAK EMKM" },
      { label: "Kepatuhan Pajak", value: "Otomatis PB1 10%" },
      { label: "Analitik Owner", value: "AI Copilot Live" },
    ],
    roleInFunnel:
      "Bukti sistem operasional internal & pembukuan laba rugi otomatis yang menggantikan aplikasi kasir berlangganan bulanan.",
    accentTint: "sky",
    recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    problem:
      "Pemilik kafe dan resto sering menghabiskan Rp 6–12 juta per tahun untuk biaya langganan aplikasi kasir per outlet, namun tetap kesulitan melihat laba bersih riil per menu setelah dipotong HPP, alokasi diskon voucher, dan pajak restoran PB1.",
    solution:
      "ServeCore Suite v4.2 menyatukan 3 workspace dalam satu sistem beli putus: Kasir POS cepat (antrean online realtime, preview struk thermal 58mm, shortcut keyboard), Kelola Menu berbasis margin HPP, serta Laporan & AI yang langsung menyusun laporan PSAK 118, kepatuhan PB1, hingga rekomendasi bundling dari AI Copilot.",
    features: [
      "Kasir POS Realtime: menerima antrean pesanan online dari Menu Digital AI, Dine-In/Takeaway, voucher promo & diskon manual, shortcut '/' & 'F2', serta preview struk thermal 58mm.",
      "Kelola Menu & Margin: kontrol langsung Harga Jual vs HPP/Modal vs Laba Bersih per porsi dan toggle ketersediaan stok yang langsung tersinkron ke Menu Digital.",
      "Laporan & AI (PSAK 118 & SAK EMKM): Omzet Netto, Total HPP, Laba Bersih SAK EMKM, Gross Profit Margin, Kepatuhan PB1 10%, serta tabel profitabilitas per menu setelah alokasi diskon.",
      "AI Executive Summary & Copilot: membaca transaksi aktual secara dinamis untuk menyusun ringkasan finansial, rekomendasi bundling, & Export CSV 1-klik.",
    ],
    productionSpecs: [
      "Hak akses login terpisah (Owner, Admin/Manajer, & Kasir/Staf Dapur).",
      "Database transaksi & keuangan privat 100% milik dan dikendalikan klien.",
      "Model beli putus, bayar sekali tanpa biaya langganan per outlet atau perangkat.",
      "Custom branding, penyesuaian struk thermal & SOP kasir, serta pendampingan tim.",
    ],
    demoNote:
      "Mode Simulasi Aman: seluruh transaksi, omzet, dan nama pelanggan di sandbox adalah data fiktif lokal di browser Anda. Anda bebas menambah/menghapus transaksi atau klik 'Reset Demo' kapan saja.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
