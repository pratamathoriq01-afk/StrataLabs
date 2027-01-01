import type { V8LocalePack } from "./v8-types";

export const V8_PART_1: Record<"id" | "en" | "ms" | "es", V8LocalePack> = {
  id: {
    heroProofs: [
      { value: "4 Sistem", label: "Live & siap diuji" },
      { value: "0%", label: "Biaya sewa bulanan" },
      { value: "841+ Emiten BEI", label: "Skala data analitik" },
      { value: "100%", label: "Kode & DB milik klien" },
    ],
    industry: {
      all: "Semua Bisnis",
      fnb: "Kafe & F&B",
      retail: "Retail & Grosir",
      b2b: "Analitik & B2B",
      bestFit: "Paling Cocok",
    },
    showcaseSuffixes: {
      stocks: "+ Saham",
      activeItems: " Item Aktif",
    },
    previews: {
      marginlab: {
        header: "Kalkulator HPP 3 Pilar · SAK EMKM",
        safePromo: "Profit Bersih +Rp 15.470",
        p1: "Bahan Utama",
        p2: "BOP Variabel",
        p3: "Kemasan",
        totalLabel: "Total HPP Murni / Porsi (Contoh)",
        storePrice: "Harga Toko",
        onlinePrice: "Harga Online",
        netPayout: "Net Payout",
      },
      equilens: {
        headerShort: "30 Indikator · IDX",
        headerFull: "30 Indikator Fundamental · IDX",
        stocksBadge: "841+ Emiten",
        secBank: "Big 4 Bank",
        secEnergy: "Energi",
        secConsumer: "Consumer",
        liveChartChip: "Chart Live",
      },
      menuDigital: {
        channels: "Dine-In, Takeaway & Delivery · 24 Jam",
        qrisBadge: "QRIS Dinamis",
        aiPrefix: "Asisten Menu AI: ",
        aiRecBefore: "Rekomendasi terlaris: ",
        aiRecAfter: "+ Kopi Susu Gula Aren. Langsung tersinkron ke ServeCore POS.",
        flowSteps: "Pilih Menu → QRIS → POS",
        demoStatusLabel: "Status Demo: ",
        demoStatusVal: "Aktif 24 Jam",
        optionsLabel: "Kustomisasi: ",
      },
      kasirPos: {
        header: "Laporan Laba Rugi · SAK EMKM",
        netRev: "Omzet Netto (Simulasi)",
        estProfit: "Laba Bersih Estimasi",
        aiTip:
          "Bundling Ayam Geprek + Kopi Susu Aren (margin 65%) & alokasi PB1 otomatis (Rp 73.500).",
        footerLeft: "Antrean Online Realtime · Shortcut / & F2",
        footerRight: "Struk 58mm · Export CSV",
      },
    },
    architecture: {
      autoCycling: "Jeda animasi",
      paused: "Putar animasi",
      pausedHover: "Jeda animasi",
      layers: [
        {
          eyebrow: "Input 01 · Pelanggan",
          title: "Menu Digital AI & QRIS",
          flowNote:
            "Aliran Data: Pesanan QRIS pelanggan langsung mengalir masuk ke antrean dapur & ServeCore POS.",
          desc: "Pelanggan memesan mandiri via QRIS dinamis dengan bantuan Asisten Menu AI, langsung masuk ke antrean kasir tanpa catat manual.",
          bullets: [
            "Mode Dine-In, Takeaway & Delivery dalam satu katalog cepat",
            "Upselling otomatis oleh Asisten Menu AI 24/7",
            "Sinkronisasi instan ke layar ServeCore POS",
          ],
          stackTag: "01 · INPUT ORDER",
          stackTitle: "Menu Digital AI & QRIS",
        },
        {
          eyebrow: "Input 02 · Biaya Resep",
          title: "MarginLab 3 Pilar HPP",
          flowNote:
            "Aliran Data: Tiap menu yang terjual otomatis dicocokkan dengan HPP 3 pilar SAK EMKM (Rp 10.450/porsi).",
          desc: "Setiap porsi yang terjual dihitung berdasarkan HPP 3 pilar SAK EMKM (bahan baku, BOP variabel, & kemasan) agar margin tidak pernah bocor.",
          bullets: [
            "Pemisahan otomatis bahan utama, gas/listrik, dan kemasan",
            "Simulasi komisi & promo aplikasi pesan-antar sebelum aktif",
            "Deteksi instan menu dengan margin tipis atau rugi",
          ],
          stackTag: "02 · HITUNG MODAL",
          stackTitle: "MarginLab 3 Pilar HPP",
        },
        {
          eyebrow: "Core Engine · Realtime",
          title: "ServeCore POS Hub",
          flowNote:
            "Aliran Data: Seluruh transaksi tunai, QRIS, & cetak struk 58mm tersimpan aman di database privat Anda.",
          desc: "Pusat operasional harian kasir & dapur berbasis database privat milik Anda sendiri dengan 0% biaya sewa per outlet.",
          bullets: [
            "Cetak struk thermal 58mm & shortcut keyboard cepat",
            "Pemisahan peran akses Owner, Admin, dan Kasir/Dapur",
            "100% database privat & kode sumber milik perusahaan Anda",
          ],
          stackTag: "03 · CORE ENGINE",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "Output · Keputusan",
          title: "Laba Rugi, PB1 & AI Copilot",
          flowNote:
            "Aliran Data: Omzet netto, HPP, pajak PB1 10%, & saran bundling AI tersusun otomatis tiap hari.",
          desc: "Seluruh transaksi otomatis dirangkum menjadi laporan laba rugi harian, alokasi pajak PB1 10%, serta rekomendasi bisnis dari AI Copilot.",
          bullets: [
            "Omzet netto, total HPP, dan laba bersih terhitung otomatis",
            "Alokasi pajak restoran PB1 (10%) rapi dan siap audit",
            "AI Executive Summary memberi saran bundling & stok harian",
          ],
          stackTag: "04 · OUTPUT OWNER",
          stackTitle: "Laba Rugi & AI Copilot",
        },
      ],
    },
    security: {
      inspectBtn: "Lihat spesifikasi keamanan",
      modalTitle: "Spesifikasi Keamanan Terverifikasi",
      modalSub: "Arsitektur proteksi nyata yang aktif di seluruh sistem Strata Labs",
      closeBtn: "Mengerti & Tutup",
      vaultCaption: "TLS 1.3 Terenkripsi · Database Cloud Privat",
      analyticsCaption: "Git Repository · 100% Aset Klien",
      ownershipTags: ["100% Hak Milik Kode", "Zero Vendor Lock-In"],
      impactMetrics: [
        {
          value: "1–4 Minggu",
          label: "Estimasi pengerjaan modular dari blueprint hingga siap pakai",
        },
        {
          value: "100% Custom",
          label: "Menyesuaikan SOP, peran staf, & alur kerja nyata tim Anda",
        },
        {
          value: "Gratis",
          label: "Sesi diskusi bedah alur & simulasi santai sebelum komitmen DP",
        },
      ],
      specs: [
        {
          label: "Enkripsi Transport",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2 Tahun)",
          detail: "Seluruh lalu lintas data & API terenkripsi penuh tanpa akses HTTP tak aman.",
        },
        {
          label: "HTTP Security Headers (Grade A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "Mencegah serangan clickjacking, injeksi skrip lintas situs, & kebocoran referrer.",
        },
        {
          label: "Isolasi Database Privat",
          value: "Akun Cloud & Database 100% Terpisah per Klien",
          detail: "Data transaksi & resep usaha tidak pernah dicampur dengan bisnis atau tenant lain.",
        },
        {
          label: "Proteksi AI & API Rate Limiter",
          value: "Sliding-Window 20 Req / 10 Menit + Header Auth",
          detail: "API key disimpan server-side di header (bukan URL) dengan batas payload ketat 12 KB.",
        },
        {
          label: "Kontrol Akses Peran (RBAC)",
          value: "Owner, Admin, & Kasir + Gerbang PIN Staf",
          detail: "Laporan profit & pengaturan sensitif terkunci hanya untuk pemilik usaha.",
        },
        {
          label: "Isolasi Sandbox Publik",
          value: "Mode ?demo=true 100% Data Simulasi Lokal",
          detail: "Demo publik berjalan terpisah total dan tidak pernah menyentuh database bisnis nyata.",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499rb / outlet / bln",
      prime: "Rp 999rb / outlet / bln",
    },
    briefExtra: {
      copyBtn: "Salin Brief",
      copiedBtn: "Tersalin",
      budgetOptions: [
        "< Rp 3 Juta",
        "Rp 3 – 5 Juta",
        "Rp 5 – 15 Juta",
        "> Rp 15 Juta / Custom",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `Simulasi kalkulator: ${outlets} outlet, durasi ${years} tahun (${tierLabel}), estimasi hemat ${savings} (balik modal ~${be} bln).`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets} Outlet · ${years} Thn · Hemat ${savings}`,
    },
    backToTop: "Kembali ke atas",
    mobileSlotBadge: "Slot Tersedia",
  },

  en: {
    heroProofs: [
      { value: "4 Systems", label: "Live sandbox demos" },
      { value: "0%", label: "Monthly software rent" },
      { value: "841+ IDX", label: "Live analytics scale" },
      { value: "100%", label: "Private client IP" },
    ],
    industry: {
      all: "All Industries",
      fnb: "Cafe & F&B",
      retail: "Retail & Store",
      b2b: "Analytics & B2B",
      bestFit: "Best Fit",
    },
    showcaseSuffixes: {
      stocks: "+ Stocks",
      activeItems: " Active Items",
    },
    previews: {
      marginlab: {
        header: "3-Pillar COGS Calculator · SAK EMKM",
        safePromo: "Net Profit +Rp 15,470",
        p1: "Main Ingredients",
        p2: "Variable Overhead",
        p3: "Packaging",
        totalLabel: "Pure Unit COGS / Serving (Sample)",
        storePrice: "In-Store Price",
        onlinePrice: "Delivery Price",
        netPayout: "Net Payout",
      },
      equilens: {
        headerShort: "30 Metrics · IDX",
        headerFull: "30 Fundamental Metrics · IDX",
        stocksBadge: "841+ Stocks",
        secBank: "Big 4 Bank",
        secEnergy: "Energy",
        secConsumer: "Consumer",
        liveChartChip: "Live Chart",
      },
      menuDigital: {
        channels: "Dine-In, Takeaway & Delivery · 24/7",
        qrisBadge: "Dynamic QRIS",
        aiPrefix: "AI Menu Assistant: ",
        aiRecBefore: "Best-seller pick: ",
        aiRecAfter: "+ Iced Palm Sugar Latte. Syncs live straight to ServeCore POS.",
        flowSteps: "Pick Menu → QRIS → POS",
        demoStatusLabel: "Demo Status: ",
        demoStatusVal: "Active 24/7",
        optionsLabel: "Options: ",
      },
      kasirPos: {
        header: "Profit & Loss Report · SAK EMKM",
        netRev: "Net Revenue (Sim)",
        estProfit: "Est. Net Profit",
        aiTip:
          "Bundle Ayam Geprek + Palm Sugar Latte (65% margin) with automated PB1 tax split (Rp 73,500).",
        footerLeft: "Realtime Online Queue · / & F2 Shortcuts",
        footerRight: "58mm Receipt · CSV Export",
      },
    },
    architecture: {
      autoCycling: "Pause animation",
      paused: "Play animation",
      pausedHover: "Pause animation",
      layers: [
        {
          eyebrow: "Input 01 · Customer",
          title: "AI Digital Menu & QRIS",
          flowNote:
            "Data Flow: Customer QRIS orders stream directly into the kitchen queue & ServeCore POS.",
          desc: "Customers self-order via dynamic QRIS guided by the AI Menu Assistant, streaming directly into the kitchen & cashier queue.",
          bullets: [
            "Dine-In, Takeaway & Delivery in one responsive catalog",
            "Automated 24/7 upselling via AI Menu Assistant",
            "Instant real-time sync into ServeCore POS",
          ],
          stackTag: "01 · ORDER INPUT",
          stackTitle: "AI Digital Menu & QRIS",
        },
        {
          eyebrow: "Input 02 · Recipe Cost",
          title: "MarginLab 3-Pillar COGS",
          flowNote:
            "Data Flow: Every sold item automatically matches against 3-pillar SAK EMKM costing (Rp 10,450/serving).",
          desc: "Every dish sold is tracked against 3-pillar SAK EMKM costing (ingredients, variable overhead, & packaging) so margins stay protected.",
          bullets: [
            "Automatic breakdown of ingredients, utilities, and packaging",
            "Delivery promo & commission payout simulator before launch",
            "Instant alerts for low-margin or loss-making items",
          ],
          stackTag: "02 · COST ENGINE",
          stackTitle: "MarginLab 3-Pillar COGS",
        },
        {
          eyebrow: "Core Engine · Realtime",
          title: "ServeCore POS Hub",
          flowNote:
            "Data Flow: Cash, QRIS checkout, and 58mm receipts record straight into your private client database.",
          desc: "Your daily cashier and kitchen operational hub running on your own private cloud database with 0% monthly software rent.",
          bullets: [
            "58mm thermal receipt support & fast keyboard shortcuts",
            "Role-based access for Owner, Admin, and Cashier/Kitchen",
            "100% private database & source code owned by your company",
          ],
          stackTag: "03 · CORE ENGINE",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "Output · Insights",
          title: "Profit Reports, PB1 & AI Copilot",
          flowNote:
            "Data Flow: Net revenue, COGS, 10% PB1 tax, and AI bundling tips compile automatically every day.",
          desc: "Every transaction rolls up into automated daily profit & loss reports, 10% PB1 tax splits, and executive AI Copilot insights.",
          bullets: [
            "Net revenue, total COGS, and net profit calculated automatically",
            "Clean 10% restaurant PB1 tax tracking ready for reporting",
            "AI Executive Summary recommends daily bundles & stock actions",
          ],
          stackTag: "04 · OWNER OUTPUT",
          stackTitle: "Profit & AI Copilot",
        },
      ],
    },
    security: {
      inspectBtn: "Inspect security specifications",
      modalTitle: "Verifiable Security Specifications",
      modalSub: "Real technical protections active across Strata Labs deployments",
      closeBtn: "Got it",
      vaultCaption: "TLS 1.3 Encrypted · Private Cloud Database",
      analyticsCaption: "Git Repository · 100% Client Asset",
      ownershipTags: ["100% Source Code IP", "Zero Vendor Lock-In"],
      impactMetrics: [
        {
          value: "1–4 Weeks",
          label: "Modular build timeline from blueprint to production launch",
        },
        {
          value: "100% Custom",
          label: "Engineered around your exact SOP, staff roles, & workflows",
        },
        {
          value: "Free",
          label: "Open workflow discussion & live simulation before any upfront DP",
        },
      ],
      specs: [
        {
          label: "Transport Encryption",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2-Year)",
          detail: "All browser, form, and API traffic runs strictly encrypted in transit.",
        },
        {
          label: "HTTP Security Headers (Grade A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "Protects against clickjacking, MIME sniffing, and unauthorized script injection.",
        },
        {
          label: "Private Database Isolation",
          value: "100% Dedicated Cloud Account per Client",
          detail: "Your transactions and recipes are never pooled with other businesses.",
        },
        {
          label: "AI API Protection & Rate Limiter",
          value: "20 Req / 10 Min Window + Server Header Auth",
          detail: "Credentials stay server-side in headers with strict 12 KB request limits.",
        },
        {
          label: "Role-Based Access Control (RBAC)",
          value: "Owner, Admin & Cashier + Staff PIN Gate",
          detail: "Sensitive profit metrics and configuration remain locked to authorized owners.",
        },
        {
          label: "Public Sandbox Isolation",
          value: "Isolated ?demo=true Local Simulation Mode",
          detail: "Public demos run completely separated from real production client databases.",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499k / outlet / mo",
      prime: "Rp 999k / outlet / mo",
    },
    briefExtra: {
      copyBtn: "Copy Brief",
      copiedBtn: "Copied",
      budgetOptions: [
        "< Rp 3M",
        "Rp 3 – 5M",
        "Rp 5 – 15M",
        "> Rp 15M / Custom",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `Calculator simulation: ${outlets} outlet(s), ${years} yr horizon (${tierLabel}), est. savings ${savings} (break-even ~${be} mo).`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets} Outlets · ${years} Yrs · Save ${savings}`,
    },
    backToTop: "Back to top",
    mobileSlotBadge: "Slots Open",
  },

  ms: {
    heroProofs: [
      { value: "4 Sistem", label: "Demo langsung sedia diuji" },
      { value: "0%", label: "Yuran sewa bulanan" },
      { value: "841+ Emiten BEI", label: "Skala data analitik" },
      { value: "100%", label: "Kod & DB milik klien" },
    ],
    industry: {
      all: "Semua Perniagaan",
      fnb: "Kafe & F&B",
      retail: "Runcit & Kedai",
      b2b: "Analitik & B2B",
      bestFit: "Paling Sesuai",
    },
    showcaseSuffixes: {
      stocks: "+ Saham",
      activeItems: " Menu Aktif",
    },
    previews: {
      marginlab: {
        header: "Kalkulator Kos 3 Teras · SAK EMKM",
        safePromo: "Untung Bersih +Rp 15.470",
        p1: "Bahan Utama",
        p2: "Overhed Berubah",
        p3: "Pembungkusan",
        totalLabel: "Jumlah Kos Murni / Hidangan",
        storePrice: "Harga Kedai",
        onlinePrice: "Harga Dalam Talian",
        netPayout: "Hasil Bersih",
      },
      equilens: {
        headerShort: "30 Indikator · IDX",
        headerFull: "30 Indikator Fundamental · IDX",
        stocksBadge: "841+ Saham",
        secBank: "Bank Utama",
        secEnergy: "Tenaga",
        secConsumer: "Pengguna",
        liveChartChip: "Carta Live",
      },
      menuDigital: {
        channels: "Makan Di Kedai, Bawa Pulang & Penghantaran · 24 Jam",
        qrisBadge: "QRIS Dinamik",
        aiPrefix: "Pembantu Menu AI: ",
        aiRecBefore: "Cadangan terlaris: ",
        aiRecAfter: "+ Kopi Susu Gula Aren. Terus segerak ke ServeCore POS.",
        flowSteps: "Pilih Menu → QRIS → POS",
        demoStatusLabel: "Status Demo: ",
        demoStatusVal: "Aktif 24 Jam",
        optionsLabel: "Pilihan: ",
      },
      kasirPos: {
        header: "Laporan Untung Rugi · SAK EMKM",
        netRev: "Jualan Bersih (Simulasi)",
        estProfit: "Anggaran Untung Bersih",
        aiTip:
          "Pakej Ayam Geprek + Kopi Susu Aren (margin 65%) & agihan cukai PB1 automatik (Rp 73.500).",
        footerLeft: "Giliran Dalam Talian Masa Nyata · Pintasan / & F2",
        footerRight: "Resit 58mm · Eksport CSV",
      },
    },
    architecture: {
      autoCycling: "Jeda animasi",
      paused: "Main animasi",
      pausedHover: "Jeda animasi",
      layers: [
        {
          eyebrow: "Input 01 · Pelanggan",
          title: "Menu Digital AI & QRIS",
          flowNote:
            "Aliran Data: Pesanan QRIS pelanggan terus masuk ke giliran dapur & ServeCore POS.",
          desc: "Pelanggan memesan sendiri melalui QRIS dinamik dengan bantuan Pembantu Menu AI dan terus masuk ke sistem POS.",
          bullets: [
            "Mod Makan Di Kedai, Bawa Pulang & Penghantaran dalam satu katalog",
            "Cadangan tambah jualan automatik oleh Pembantu Menu AI 24/7",
            "Segerak segera ke skrin ServeCore POS",
          ],
          stackTag: "01 · INPUT PESANAN",
          stackTitle: "Menu Digital AI & QRIS",
        },
        {
          eyebrow: "Input 02 · Kos Resipi",
          title: "MarginLab 3 Teras Kos",
          flowNote:
            "Aliran Data: Setiap menu terjual dipadankan automatik dengan kos 3 teras SAK EMKM (Rp 10.450).",
          desc: "Setiap hidangan dikira mengikut 3 teras kos (bahan utama, overhed berubah, & pembungkusan) supaya margin sentiasa selamat.",
          bullets: [
            "Pengasingan automatik bahan mentah, utiliti dan pembungkusan",
            "Simulasi komisen & diskaun aplikasi penghantaran sebelum dilancarkan",
            "Amaran segera bagi menu bermargin tipis atau rugi",
          ],
          stackTag: "02 · KIRAAN KOS",
          stackTitle: "MarginLab 3 Teras Kos",
        },
        {
          eyebrow: "Enjin Teras · Masa Nyata",
          title: "ServeCore POS Hub",
          flowNote:
            "Aliran Data: Transaksi tunai, QRIS dan cetakan resit 58mm disimpan selamat dalam pangkalan data peribadi anda.",
          desc: "Pusat operasi harian juruwang & dapur berasaskan pangkalan data peribadi milik penuh anda dengan 0% sewa bulanan.",
          bullets: [
            "Sokongan pencetak resit termal 58mm & pintasan papan kekunci",
            "Akses peranan berasingan untuk Pemilik, Admin dan Juruwang",
            "100% pangkalan data peribadi & kod sumber milik syarikat anda",
          ],
          stackTag: "03 · ENJIN TERAS",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "Output · Keputusan",
          title: "Untung Rugi, PB1 & AI Copilot",
          flowNote:
            "Aliran Data: Jualan bersih, jumlah kos, cukai PB1 10% dan cadangan AI disusun automatik setiap hari.",
          desc: "Setiap transaksi dirumuskan kepada laporan untung rugi harian automatik, agihan cukai PB1 dan ringkasan AI Copilot.",
          bullets: [
            "Jualan bersih, jumlah kos dan untung bersih dikira automatik",
            "Agihan cukai restoran PB1 (10%) kemas dan sedia untuk semakan",
            "Ringkasan Eksekutif AI mencadangkan pakej & tindakan stok harian",
          ],
          stackTag: "04 · OUTPUT PEMILIK",
          stackTitle: "Untung Rugi & AI Copilot",
        },
      ],
    },
    security: {
      inspectBtn: "Lihat spesifikasi keselamatan",
      modalTitle: "Spesifikasi Keselamatan Disahkan",
      modalSub: "Seni bina perlindungan sebenar yang aktif pada semua sistem Strata Labs",
      closeBtn: "Faham & Tutup",
      vaultCaption: "Penyulitan TLS 1.3 · Pangkalan Data Peribadi",
      analyticsCaption: "Repositori Git · 100% Aset Klien",
      ownershipTags: ["100% Hak Milik Kod", "Tiada Ikatan Pembekal"],
      impactMetrics: [
        {
          value: "1–4 Minggu",
          label: "Anggaran tempoh binaan modular dari pelan hingga sedia guna",
        },
        {
          value: "100% Custom",
          label: "Direka mengikut SOP, peranan staf, & aliran kerja pasukan anda",
        },
        {
          value: "Percuma",
          label: "Sesi perbincangan aliran & simulasi santai sebelum sebarang deposit",
        },
      ],
      specs: [
        {
          label: "Penyulitan Penghantaran",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2 Tahun)",
          detail: "Semua trafik transaksi dan API disulitkan sepenuhnya tanpa sambungan tidak selamat.",
        },
        {
          label: "Pengepala Keselamatan HTTP (Gred A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "Melindungi daripada clickjacking dan suntikan skrip yang tidak dibenarkan.",
        },
        {
          label: "Pengasingan Pangkalan Data Peribadi",
          value: "Akaun Awan & DB 100% Berasingan Setiap Klien",
          detail: "Data perniagaan anda tidak pernah dicampur dengan syarikat lain.",
        },
        {
          label: "Perlindungan API & Had Kadar AI",
          value: "20 Permintaan / 10 Minit + Pengesahan Pengepala",
          detail: "Kunci API disimpan selamat di pelayan dengan had muatan ketat 12 KB.",
        },
        {
          label: "Kawalan Akses Peranan (RBAC)",
          value: "Pemilik, Admin & Juruwang + PIN Staf",
          detail: "Laporan keuntungan dan tetapan sensitif hanya dibuka kepada pemilik sah.",
        },
        {
          label: "Pengasingan Sandbox Awam",
          value: "Mod ?demo=true 100% Simulasi Tempatan",
          detail: "Demo awam terasing sepenuhnya dan tidak menyentuh data produksi sebenar.",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499rb / cawangan / bln",
      prime: "Rp 999rb / cawangan / bln",
    },
    briefExtra: {
      copyBtn: "Salin Brief",
      copiedBtn: "Disalin",
      budgetOptions: [
        "< Rp 3 Juta",
        "Rp 3 – 5 Juta",
        "Rp 5 – 15 Juta",
        "> Rp 15 Juta / Khas",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `Simulasi kalkulator: ${outlets} cawangan, tempoh ${years} tahun (${tierLabel}), anggaran jimat ${savings} (pulang modal ~${be} bln).`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets} Cawangan · ${years} Thn · Jimat ${savings}`,
    },
    backToTop: "Kembali ke atas",
    mobileSlotBadge: "Slot Dibuka",
  },

  es: {
    heroProofs: [
      { value: "4 Sistemas", label: "Demos en vivo" },
      { value: "0%", label: "Renta mensual" },
      { value: "841+ IDX", label: "Escala analítica" },
      { value: "100%", label: "Código y BD propios" },
    ],
    industry: {
      all: "Todos los Rubros",
      fnb: "Café y F&B",
      retail: "Retail y Tienda",
      b2b: "Analítica y B2B",
      bestFit: "Más Adecuado",
    },
    showcaseSuffixes: {
      stocks: "+ Acciones",
      activeItems: " Menús Activos",
    },
    previews: {
      marginlab: {
        header: "Costeo en 3 Pilares · SAK EMKM",
        safePromo: "Utilidad Neta +Rp 15.470",
        p1: "Insumos Principales",
        p2: "Gastos Variables",
        p3: "Empaque",
        totalLabel: "Costo Neto / Porción (Ejemplo)",
        storePrice: "Precio Local",
        onlinePrice: "Precio Delivery",
        netPayout: "Pago Neto",
      },
      equilens: {
        headerShort: "30 Métricas · IDX",
        headerFull: "30 Métricas Fundamentales · IDX",
        stocksBadge: "841+ Emisoras",
        secBank: "Banca Top 4",
        secEnergy: "Energía",
        secConsumer: "Consumo",
        liveChartChip: "Gráfico Live",
      },
      menuDigital: {
        channels: "En Mesa, Para Llevar y Delivery · 24/7",
        qrisBadge: "QRIS Dinámico",
        aiPrefix: "Asistente IA: ",
        aiRecBefore: "Más pedido: ",
        aiRecAfter: "+ Latte de Azúcar de Palma. Sincronizado en vivo a ServeCore POS.",
        flowSteps: "Menú → QRIS → POS",
        demoStatusLabel: "Estado Demo: ",
        demoStatusVal: "Activo 24/7",
        optionsLabel: "Opciones: ",
      },
      kasirPos: {
        header: "Utilidad y Pérdidas · SAK EMKM",
        netRev: "Ventas Netas (Sim)",
        estProfit: "Utilidad Neta Est.",
        aiTip:
          "Combo Ayam Geprek + Latte (65% margen) con cálculo automático de impuesto PB1 (Rp 73.500).",
        footerLeft: "Cola Online en Vivo · Atajos / y F2",
        footerRight: "Ticket 58mm · Exportar CSV",
      },
    },
    architecture: {
      autoCycling: "Pausar animación",
      paused: "Reproducir animación",
      pausedHover: "Pausar animación",
      layers: [
        {
          eyebrow: "Entrada 01 · Cliente",
          title: "Menú Digital IA y QRIS",
          flowNote:
            "Flujo de Datos: Los pedidos QRIS llegan al instante a la cola de cocina y a ServeCore POS.",
          desc: "Tus clientes piden con QRIS dinámico guiados por el Asistente IA, sincronizando cada orden directo a caja y cocina.",
          bullets: [
            "En Mesa, Para Llevar y Delivery en un solo catálogo ágil",
            "Upselling automático 24/7 con Asistente de Menú IA",
            "Sincronización instantánea con ServeCore POS",
          ],
          stackTag: "01 · PEDIDO CLIENTE",
          stackTitle: "Menú Digital IA y QRIS",
        },
        {
          eyebrow: "Entrada 02 · Costos",
          title: "MarginLab 3 Pilares",
          flowNote:
            "Flujo de Datos: Cada plato vendido descuenta su costo real en 3 pilares SAK EMKM (Rp 10.450).",
          desc: "Cada venta se cruza con el costo real en 3 pilares (insumos, gastos variables y empaque) para blindar tu margen.",
          bullets: [
            "Desglose automático de insumos, energía y empaque",
            "Simulador de comisiones y descuentos de delivery antes de lanzar",
            "Alertas inmediatas de platos con margen bajo o pérdida",
          ],
          stackTag: "02 · MOTOR COSTOS",
          stackTitle: "MarginLab 3 Pilares",
        },
        {
          eyebrow: "Núcleo · Tiempo Real",
          title: "ServeCore POS Hub",
          flowNote:
            "Flujo de Datos: Cobros en efectivo, QRIS y tickets de 58mm se guardan en tu base de datos privada.",
          desc: "Centro operativo diario para caja y cocina alojado en tu propia base de datos privada con 0% renta mensual.",
          bullets: [
            "Impresión térmica 58mm y atajos rápidos de teclado",
            "Roles separados para Dueño, Admin y Caja/Cocina",
            "100% base de datos privada y código fuente propios",
          ],
          stackTag: "03 · MOTOR CENTRAL",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "Salida · Decisiones",
          title: "Utilidad, PB1 y AI Copilot",
          flowNote:
            "Flujo de Datos: Ventas netas, costos, impuesto PB1 10% y consejos de combos IA se actualizan cada día.",
          desc: "Todas las ventas generan automáticamente tu estado de resultados diario, impuesto PB1 y recomendaciones con IA.",
          bullets: [
            "Ingresos netos, costos y utilidad neta calculados al instante",
            "Separación automática del 10% de impuesto PB1 listo para reporte",
            "Resumen Ejecutivo IA con sugerencias de combos y stock",
          ],
          stackTag: "04 · SALIDA GERENCIA",
          stackTitle: "Utilidad y AI Copilot",
        },
      ],
    },
    security: {
      inspectBtn: "Ver especificaciones de seguridad",
      modalTitle: "Especificaciones de Seguridad Verificables",
      modalSub: "Protecciones técnicas reales activas en todos los despliegues de Strata Labs",
      closeBtn: "Entendido",
      vaultCaption: "Cifrado TLS 1.3 · Base de Datos Privada",
      analyticsCaption: "Repositorio Git · 100% Activo del Cliente",
      ownershipTags: ["100% Código Propio", "Cero Vendor Lock-In"],
      impactMetrics: [
        {
          value: "1–4 Semanas",
          label: "Tiempo de desarrollo modular desde el plano hasta producción",
        },
        {
          value: "100% a Medida",
          label: "Adaptado exactamente a tu SOP, roles y flujo operativo real",
        },
        {
          value: "Gratis",
          label: "Sesión abierta de conversación y simulación antes de anticipo",
        },
      ],
      specs: [
        {
          label: "Cifrado en Tránsito",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2 Años)",
          detail: "Todo el tráfico web, formularios y API viaja cifrado de extremo a extremo.",
        },
        {
          label: "Cabeceras HTTP de Seguridad (Grado A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "Protege frente a clickjacking, MIME sniffing e inyección de scripts.",
        },
        {
          label: "Aislamiento de Base de Datos Privada",
          value: "Cuenta Cloud 100% Dedicada por Cliente",
          detail: "Tus ventas y recetas nunca se mezclan con las de otras empresas.",
        },
        {
          label: "Protección de API IA y Rate Limiter",
          value: "20 Solicitudes / 10 Min + Header Auth",
          detail: "Las claves permanecen en cabeceras del servidor con límite estricto de 12 KB.",
        },
        {
          label: "Control de Acceso por Roles (RBAC)",
          value: "Dueño, Admin y Caja + PIN de Personal",
          detail: "Los reportes financieros y ajustes clave quedan restringidos a dueños autorizados.",
        },
        {
          label: "Aislamiento de Sandbox Público",
          value: "Modo ?demo=true 100% Simulación Local",
          detail: "Los demos públicos operan aislados sin tocar jamás bases de datos reales.",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499k / local / mes",
      prime: "Rp 999k / local / mes",
    },
    briefExtra: {
      copyBtn: "Copiar Brief",
      copiedBtn: "Copiado",
      budgetOptions: [
        "< Rp 3M",
        "Rp 3 – 5M",
        "Rp 5 – 15M",
        "> Rp 15M / A Medida",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `Simulación calculadora: ${outlets} local(es), horizonte ${years} año(s) (${tierLabel}), ahorro est. ${savings} (retorno ~${be} meses).`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets} Locales · ${years} Años · Ahorro ${savings}`,
    },
    backToTop: "Volver arriba",
    mobileSlotBadge: "Cupos Abiertos",
  },
};
