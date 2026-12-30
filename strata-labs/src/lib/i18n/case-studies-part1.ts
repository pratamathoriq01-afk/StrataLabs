import type { ProjectSlug } from "@/data/projects";
import type { LocalizedCaseStudyBody } from "./case-studies-types";

export const CASE_STUDIES_PART_1: Record<
  "id" | "en" | "ms" | "es",
  Record<ProjectSlug, LocalizedCaseStudyBody>
> = {
  id: {
    marginlab: {
      metrics: [
        { label: "Contoh HPP Murni / Porsi", value: "Rp 10.450" },
        { label: "Net Payout Online (Komisi 20%)", value: "Rp 25.920" },
        { label: "Profit Bersih Online / Porsi", value: "+Rp 15.470" },
      ],
      demoNote:
        "Mode Simulasi Aman: seluruh resep & angka HPP di sandbox menggunakan data contoh fiktif (Ayam Geprek Matah, Kopi Susu Aren, Rice Bowl) agar bebas Anda ubah dan uji coba sepuasnya.",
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
    },
    equilens: {
      metrics: [
        { label: "Cakupan Emiten IDX", value: "841+ Saham" },
        { label: "Matriks Fundamental", value: "30 Indikator" },
        { label: "Pro Chart Teknikal", value: "88 Indikator" },
      ],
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
    "menu-digital": {
      metrics: [
        { label: "Menu Siap Diuji", value: "8 Item Aktif" },
        { label: "Pembayaran Instan", value: "QRIS & Live Sync" },
        { label: "Rekomendasi Menu", value: "Asisten AI 24/7" },
      ],
      demoNote:
        "Mode Simulasi Aman: menggunakan brand fiktif Kedai Nusantara (buka 24 jam). Pesanan yang Anda selesaikan tersimpan lokal di browser Anda dan langsung tersinkron ke layar ServeCore POS tanpa menyentuh database bisnis nyata.",
      problem:
        "Antrean pemesanan manual di jam makan siang sering membuat pelanggan batal membeli, kasir kewalahan mencatat request level pedas/tambahan menu di WhatsApp, dan bisnis kehilangan peluang upselling minuman atau paket hemat.",
      solution:
        "Menu Digital AI menghadirkan katalog pemesanan mobile-first untuk Dine-In, Takeaway & Delivery dengan Asisten Menu AI interaktif, kustomisasi level sambal, pembayaran QRIS dinamis, dan sinkronisasi otomatis ke antrean ServeCore POS.",
      features: [
        "Mode Dine-In, Takeaway & Delivery dengan filter kategori, pencarian cepat, dan penyesuaian level sambal per porsi.",
        "Asisten Menu AI interaktif yang merekomendasikan menu terlaris, paket hemat, atau menu non-pedas lengkap dengan tombol tambah ke keranjang 1-klik.",
        "Simulasi pembayaran QRIS Dinamis dengan pemisahan otomatis PB1 10%.",
        "Terhubung realtime ke Sandbox ServeCore POS: pesanan simulasi yang Anda buat di sini langsung muncul di antrean kasir.",
      ],
      productionSpecs: [
        "Hak akses manajemen katalog, promo, & jam buka langsung dari panel Owner/Admin.",
        "Database pesanan & data pelanggan privat 100% milik bisnis Anda (bukan milik agregator).",
        "Model beli putus dan bebas potongan komisi per transaksi seperti aplikasi pihak ketiga.",
        "Custom domain, logo & warna brand restoran/kafe Anda, serta panduan onboarding staf.",
      ],
    },
    "kasir-pos": {
      metrics: [
        { label: "Omzet Simulasi", value: "Rp 735.000" },
        { label: "Laba Bersih Estimasi", value: "+Rp 428.800" },
        { label: "Kepatuhan Pajak", value: "Otomatis PB1 10%" },
      ],
      demoNote:
        "Mode Simulasi Aman: seluruh transaksi, omzet, dan nama pelanggan di sandbox adalah data fiktif lokal di browser Anda. Anda bebas menambah/menghapus transaksi atau klik 'Reset Demo' kapan saja.",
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
    },
  },

  en: {
    marginlab: {
      metrics: [
        { label: "Sample Pure COGS / Serving", value: "Rp 10,450" },
        { label: "Online Net Payout (20% Fee)", value: "Rp 25,920" },
        { label: "Online Net Profit / Serving", value: "+Rp 15,470" },
      ],
      demoNote:
        "Safe Sandbox Mode: all recipes and COGS values in the sandbox use fictional sample data (Ayam Geprek Matah, Palm Sugar Latte, Rice Bowl) so you can freely modify and test every scenario.",
      problem:
        "Many F&B owners see busy order volumes on delivery apps like GoFood, GrabFood, and ShopeeFood, yet cash flow quietly shrinks. The root cause is incomplete COGS calculations that ignore variable overhead (gas, oil, electricity) and packaging, compounded by 20% app commissions and unsimulated promo subsidies.",
      solution:
        "MarginLab serves as a Financial Engine guiding owners to calculate true unit cost under SAK EMKM standards, set safe offline and online selling prices, and preview real-time delivery promo net payout receipts complete with an AI Advisor.",
      features: [
        "3-Pillar SAK EMKM Calculation: Main Ingredients, Variable Overhead (Gas, Electricity, Oil), and Packaging with automatic cost ratio bars.",
        "Automated In-Store (Offline) & Delivery App (Online) pricing tailored to target gross margin and 10%–30% platform commissions.",
        "Live Promo Payout Simulator ('Safe Promo' vs 'Thin Margin/Loss'): computes discount caps, app commissions, fixed service fees, store net payout, and net profit.",
        "AI Margin Advisor & Multi-Preset Recipes to audit each menu item's unit economics in seconds.",
      ],
      productionSpecs: [
        "Separate role logins for Owner, Finance, and Head Kitchen / Production.",
        "100% private client database storing proprietary recipes and ingredient cost history.",
        "One-time payment model with zero recurring monthly software subscriptions.",
        "Custom branding, channel commission rules tailored to your business, and team onboarding.",
      ],
    },
    equilens: {
      metrics: [
        { label: "IDX Listed Coverage", value: "841+ Stocks" },
        { label: "Fundamental Matrix", value: "30 Metrics" },
        { label: "Technical Pro Chart", value: "88 Indicators" },
      ],
      problem:
        "Fundamental research and cross-company comparison on the Indonesia Stock Exchange (IDX) is typically scattered across multiple websites, slow when comparing dozens of ratios, and prone to desynchronized live prices versus financial statements.",
      solution:
        "EquiLens Enterprise v6.0 unifies instant search across 841+ IDX issuers (⌘K), live SSE market tickers (IHSG, USD/IDR, Gold, Brent Oil, S&P 500), multi-source price validation under a Zero-Fake-Data policy, and a 30-metric fundamental matrix alongside 88 technical indicators in one fast workbench.",
      features: [
        "Instant Search across 841+ IDX Stocks (⌘K), 11 IDX-IC Sector Filters, and 6 One-Click Comparison Presets (Big 4 Banks, Coal, Consumer, High Dividend, etc.).",
        "Multi-Source Live Telemetry: integrates TradingView Scanner, Yahoo Finance (.JK), Google Finance validator, and a 4-Tier Supabase database.",
        "30 Fundamental Metrics across 6 pillars: Valuation & Margin of Safety, Profitability (ROE/GPM/NPM), Solvency (DER, Altman Z-Score, Zmijewski X-Score), Cash Flow (OCF/FCF/SGR), Dividends, and Market Risk.",
        "Pro Chart with 88 Indicators (1D–5Y, Candle/Area), Rp 100M Demo Portfolio Simulator, Watchlists, Trade Journal, and multi-language support.",
      ],
      productionSpecs: [
        "Role-based access control for analysts, executives, or internal team members.",
        "100% private client database backed by an isolated data ingestion architecture.",
        "One-time build ownership with zero recurring per-seat license fees to Strata Labs.",
        "Custom KPI formulas, private internal API data integration, and team documentation.",
      ],
    },
    "menu-digital": {
      metrics: [
        { label: "Testable Demo Items", value: "8 Active Items" },
        { label: "Instant Checkout", value: "QRIS & Live Sync" },
        { label: "Menu Recommendations", value: "24/7 AI Assistant" },
      ],
      demoNote:
        "Safe Sandbox Mode: runs under the fictional brand Kedai Nusantara (open 24/7). Any order you complete stays local in your browser and syncs directly to the ServeCore POS sandbox without touching any real business database.",
      problem:
        "Manual lunch-hour ordering queues frequently cause walk-aways, cashiers get overwhelmed logging spice levels and add-ons over WhatsApp, and restaurants miss easy upselling opportunities for drinks or value bundles.",
      solution:
        "AI Digital Menu delivers a mobile-first ordering catalog for Dine-In, Takeaway, and Delivery featuring an interactive AI Menu Assistant, custom spice-level selectors, dynamic QRIS checkout, and instant synchronization straight into the ServeCore POS queue.",
      features: [
        "Dine-In, Takeaway, and Delivery modes with category filters, instant search, and per-item spice-level customization.",
        "Interactive AI Menu Assistant recommending best-sellers, value bundles, or non-spicy options with 1-click add-to-cart.",
        "Dynamic QRIS checkout simulation with automatic 10% PB1 restaurant tax separation.",
        "Live sync into ServeCore POS Sandbox: simulated orders submitted here immediately appear in the cashier queue.",
      ],
      productionSpecs: [
        "Direct catalog, promo, and operating hours control from the Owner/Admin dashboard.",
        "100% private order and customer database owned by your business (never owned by aggregators).",
        "One-time ownership model with zero per-transaction commission cuts.",
        "Custom domain, full restaurant brand styling, and hands-on staff onboarding.",
      ],
    },
    "kasir-pos": {
      metrics: [
        { label: "Simulated Revenue", value: "Rp 735,000" },
        { label: "Est. Net Profit", value: "+Rp 428,800" },
        { label: "Tax Compliance", value: "Auto 10% PB1" },
      ],
      demoNote:
        "Safe Sandbox Mode: all transactions, revenue figures, and customer names in the sandbox are local fictional data in your browser. Feel free to add/remove orders or click 'Reset Demo' anytime.",
      problem:
        "Cafe and restaurant owners often pay Rp 6–12M per year per outlet in recurring POS subscriptions, yet still struggle to see true net profit per dish after accounting for COGS, voucher discounts, and PB1 restaurant tax.",
      solution:
        "ServeCore Suite v4.2 unifies 3 workspaces in one owned platform: a fast POS Cashier (live online order queue, 58mm thermal receipt preview, keyboard shortcuts), COGS-backed Menu Management, and Reports & AI that compile PSAK 118 profit statements, PB1 tax compliance, and AI Copilot bundling tips.",
      features: [
        "Realtime POS Cashier: ingests live online orders from AI Digital Menu, Dine-In/Takeaway, promo vouchers & manual discounts, '/' & 'F2' shortcuts, and 58mm thermal receipt previews.",
        "Menu & Margin Control: manage Selling Price vs Unit COGS vs Net Profit per item and toggle stock availability with live sync to the Digital Menu.",
        "Reports & AI (PSAK 118 & SAK EMKM): Net Revenue, Total COGS, Net Profit, Gross Profit Margin, 10% PB1 compliance, and post-discount profitability per dish.",
        "AI Executive Summary & Copilot: dynamically reads live transactions to generate financial summaries, bundle suggestions, and 1-click CSV exports.",
      ],
      productionSpecs: [
        "Separate role logins for Owner, Admin/Manager, and Cashier/Kitchen staff.",
        "100% private transaction and financial database owned and controlled by your company.",
        "One-time payment model with zero monthly fees per outlet or extra device.",
        "Custom brand styling, tailored thermal receipt & store SOPs, plus staff training.",
      ],
    },
  },

  ms: {
    marginlab: {
      metrics: [
        { label: "Contoh Kos Murni / Hidangan", value: "Rp 10.450" },
        { label: "Net Payout Online (Komisen 20%)", value: "Rp 25.920" },
        { label: "Untung Bersih Online / Hidangan", value: "+Rp 15.470" },
      ],
      demoNote:
        "Mod Simulasi Selamat: semua resipi dan angka kos di sandbox menggunakan data contoh rekaan supaya anda bebas mengubah dan menguji setiap senario.",
      problem:
        "Ramai pemilik perniagaan F&B menerima pesanan tinggi di aplikasi penghantaran tetapi aliran tunai menyusut akibat kiraan kos yang melupakan overhed berubah, pembungkusan, serta komisen 20% dan subsidi diskaun.",
      solution:
        "MarginLab dibina sebagai Enjin Kewangan untuk membantu pemilik mengira kos sebenar setiap hidangan mengikut piawaian SAK EMKM, menetapkan harga jualan selamat, dan melihat hasil bersih promo secara masa nyata bersama AI Advisor.",
      features: [
        "Pengiraan 3 Teras SAK EMKM: Bahan Utama, Overhed Berubah (Gas, Elektrik, Minyak), dan Pembungkusan dengan nisbah kos automatik.",
        "Penetapan Harga Kedai dan Harga Dalam Talian secara automatik mengikut sasaran margin serta komisen aplikasi 10%–30%.",
        "Simulasi Hasil Promo Aplikasi ('Promo Selamat' vs 'Margin Tipis/Rugi'): mengira had diskaun, komisen, caj perkhidmatan, hingga untung bersih.",
        "AI Margin Advisor & Praset Resipi untuk menyemak struktur kos setiap menu dalam beberapa saat.",
      ],
      productionSpecs: [
        "Akses log masuk berasingan untuk Pemilik, Kewangan, dan Ketua Dapur.",
        "Pangkalan data resipi dan sejarah harga bahan peribadi 100% milik klien.",
        "Model beli putus, bayar sekali tanpa yuran langganan perisian bulanan.",
        "Penjenamaan khas, pelarasan struktur komisen saluran jualan, dan panduan pasukan.",
      ],
    },
    equilens: {
      metrics: [
        { label: "Liputan Syarikat IDX", value: "841+ Saham" },
        { label: "Matriks Fundamental", value: "30 Indikator" },
        { label: "Carta Pro Teknikal", value: "88 Indikator" },
      ],
      problem:
        "Penyelidikan fundamental dan perbandingan merentas syarikat di Bursa Efek Indonesia lazimnya berselerak di banyak laman, perlahan untuk dibandingkan, dan berisiko tidak segerak antara harga langsung dengan laporan kewangan.",
      solution:
        "EquiLens Enterprise v6.0 menyatukan carian pantas 841+ saham IDX (⌘K), ticker pasaran langsung SSE, pengesahan harga pelbagai sumber di bawah dasar Zero-Fake-Data, serta matriks 30 indikator fundamental dan 88 indikator teknikal.",
      features: [
        "Carian Pantas 841+ Saham IDX (⌘K), 11 Penapis Sektor IDX-IC, dan 6 Praset Perbandingan 1-Klik.",
        "Telemetri Langsung Pelbagai Sumber: menggabungkan TradingView Scanner, Yahoo Finance (.JK), pengesah Google Finance, dan pangkalan data 4-Peringkat Supabase.",
        "Matriks 30 Indikator Fundamental dalam 6 teras: Penilaian & Margin of Safety, Keuntungan, Kesolvenan, Aliran Tunai, Dividen, dan Risiko Pasaran.",
        "Carta Pro 88 Indikator (1D–5Y), Akaun Simulasi Demo Rp 100M, Senarai Pantau, Jurnal, dan sokongan pelbagai bahasa.",
      ],
      productionSpecs: [
        "Kawalan akses peranan berasingan untuk penganalisis, pengurusan, atau ahli dalaman.",
        "Pangkalan data peribadi 100% milik klien dengan seni bina saluran data terasing.",
        "Model beli putus tanpa yuran lesen bulanan setiap pengguna kepada Strata Labs.",
        "Penyesuaian formula KPI, integrasi API data dalaman syarikat, dan dokumentasi pasukan.",
      ],
    },
    "menu-digital": {
      metrics: [
        { label: "Menu Sedia Diuji", value: "8 Menu Aktif" },
        { label: "Bayaran Segera", value: "QRIS & Segerak POS" },
        { label: "Cadangan Menu", value: "Pembantu AI 24/7" },
      ],
      demoNote:
        "Mod Simulasi Selamat: berjalan di bawah jenama rekaan Kedai Nusantara (buka 24 jam). Pesanan disimpan setempat di pelayar anda dan terus disegerak ke sandbox ServeCore POS tanpa menyentuh data sebenar.",
      problem:
        "Barisan pesanan manual pada waktu puncak menyebabkan pelanggan beredar, juruwang terbeban mencatat tahap kepedasan melalui WhatsApp, dan kedai terlepas peluang cadangan pakej tambahan.",
      solution:
        "Menu Digital AI menyediakan katalog pesanan mesra mudah alih untuk Makan Di Kedai, Bawa Pulang & Penghantaran lengkap dengan Pembantu Menu AI interaktif, QRIS dinamik, dan segerak automatik ke giliran ServeCore POS.",
      features: [
        "Mod Makan Di Kedai, Bawa Pulang & Penghantaran dengan penapis kategori, carian pantas, dan pilihan tahap sambal.",
        "Pembantu Menu AI interaktif mencadangkan menu terlaris, pakej jimat, atau menu tidak pedas dengan butang tambah 1-klik.",
        "Simulasi bayaran QRIS Dinamik dengan pengasingan automatik cukai restoran PB1 10%.",
        "Berhubung masa nyata ke Sandbox ServeCore POS: pesanan simulasi terus muncul di skrin juruwang.",
      ],
      productionSpecs: [
        "Kawalan terus katalog, promo, dan waktu operasi daripada panel Pemilik/Admin.",
        "Pangkalan data pesanan dan pelanggan peribadi 100% milik perniagaan anda.",
        "Model beli putus tanpa potongan komisen bagi setiap transaksi.",
        "Domain khas, warna jenama restoran anda, dan latihan permulaan staf.",
      ],
    },
    "kasir-pos": {
      metrics: [
        { label: "Jualan Simulasi", value: "Rp 735.000" },
        { label: "Anggaran Untung Bersih", value: "+Rp 428.800" },
        { label: "Pematuhan Cukai", value: "Automatik PB1 10%" },
      ],
      demoNote:
        "Mod Simulasi Selamat: semua transaksi dan nama pelanggan di sandbox adalah data contoh setempat di pelayar anda. Anda bebas menambah atau klik 'Reset Demo' bila-bila masa.",
      problem:
        "Pemilik kafe dan restoran sering membayar jutaan ringgit atau rupiah setiap tahun untuk langganan POS setiap cawangan tetapi masih sukar melihat untung bersih sebenar setiap menu selepas kos, diskaun, dan cukai.",
      solution:
        "ServeCore Suite v4.2 menyatukan 3 ruang kerja dalam satu sistem beli putus: Juruwang POS pantas (giliran dalam talian, resit termal 58mm, pintasan papan kekunci), Kawalan Menu berasaskan kos, serta Laporan & AI untuk untung rugi PSAK 118 dan cadangan AI Copilot.",
      features: [
        "POS Masa Nyata: menerima pesanan langsung daripada Menu Digital AI, baucar & diskaun manual, pintasan '/' & 'F2', serta pratonton resit termal 58mm.",
        "Kawalan Menu & Margin: urus Harga Jualan vs Kos vs Untung Bersih setiap hidangan dan status stok yang disegerak terus ke Menu Digital.",
        "Laporan & AI (PSAK 118 & SAK EMKM): Jualan Bersih, Jumlah Kos, Untung Bersih, Margin Kasar, pematuhan PB1 10%, dan jadual keuntungan setiap menu.",
        "Ringkasan Eksekutif AI & Copilot: membaca transaksi sebenar secara dinamik untuk cadangan pakej dan eksport CSV 1-klik.",
      ],
      productionSpecs: [
        "Akses log masuk berasingan (Pemilik, Admin/Pengurus, & Juruwang/Dapur).",
        "Pangkalan data transaksi dan kewangan peribadi 100% milik serta dikawal klien.",
        "Model beli putus, bayar sekali tanpa caj bulanan mengikut cawangan atau peranti.",
        "Penjenamaan khas, penyesuaian resit termal & SOP kedai, serta bimbingan pasukan.",
      ],
    },
  },

  es: {
    marginlab: {
      metrics: [
        { label: "Costo Neto Ejemplo / Porción", value: "Rp 10.450" },
        { label: "Pago Neto Online (Comisión 20%)", value: "Rp 25.920" },
        { label: "Utilidad Neta Online / Porción", value: "+Rp 15.470" },
      ],
      demoNote:
        "Modo Sandbox Seguro: todas las recetas y cifras de costos usan datos ficticios de ejemplo para que puedas modificar y probar cada escenario libremente.",
      problem:
        "Muchos restaurantes tienen alto volumen en apps de delivery, pero su caja disminuye. La causa principal es calcular costos sin gastos variables (gas, electricidad) ni empaque, sumado a comisiones del 20% y subsidios de promos nunca simulados.",
      solution:
        "MarginLab funciona como un motor financiero que calcula el costo real por porción bajo SAK EMKM, fija precios seguros en local y delivery, y simula en vivo el pago neto tras descuentos junto a un Asesor IA.",
      features: [
        "Cálculo en 3 Pilares SAK EMKM: Insumos Principales, Gastos Variables y Empaque con proporciones automáticas.",
        "Fijación automática de Precio en Local y Precio Online ajustado al margen objetivo y comisiones del 10%–30%.",
        "Simulador de Pago Neto en Promos ('Promo Segura' vs 'Margen Bajo/Pérdida') calculando topes, comisiones y utilidad real.",
        "Asesor IA de Márgenes y recetas preconfiguradas para auditar cada platillo al instante.",
      ],
      productionSpecs: [
        "Accesos separados por rol para Dueño, Finanzas y Jefe de Cocina.",
        "Base de datos privada 100% propiedad del cliente con recetas e historial de precios.",
        "Modelo de pago único sin suscripciones mensuales de software.",
        "Branding a medida, reglas de comisiones personalizadas y capacitación al equipo.",
      ],
    },
    equilens: {
      metrics: [
        { label: "Cobertura Bolsa IDX", value: "841+ Acciones" },
        { label: "Matriz Fundamental", value: "30 Métricas" },
        { label: "Gráfico Técnico Pro", value: "88 Indicadores" },
      ],
      problem:
        "El análisis fundamental y la comparación entre emisoras de la Bolsa IDX suelen dispersarse en múltiples sitios, lentos al cruzar decenas de ratios y con precios desincronizados.",
      solution:
        "EquiLens Enterprise v6.0 unifica búsqueda instantánea en 841+ emisoras IDX (⌘K), ticker en vivo SSE, validación multifuente bajo política Zero-Fake-Data y una matriz de 30 métricas fundamentales más 88 indicadores técnicos.",
      features: [
        "Búsqueda rápida de 841+ acciones IDX (⌘K), 11 filtros sectoriales y 6 comparativas de 1 clic.",
        "Telemetría multifuente en vivo integrando TradingView Scanner, Yahoo Finance (.JK), validador Google Finance y Supabase 4-Tier.",
        "Matriz de 30 métricas fundamentales en 6 pilares: Valuación, Rentabilidad, Solvencia, Flujo de Caja, Dividendos y Riesgo.",
        "Gráfico Pro de 88 indicadores (1D–5Y), portafolio demo de Rp 100M, listas de seguimiento y soporte multilingüe.",
      ],
      productionSpecs: [
        "Control de acceso por rol para analistas, dirección o miembros internos.",
        "Base de datos privada 100% del cliente con arquitectura de datos aislada.",
        "Propiedad de pago único sin licencias mensuales por usuario.",
        "KPIs personalizados, integración con APIs internas y documentación completa.",
      ],
    },
    "menu-digital": {
      metrics: [
        { label: "Menús de Prueba", value: "8 Menús Activos" },
        { label: "Pago Instantáneo", value: "QRIS y Sincro POS" },
        { label: "Recomendaciones", value: "Asistente IA 24/7" },
      ],
      demoNote:
        "Modo Sandbox Seguro: opera bajo la marca ficticia Kedai Nusantara (24/7). Los pedidos se guardan localmente en tu navegador y se sincronizan directo a ServeCore POS sin tocar datos reales.",
      problem:
        "Las filas manuales en hora pico provocan abandonos, la caja se satura anotando peticiones por WhatsApp y el negocio pierde ventas adicionales de bebidas o combos.",
      solution:
        "Menú Digital IA ofrece un catálogo mobile-first para En Mesa, Para Llevar y Delivery con Asistente IA interactivo, personalización de picante, QRIS dinámico y sincronización automática con ServeCore POS.",
      features: [
        "Modos En Mesa, Para Llevar y Delivery con filtros, búsqueda rápida y personalización por platillo.",
        "Asistente de Menú IA que recomienda platos estrella, combos o sin picante con botón de añadir en 1 clic.",
        "Simulación de cobro QRIS dinámico con separación automática del 10% de impuesto PB1.",
        "Conectado en tiempo real al Sandbox de ServeCore POS: cada pedido aparece al instante en caja.",
      ],
      productionSpecs: [
        "Control directo de catálogo, promos y horarios desde el panel de Dueño/Admin.",
        "Base de datos privada de pedidos y clientes 100% propiedad de tu negocio.",
        "Pago único y cero comisiones por transacción como las apps intermediarias.",
        "Dominio propio, identidad visual de tu marca y capacitación para el personal.",
      ],
    },
    "kasir-pos": {
      metrics: [
        { label: "Ingresos Simulados", value: "Rp 735.000" },
        { label: "Utilidad Neta Est.", value: "+Rp 428.800" },
        { label: "Cumplimiento Fiscal", value: "Auto 10% PB1" },
      ],
      demoNote:
        "Modo Sandbox Seguro: todas las ventas y clientes son datos ficticios guardados en tu navegador. Puedes añadir pedidos o pulsar 'Reset Demo' cuando quieras.",
      problem:
        "Cafés y restaurantes suelen gastar millones al año en suscripciones POS por sucursal sin lograr ver su utilidad neta real por plato tras descontar costos, cupones e impuestos.",
      solution:
        "ServeCore Suite v4.2 reúne 3 módulos en un sistema propio: Caja POS veloz (cola online en vivo, ticket térmico 58mm, atajos), Gestión de Menú con costos y Reportes con IA (PSAK 118, PB1 y consejos de combos).",
      features: [
        "Caja POS en tiempo real conectada al Menú Digital IA, cupones, atajos '/' y 'F2' y vista previa térmica 58mm.",
        "Gestión de Menú y Margen: controla Precio vs Costo vs Utilidad Neta y disponibilidad sincronizada en vivo.",
        "Reportes e IA (PSAK 118 y SAK EMKM): Ventas Netas, Costo Total, Utilidad Neta, margen bruto e impuesto PB1 10%.",
        "Resumen Ejecutivo IA y Copilot: analiza ventas reales para recomendar combos y exportar CSV en 1 clic.",
      ],
      productionSpecs: [
        "Accesos separados para Dueño, Administrador y Caja/Cocina.",
        "Base de datos financiera privada 100% propiedad y control del cliente.",
        "Pago único sin cuotas mensuales por sucursal ni dispositivo adicional.",
        "Marca personalizada, tickets térmicos adaptados a tu SOP y formación al equipo.",
      ],
    },
  },
};
