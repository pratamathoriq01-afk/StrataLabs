import type { FullContentCopy } from "./content-types";

export const CONTENT_PART_1: Record<"id" | "en" | "ms" | "es", FullContentCopy> = {
  id: {
    hub: {
      enterStudioBtn: "Buka Website Utama",
      sendBriefBtn: "Kirim Brief Proyek",
      openDemoShort: "Buka Demo",
      caseStudyShort: "Studi Kasus",
      kpiSystems: "4 Sistem Live",
      kpiZeroRent: "0% Sewa Bulanan",
      kpiStandard: "100% Milik Klien",
      aiStripTitle: "Masih ragu pilih sistem yang cocok?",
      aiStripSub: "Tanya estimasi, fitur, & perbandingan SaaS instan 24/7.",
      aiStripBtn: "Tanya Strata AI",
      trustCaption: "100% Aset Milik Klien · Database Privat",
    },
    marquee: [
      "Standar Akuntansi SAK EMKM",
      "Laporan Laba Rugi PSAK 118 (2027)",
      "Alokasi Pajak Restoran PB1 Otomatis",
      "841+ Emiten BEI · Zero-Fake-Data",
      "Pembayaran QRIS Dinamis",
      "Printer Struk Thermal 58mm / 80mm",
      "Asisten Menu AI & AI Copilot",
      "0% Biaya Sewa Bulanan · Beli Putus",
    ],
    showcase: {
      topBadge: "4 Interactive Demo Siap Uji",
      openDemo: "Buka Live Demo",
      caseStudy: "Baca Studi Kasus",
      autoSlideActive: "Bergeser otomatis tiap 5,5 detik",
      autoSlidePaused: "Geser otomatis dijeda",
      autoSlideHover: "Dijeda saat kursor di atas kartu",
      bottomTag: "0% Biaya Sewa · Database Privat Klien",
      stats: {
        marginlab: {
          stat1Label: "Contoh HPP / Porsi",
          stat2Label: "Profit Bersih Online",
          stat2Text: "+Rp 15.470 Aman",
        },
        equilens: {
          stat1Label: "Cakupan Emiten BEI",
          stat2Label: "Kedalaman Analitik",
          stat2Text: "30 Rasio · Chart Live",
        },
        "menu-digital": {
          stat1Label: "Menu Siap Diuji",
          stat2Label: "Integrasi POS",
          stat2Text: "QRIS & Live Sync",
        },
        "kasir-pos": {
          stat1Label: "Omzet Simulasi",
          stat2Label: "Laba Bersih Estimasi",
          stat2Text: "+Rp 428.800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline:
          "Kalkulator HPP 3 Pilar SAK EMKM, Simulasi Promo Aplikasi & AI Advisor",
        shortBenefit: "Simulasi HPP & Promo Ojol Gratis",
        highlightMetric: "Standar SAK EMKM • Mode Simulasi Aman",
      },
      equilens: {
        tagline:
          "Terminal Analitik & Komparasi 841+ Emiten Bursa Efek Indonesia (IDX)",
        shortBenefit: "Terminal Analitik 841+ Emiten BEI",
        highlightMetric: "841+ Emiten BEI • 30 Indikator Fundamental",
      },
      "menu-digital": {
        tagline:
          "Katalog Pemesanan Instan, QRIS Dinamis & Asisten Menu AI untuk F&B",
        shortBenefit: "Simulasi Order F&B & Asisten AI",
        highlightMetric: "Mode Simulasi 24 Jam • QRIS & Asisten AI",
      },
      "kasir-pos": {
        tagline:
          "Sistem Kasir Realtime, Laporan Laba Rugi Otomatis & AI Executive Summary",
        shortBenefit: "Simulasi POS, Laporan Laba Rugi & AI Copilot",
        highlightMetric: "ServeCore Suite v4.2 • Mode Simulasi Aman",
      },
    },
    pillars: {
      eyebrow: "Tiga Fokus · Satu Ekosistem",
      title: "Dibangun dengan Logika Bisnis, Bukan Sekadar Kode.",
      hint: "Klik kartu untuk melihat rincian sistem",
      detailPrefix: "Detail Pilar",
      problemHeading: "Masalah Bisnis yang Kami Selesaikan",
      deliverablesHeading: "Yang Anda Dapatkan dalam Implementasi",
      openDetail: "Lihat rincian",
      closeDetail: "Tutup detail",
      discussBtn: "Diskusikan Pilar Ini",
      items: [
        {
          summary:
            "Sistem dirancang dengan pemahaman manajemen keuangan, HPP 3 pilar SAK EMKM, pajak PB1, dan arus kas yang rapi.",
          businessProblem:
            "Banyak aplikasi hanya mencatat omzet kotor, sehingga owner kaget di akhir bulan saat kas menipis akibat komisi ojol 20%, diskon promo tanpa batas, dan biaya gas/kemasan yang tidak masuk HPP.",
          deliverables: [
            "Perhitungan HPP Murni 3 Pilar (Bahan Baku, BOP Variabel, Kemasan)",
            "Simulasi Harga Toko Offline vs Harga Online + Net Payout Promo",
            "Laporan Laba Rugi Otomatis Berstandar SAK EMKM & PSAK 118",
            "Pemisahan otomatis Pajak Restoran PB1 (10%) & deteksi menu rugi",
          ],
          proofLabel: "Lihat Studi Kasus MarginLab",
        },
        {
          summary:
            "Kasir POS realtime, menu digital QRIS, hingga dasbor operasional yang langsung menyatu dengan alur kerja kasir, dapur, dan owner.",
          businessProblem:
            "Sewa aplikasi kasir bulanan menghabiskan Rp 6–12 juta/tahun per outlet namun tetap kaku saat toko punya SOP unik, varian sambal/topping khusus, atau ingin bebas komisi agregator.",
          deliverables: [
            "Menu Digital QRIS Dinamis yang langsung masuk ke antrean dapur",
            "Kasir POS cepat (shortcut keyboard & dukungan printer thermal 58mm)",
            "Kontrol stok, varian add-on, dan hak akses terpisah (Owner/Admin/Kasir)",
            "Skema beli putus: 100% database & kode jadi aset milik usaha Anda",
          ],
          proofLabel: "Lihat Studi Kasus ServeCore POS",
        },
        {
          summary:
            "Pengolahan data skala besar dan integrasi AI praktis (Asisten Menu & AI Copilot) untuk mempercepat keputusan bisnis harian.",
          businessProblem:
            "Data transaksi menumpuk di spreadsheet tanpa pernah dibaca, sementara tim admin kewalahan menjawab pertanyaan pelanggan yang berulang setiap hari.",
          deliverables: [
            "AI Executive Summary: ringkasan laba, menu terlaris, & saran bundling harian",
            "Asisten Menu AI 24/7 yang membantu pelanggan memilih produk & upselling",
            "Dashboard analitik multi-sumber real-time dengan validasi data ketat",
            "AI terikat pada SOP & katalog resmi bisnis Anda (anti halusinasi)",
          ],
          proofLabel: "Lihat Studi Kasus EquiLens",
        },
      ],
    },
    beam: {
      input1Eyebrow: "Input 01 · Pelanggan",
      input1Title: "Menu Digital AI & QRIS",
      input2Eyebrow: "Input 02 · Biaya Resep",
      input2Title: "MarginLab 3 Pilar HPP",
      coreEyebrow: "Core Engine · Realtime",
      coreSub: "Database Privat · 0% Biaya Sewa",
      output1Eyebrow: "Output 01 · Akuntansi",
      output1Title: "Laporan Laba Rugi & PB1",
      output2Eyebrow: "Output 02 · Keputusan",
      output2Title: "AI Executive Copilot",
    },
    ownership: {
      tabStrata: "Strata Labs (1×)",
      tabSaas: "SaaS Langganan",
      saasPrice: "Rp 249rb–999rb / outlet / bulan selamanya",
      saasSubnote: "(Bisa mencapai Rp 6–24 Jt / outlet dalam 2 tahun tanpa hak milik)",
      saasBullets: [
        "Biaya sewa terus berjalan per outlet & perangkat",
        "Fitur kaku mengikuti template standar vendor",
        "Data operasional terkunci di platform pihak ketiga",
        "Tanpa kalkulasi HPP 3 pilar SAK EMKM & AI custom",
      ],
      strataBullets: [
        "100% source code & database privat milik bisnis Anda",
        "Alur kerja & laporan laba rugi otomatis sesuai SOP usaha",
        "Terintegrasi kalkulasi HPP, laporan laba rugi & AI Copilot",
        "Bebas biaya per-outlet saat bisnis Anda berkembang",
      ],
    },
    calculator: {
      eyebrow: "Kalkulator penghematan",
      title: "Hitung berapa biaya sewa software yang bisa Anda hemat",
      sub: "Geser jumlah outlet dan durasi operasional untuk membandingkan akumulasi sewa POS langganan dengan skema beli putus Strata Labs.",
      tierPro: "Paket Pro",
      tierPrime: "Paket Prime / Enterprise",
      outletsLabel: "Jumlah Outlet / Cabang",
      outletUnit: "Outlet",
      yearsLabel: "Durasi Pemakaian",
      yearUnit: "Tahun",
      monthUnit: "Bln",
      refSaasLabel: "Asumsi SaaS Pembanding",
      onetimeBuildLabel: "Ilustrasi Investasi 1× Strata Labs",
      totalSaasLabel: "Total Sewa SaaS",
      breakEvenLabel: "Estimasi Balik Modal",
      netSavingsLabel: "Potensi Penghematan Bersih",
      netSavingsSub: "Plus 100% kepemilikan source code & database privat selamanya.",
      footnote: "Angka ilustrasi; biaya final menyesuaikan ruang lingkup SOP.",
      cta: "Hitung Skema untuk Bisnis Saya",
    },
    formats: [
      {
        title: "Dashboard Profit & Laporan Otomatis",
        duration: "Est. 1–2 minggu",
        description:
          "Pantau HPP 3 pilar SAK EMKM, simulasi promo aplikasi delivery, margin bersih, & rekap penjualan otomatis tanpa hitung manual di banyak file spreadsheet.",
      },
      {
        title: "Sistem Kasir POS & Menu Digital Custom",
        duration: "Est. 2–3 minggu",
        description:
          "Untuk kafe, restoran, & retail yang ingin transaksi realtime, QRIS dinamis, dan laporan laba rugi otomatis tanpa biaya langganan per outlet.",
      },
      {
        title: "Web App Operasional Bisnis",
        duration: "Est. 2–4 minggu",
        description:
          "Sistem pencatatan order, manajemen stok bahan baku, portal klien, atau CRM ringan yang dirancang mengikuti SOP unik usaha Anda.",
      },
      {
        title: "Automasi & AI Agent Bisnis",
        duration: "Custom Scope",
        description:
          "AI Sales & CS Agent 24/7, Automated Content Factory (Reels/Carousel), asisten menu AI, dan ringkasan eksekutif harian berbasis data resmi bisnis Anda.",
      },
    ],
    process: {
      eyebrow: "Alur kerja",
      title: "Alur kerja terstruktur dari brief hingga serah terima aset",
      hint: "Klik tiap tahap untuk lihat detail & output",
      stepBadge: "TAHAP",
      prepHeading: "Yang Perlu Anda Siapkan",
      outputHeading: "Output Konkret yang Anda Terima",
      activeLabel: "Sedang ditampilkan",
      detailLabel: "Detail tahap",
      nextStepLabel: "Lihat Tahap Selanjutnya",
      doneNote: "✓ Aset 100% jadi milik bisnis Anda",
      startStep1Btn: "Mulai dari Tahap 01",
      steps: [
        {
          title: "Kirim Brief & Diskusi Gratis",
          summary:
            "Ceritakan kendala operasional, kebocoran margin, atau alur kerja yang ingin dirapikan via WhatsApp atau pertemuan singkat (online / tatap muka area Malang).",
          duration: "15–30 Menit (Gratis)",
          clientPrep:
            "Cukup ceritakan alur jualan saat ini, contoh struk/menu, atau bagian mana yang paling bikin repot setiap hari.",
          outputs: [
            "Audit cepat titik kebocoran margin & hambatan operasional",
            "Rekomendasi format sistem paling efisien (tanpa fitur mubazir)",
            "Gambaran kisaran biaya beli putus & estimasi waktu selesai",
          ],
        },
        {
          title: "Rancangan & Estimasi Transparan",
          summary:
            "Anda menerima blueprint fitur, tampilan awal, jadwal pengerjaan, dan rincian biaya beli putus yang jelas sejak awal tanpa biaya tersembunyi.",
          duration: "1–2 Hari Kerja",
          clientPrep:
            "Review dokumen scope singkat, konfirmasi daftar fitur inti, dan pembayaran DP 50% untuk memulai pembangunan.",
          outputs: [
            "Dokumen Scope of Work & rincian hak kepemilikan 100% aset",
            "Pratinjau struktur layar & alur peran (Owner, Admin, Kasir)",
            "Jadwal milestone jelas beserta batas revisi yang transparan",
          ],
        },
        {
          title: "Pengembangan & Uji Coba Live",
          summary:
            "Sistem dibangun secara modular dengan akses link staging yang bisa langsung dicoba di HP dan desktop bersama tim Anda.",
          duration: "5–14 Hari Kerja",
          clientPrep:
            "Uji coba langsung link staging di HP/laptop kasir, cek format struk & laporan, lalu beri masukan penyempurnaan.",
          outputs: [
            "Link staging live yang bisa diakses 24 jam selama progres build",
            "Penyesuaian branding (logo, warna, struk thermal, SOP toko)",
            "Pengujian transaksi, kalkulasi HPP/PB1, & respons AI sebelum rilis",
          ],
        },
        {
          title: "Serah Terima Aset & Panduan Tim",
          summary:
            "Deploy ke database privat milik Anda, penyerahan kode & dokumentasi, plus sesi panduan agar kasir dan admin langsung lancar menggunakannya.",
          duration: "1 Hari Onboarding + Garansi",
          clientPrep:
            "Pelunasan 50% setelah sistem disetujui siap pakai, dan 30 menit sesi briefing bersama kasir/admin Anda.",
          outputs: [
            "Deployment penuh ke akun cloud & database privat milik bisnis Anda",
            "Penyerahan penuh source code, akses admin, & panduan video/PDF",
            "Garansi perbaikan bug teknis pasca-rilis agar operasional tenang",
          ],
        },
      ],
    },
    faq: [
      {
        question: "Apakah benar skema beli putus tanpa biaya langganan bulanan?",
        answer:
          "Benar, ada 0% biaya lisensi atau sewa software ke Strata Labs. Anda cukup membayar satu kali untuk pengembangan sistem, lalu seluruh kode serta database menjadi aset bisnis Anda. Untuk operasional UMKM standar (ribuan transaksi/bulan), sistem dapat berjalan di tier cloud gratis atau hemat atas akun privat Anda sendiri. Anda hanya menanggung biaya domain custom tahunan (~Rp 200rb/tahun) atau kuota API AI langsung ke penyedia jika pemakaian skala besar.",
      },
      {
        question:
          "Apa bedanya sistem Strata Labs dengan aplikasi kasir langganan seperti Majoo atau Moka?",
        answer:
          "Aplikasi kasir SaaS umumnya menagih Rp 249rb–Rp 999rb per outlet setiap bulan selamanya (bisa mencapai Rp 6–24 juta / outlet dalam 2 tahun tanpa hak milik) dan fiturnya kaku mengikuti template vendor. Di Strata Labs, sistem mengikuti SOP usaha Anda, sudah terintegrasi logika HPP 3 pilar SAK EMKM, pajak PB1, dan AI Copilot, serta cukup dibayar sekali.",
      },
      {
        question: "Berapa lama waktu pengerjaan hingga sistem siap dipakai?",
        answer:
          "Karena Strata Labs sudah memiliki arsitektur inti yang teruji pada 4 sistem produksi nyata, durasi pengembangan jauh lebih cepat dibanding software house tradisional: 1–2 minggu untuk Dashboard Profit & Laporan, dan 2–3 minggu untuk ekosistem Kasir POS + Menu Digital Custom.",
      },
      {
        question: "Apakah fitur dan laporan bisa disesuaikan dengan SOP usaha saya?",
        answer:
          "Bisa 100%. Sebelum mulai membangun, kita akan memetakan alur transaksi, pembagian peran staf (Owner, Admin, Kasir/Dapur), format struk printer thermal, hingga struktur laporan laba rugi yang paling mudah Anda baca setiap hari.",
      },
      {
        question: "Bagaimana garansi perbaikan bug dan dukungan setelah serah terima?",
        answer:
          "Setiap proyek mencakup garansi perbaikan bug teknis pasca-rilis serta panduan penggunaan untuk tim Anda. Jika di kemudian hari bisnis Anda membuka cabang baru atau ingin menambah modul fitur, kita tinggal kembangkan di atas fondasi aset yang sudah Anda miliki.",
      },
    ],
    brief: {
      riskBadgeStrong: "Gratis diskusi bedah alur & simulasi",
      riskBadgeRest:
        "sebelum komitmen DP. Anda hanya lanjut jika blueprint benar-benar cocok.",
      checkmarks: [
        "Respon langsung Founder maksimal 1×24 jam",
        "Sesi diskusi & bedah alur kerja gratis (online / tatap muka Malang)",
        "Blueprint fitur & estimasi beli putus jelas tanpa kewajiban lanjut",
      ],
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Contoh: Budi Santoso",
      bizLabel: "Nama Bisnis / Bidang Usaha",
      bizPlaceholder: "Contoh: Kedai Kopi Malang",
      formatLabel: "Format Sistem",
      budgetLabel: "Estimasi Budget",
      notesLabel: "Ceritakan Singkat Masalah atau Kebutuhan Bisnis Anda",
      notesPlaceholder:
        "Misal: Ingin ganti kasir bulanan ke sistem beli putus dengan rekap HPP & laba rugi otomatis untuk 2 outlet...",
      formatOptions: [
        "Dashboard Profit & Laporan Otomatis",
        "Sistem Kasir POS & Menu Digital Custom",
        "Web App Operasional Bisnis",
        "Automasi & AI Agent Bisnis",
        "Belum Yakin / Konsultasi Dulu",
      ],
    },
    ai: {
      closeBtn: "Tutup AI",
      statusOnline: "● Online 24/7 · Tanya Sebelum Chat WA",
      bannerTitle: "Masih bingung pilih sistem yang cocok?",
      bannerSub:
        "Tanya-tanya dulu ke Strata AI Consultant (24/7) untuk cek estimasi & kecocokan sistem sebelum chat langsung ke Thoriq.",
      bannerCta: "Tanya AI Consultant Sekarang",
      welcome:
        "Halo! Saya **Strata AI Consultant**. Sebelum lanjut chat langsung ke Mas Thoriq, silakan tanya apa saja di sini, mulai dari rekomendasi sistem sesuai jenis usaha, perbandingan dengan Majoo/Moka, estimasi budget, hingga skema beli putus.",
      quickHeading: "Pertanyaan Cepat:",
      quickQuestions: [
        "Saya punya kafe/resto, cocoknya sistem apa?",
        "Bedanya beli putus vs Majoo / Moka apa?",
        "Estimasi budget & durasi pengerjaan?",
        "Apakah biaya server & domain gratis?",
        "Bisa ketemu langsung di Malang / Surabaya?",
      ],
      waHandoff: "Lanjut Diskusi Ini ke WhatsApp Thoriq",
      copyToBrief: "Salin Obrolan ke Form Brief",
      chatAttachedBadge: "Ringkasan obrolan AI terlampir",
      inputPlaceholder: "Tanya soal kasir POS, HPP, budget, atau SOP...",
    },
    enterpriseTrust: {
      eyebrow: "Keamanan data & tata kelola",
      title: "Enkripsi terverifikasi dan hak milik penuh tanpa ketergantungan vendor",
      items: [
        {
          title: "Enkripsi HTTPS/TLS 1.3 & Header A+",
          desc: "Seluruh lalu lintas transaksi, formulir, dan API terenkripsi saat transit dengan perlindungan header keamanan ketat (CSP, HSTS, anti-clickjacking).",
        },
        {
          title: "Isolasi Database Privat 100%",
          desc: "Database bisnis berjalan di akun cloud privat milik perusahaan Anda sendiri dan tidak pernah dicampur dengan data bisnis lain.",
        },
        {
          title: "Kepemilikan Penuh Source Code",
          desc: "Repositori Git dan arsitektur kode diserahkan penuh pasca serah terima; aset digital bebas dikembangkan oleh tim internal kapan saja.",
        },
        {
          title: "Kontrol Akses Peran & Proteksi Sandbox",
          desc: "Pemisahan hak akses Owner, Admin, dan Kasir dengan proteksi autentikasi staf, serta mode demo publik yang terisolasi dari data nyata.",
        },
      ],
    },
    footer: {
      studioTagline:
        "Studio pengembangan sistem bisnis, dashboard profit otomatis, & AI custom berbasis kepemilikan penuh.",
      colSystems: "Sistem Live",
      colStudio: "Studio & Skema",
      colConnect: "Konsultasi",
      openAiLink: "Tanya Strata AI (24/7)",
      legalRight: "0% Biaya Sewa Software · 100% Source Code & DB Privat",
    },
    caseStudy: {
      backToWork: "Kembali ke Karya Live",
      openDemo: "Buka Live Demo",
      problemEyebrow: "01 · Masalah Bisnis",
      problemTitle: "Tantangan di Lapangan",
      solutionEyebrow: "02 · Solusi yang Dibangun",
      solutionTitle: "Arsitektur & Dampak Sistem",
      featuresEyebrow: "Kapabilitas Sistem",
      featuresTitle: "Fitur Utama yang Sudah Berjalan",
      prodEyebrow: "Transparansi Demo Publik vs Versi Produksi",
      prodTitle: "Spesifikasi Versi Produksi Klien",
      prodSub:
        "Tautan live di atas adalah mode simulasi aman agar Anda bebas menguji alur kerjanya. Untuk implementasi di bisnis Anda, sistem dibangun sebagai aset privat penuh:",
      ctaTitle: "Ingin Sistem Serupa untuk Bisnis Anda?",
      ctaSub:
        "Diskusikan kebutuhan usaha Anda secara singkat. Format proyek akan otomatis terpilih di formulir brief WhatsApp kami.",
      ctaPrimary: "Konsultasi Sistem Ini",
      ctaSecondary: "Coba Demo Live",
      exploreMore: "Eksplorasi Karya Live Lainnya",
    },
  },

  en: {
    hub: {
      enterStudioBtn: "Explore Main Studio",
      sendBriefBtn: "Send Project Brief",
      openDemoShort: "Open Demo",
      caseStudyShort: "Case Study",
      kpiSystems: "4 Live Systems",
      kpiZeroRent: "0% Monthly Rent",
      kpiStandard: "100% Client-Owned",
      aiStripTitle: "Not sure which system fits your workflow?",
      aiStripSub: "Ask about scope, pricing, & SaaS savings instantly 24/7.",
      aiStripBtn: "Ask Strata AI",
      trustCaption: "100% Client-Owned Asset · Private DB",
    },
    marquee: [
      "SAK EMKM Accounting Standard",
      "PSAK 118 (2027) Profit & Loss Reports",
      "Automatic PB1 Restaurant Tax Split",
      "841+ IDX Stocks · Zero-Fake-Data",
      "Dynamic QRIS Instant Checkout",
      "58mm / 80mm Thermal Receipt Printing",
      "AI Menu Assistant & Executive Copilot",
      "0% Monthly Rent · One-Time Ownership",
    ],
    showcase: {
      topBadge: "4 Interactive Demos Ready",
      openDemo: "Open Live Demo",
      caseStudy: "Read Case Study",
      autoSlideActive: "Auto-advances every 5.5 seconds",
      autoSlidePaused: "Auto-slide paused",
      autoSlideHover: "Paused while hovering",
      bottomTag: "0% Monthly Rent · Private Client DB",
      stats: {
        marginlab: {
          stat1Label: "Sample COGS / Serving",
          stat2Label: "Online Net Profit",
          stat2Text: "+Rp 15,470 Safe",
        },
        equilens: {
          stat1Label: "IDX Stock Coverage",
          stat2Label: "Analytics Depth",
          stat2Text: "30 Ratios · Live Chart",
        },
        "menu-digital": {
          stat1Label: "Testable Menu Items",
          stat2Label: "POS Integration",
          stat2Text: "QRIS & Live Sync",
        },
        "kasir-pos": {
          stat1Label: "Simulated Revenue",
          stat2Label: "Est. Net Profit",
          stat2Text: "+Rp 428,800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline:
          "3-Pillar SAK EMKM COGS Calculator, Delivery Promo Simulator & AI Advisor",
        shortBenefit: "Free COGS & Delivery Promo Sim",
        highlightMetric: "SAK EMKM Standard • Safe Sandbox Mode",
      },
      equilens: {
        tagline:
          "Institutional Analytics & Comparison Terminal for 841+ IDX Listed Stocks",
        shortBenefit: "841+ IDX Stock Analytics Terminal",
        highlightMetric: "841+ IDX Stocks • 30 Fundamental Metrics",
      },
      "menu-digital": {
        tagline:
          "Instant Ordering Catalog, Dynamic QRIS & AI Menu Assistant for F&B",
        shortBenefit: "F&B Ordering & AI Menu Sim",
        highlightMetric: "24/7 Demo Sandbox • QRIS & AI Assistant",
      },
      "kasir-pos": {
        tagline:
          "Realtime Cashier POS, PSAK 118 Profit & Loss Reports & AI Executive Summary",
        shortBenefit: "POS, PSAK 118 & AI Copilot Sim",
        highlightMetric: "ServeCore Suite v4.2 • Safe Sandbox Mode",
      },
    },
    pillars: {
      eyebrow: "Three Pillars · One Ecosystem",
      title: "Built With Financial & Business Logic, Not Just Code.",
      hint: "Click any card to inspect implementation details",
      detailPrefix: "Pillar Detail",
      problemHeading: "The Business Bottleneck We Solve",
      deliverablesHeading: "What You Receive in Production",
      openDetail: "View details",
      closeDetail: "Hide details",
      discussBtn: "Discuss This Pillar",
      items: [
        {
          summary:
            "Engineered with real accounting logic, including 3-pillar SAK EMKM COGS, PB1 tax allocation, and cash-flow clarity.",
          businessProblem:
            "Most apps only log gross sales, leaving owners shocked at month-end when cash shrinks from 20% delivery commissions, unsimulated promo subsidies, and untracked utilities/packaging.",
          deliverables: [
            "Pure 3-Pillar COGS engine (Ingredients, Variable Overhead, Packaging)",
            "Offline vs Online pricing simulator with exact Promo Net Payout",
            "Automated Profit & Loss statements following SAK EMKM & PSAK 118",
            "Automatic 10% PB1 tax separation & negative-margin menu alerts",
          ],
          proofLabel: "View MarginLab Case Study",
        },
        {
          summary:
            "Realtime POS cashier, dynamic QRIS digital menu, and operational dashboards tightly aligned with cashier, kitchen, and owner workflows.",
          businessProblem:
            "Monthly POS subscriptions drain Rp 6–12M per outlet every year yet stay rigid whenever your store has custom SOPs, toppings, or wants zero aggregator commission.",
          deliverables: [
            "Dynamic QRIS Digital Menu streaming orders directly to kitchen queue",
            "Fast POS cashier with keyboard shortcuts & 58mm thermal printing",
            "Stock toggles, add-on variants, and role access (Owner/Admin/Cashier)",
            "One-time ownership: 100% private codebase & database belong to you",
          ],
          proofLabel: "View ServeCore POS Case Study",
        },
        {
          summary:
            "High-volume data engineering and practical AI agents (Menu Assistant & AI Copilot) that turn daily transactions into clear decisions.",
          businessProblem:
            "Transaction records pile up in spreadsheets nobody reads, while staff repeatedly answer the same customer questions every day.",
          deliverables: [
            "AI Executive Summary: daily profit wrap-up, top sellers & bundling tips",
            "24/7 AI Menu Assistant helping guests pick items & boosting order size",
            "Multi-source real-time analytics dashboards with strict data validation",
            "AI strictly grounded in your official SOP & catalog (zero hallucination)",
          ],
          proofLabel: "View EquiLens Case Study",
        },
      ],
    },
    beam: {
      input1Eyebrow: "Input 01 · Customer",
      input1Title: "AI Digital Menu & QRIS",
      input2Eyebrow: "Input 02 · Recipe Cost",
      input2Title: "MarginLab 3-Pillar COGS",
      coreEyebrow: "Core Engine · Realtime",
      coreSub: "Private DB · 0% Software Rent",
      output1Eyebrow: "Output 01 · Accounting",
      output1Title: "Automated P&L & PB1 Tax",
      output2Eyebrow: "Output 02 · Decisions",
      output2Title: "AI Executive Copilot",
    },
    ownership: {
      tabStrata: "Strata Labs (1×)",
      tabSaas: "SaaS Rental",
      saasPrice: "Rp 249k–999k / outlet / month forever",
      saasSubnote: "(Compounds to Rp 6–24M / outlet in 2 years with zero equity)",
      saasBullets: [
        "Recurring monthly rent per outlet and extra device",
        "Rigid features locked to generic vendor templates",
        "Operational data trapped inside third-party platforms",
        "No 3-pillar SAK EMKM costing or custom AI workflows",
      ],
      strataBullets: [
        "100% private source code & database owned by your company",
        "Workflows & automated P&L reports tailored to your SOP",
        "Integrated SAK EMKM COGS & AI Copilot out of the box",
        "Zero per-outlet license tax as your business expands",
      ],
    },
    calculator: {
      eyebrow: "Interactive Savings Calculator · One-Time vs SaaS",
      title: "Calculate How Much Recurring Software Rent You Save.",
      sub: "Adjust outlet count and operating duration to compare compounding POS subscriptions against a one-time Strata Labs build.",
      tierPro: "Pro Tier",
      tierPrime: "Prime / Enterprise",
      outletsLabel: "Number of Outlets",
      outletUnit: "Outlets",
      yearsLabel: "Operating Horizon",
      yearUnit: "Yrs",
      monthUnit: "Mo",
      refSaasLabel: "Reference SaaS Subscription",
      onetimeBuildLabel: "Illustrative 1× Strata Labs Build",
      totalSaasLabel: "Total SaaS Rent",
      breakEvenLabel: "Est. Break-Even",
      netSavingsLabel: "Estimated Net Savings",
      netSavingsSub:
        "Plus 100% permanent ownership of source code & private database.",
      footnote: "Illustrative figure; final quote adapts to your SOP scope.",
      cta: "Get Exact Quote for My Business",
    },
    formats: [
      {
        title: "Profit Dashboard & Automated Reports",
        duration: "Est. 1–2 weeks",
        description:
          "Track 3-pillar SAK EMKM COGS, delivery promo payouts, net margin, and automated daily sales recaps without juggling spreadsheets.",
      },
      {
        title: "Custom POS Cashier & Digital Menu",
        duration: "Est. 2–3 weeks",
        description:
          "Built for cafes, restaurants, and retail needing realtime POS, dynamic QRIS, and PSAK 118 reports with zero per-outlet subscriptions.",
      },
      {
        title: "Operational Business Web App",
        duration: "Est. 2–4 weeks",
        description:
          "Order tracking, raw material inventory, client portals, or lightweight CRM engineered around your exact internal SOPs.",
      },
      {
        title: "Business Automation & AI Agents",
        duration: "Custom Scope",
        description:
          "24/7 AI Sales & CS Agents, Automated Content Factories (Reels & Carousels), AI menu assistants, and executive summaries grounded in official business data.",
      },
    ],
    process: {
      eyebrow: "Workflow",
      title: "Structured From Discovery Brief to Full Asset Handover.",
      hint: "Click any stage to inspect deliverables & timeline",
      stepBadge: "STAGE",
      prepHeading: "What You Need to Prepare",
      outputHeading: "Concrete Deliverables You Receive",
      activeLabel: "Currently viewing",
      detailLabel: "Stage details",
      nextStepLabel: "Next Stage",
      doneNote: "✓ 100% asset ownership handed over to you",
      startStep1Btn: "Start at Stage 01",
      steps: [
        {
          title: "Send Brief & Open Discovery",
          summary:
            "Share operational bottlenecks, margin leaks, or workflows to streamline via WhatsApp or a brief online/in-person session.",
          duration: "15–30 Mins (Free)",
          clientPrep:
            "Simply describe your current sales flow, sample receipt/menu, and which daily tasks consume the most time.",
          outputs: [
            "Rapid audit of margin leaks & operational friction points",
            "Lean system format recommendation without bloated features",
            "Clear one-time budget estimate & delivery timeline",
          ],
        },
        {
          title: "Blueprint & Transparent Quote",
          summary:
            "Receive a feature blueprint, UI preview, milestone schedule, and fixed one-time pricing upfront with zero hidden fees.",
          duration: "1–2 Business Days",
          clientPrep:
            "Review the concise scope document, confirm core features, and settle the 50% upfront deposit to kick off.",
          outputs: [
            "Scope of Work document & 100% IP/asset ownership terms",
            "Screen structure & role flow preview (Owner, Admin, Cashier)",
            "Clear milestone dates and transparent revision boundaries",
          ],
        },
        {
          title: "Modular Build & Live Staging Test",
          summary:
            "Your system is built modularly with a 24/7 live staging link so you and your staff can test on mobile and desktop.",
          duration: "5–14 Business Days",
          clientPrep:
            "Test the live staging URL on cashier phones/laptops, verify receipt & P&L layout, and share refinement notes.",
          outputs: [
            "24/7 live staging link throughout active development",
            "Full brand customization (logo, colors, 58mm receipt, store SOP)",
            "End-to-end validation of orders, COGS/PB1 math & AI responses",
          ],
        },
        {
          title: "Asset Handover & Team Onboarding",
          summary:
            "Deploy to your private cloud database, hand over full source code & docs, plus hands-on training for cashiers and admins.",
          duration: "1 Day Onboarding + Warranty",
          clientPrep:
            "Final 50% settlement after UAT sign-off, plus a 30-minute onboarding walkthrough with your staff.",
          outputs: [
            "Production deployment to your own private cloud & database",
            "Full repository source code, admin credentials & video/PDF guide",
            "Post-launch technical bug warranty for peace of mind",
          ],
        },
      ],
    },
    faq: [
      {
        question: "Is it truly a one-time payment with zero monthly software fees?",
        answer:
          "Yes, there is 0% recurring software license fee to Strata Labs. You pay once for development, and 100% of the code and database belong to your business. Standard SME traffic runs on free or low-cost cloud tiers under your own account. You only pay third parties if you want a custom domain (~Rp 200k/yr) or high-volume AI API usage.",
      },
      {
        question: "How is Strata Labs different from subscription POS apps like Majoo or Moka?",
        answer:
          "Subscription POS vendors charge Rp 249k–999k per outlet every month indefinitely (Rp 6–24M per outlet over 2 years with zero ownership) while locking you into fixed templates. Strata Labs builds around your exact SOPs with built-in 3-pillar SAK EMKM COGS, PB1 tax, and AI Copilot for a single one-time investment.",
      },
      {
        question: "How long does it take until the system is ready to go live?",
        answer:
          "Because Strata Labs builds on proven core architectures already running across 4 live systems, turnaround is much faster than traditional agencies: 1–2 weeks for Profit Dashboards, and 2–3 weeks for a full custom POS + Digital Menu ecosystem.",
      },
      {
        question: "Can features and financial reports be tailored to my company SOP?",
        answer:
          "100% yes. Before writing code, we map out your transaction flow, staff roles (Owner, Admin, Cashier/Kitchen), thermal receipt layout, and the exact P&L format you prefer reading daily.",
      },
      {
        question: "What bug warranty and post-handover support are included?",
        answer:
          "Every build includes a post-launch bug-fix warranty and onboarding documentation for your staff. When you later open new branches or need extra modules, we extend directly on top of the asset you already own.",
      },
    ],
    brief: {
      riskBadgeStrong: "Free open workflow discussion & simulation",
      riskBadgeRest:
        "before any deposit. You only proceed if the blueprint fits your business.",
      checkmarks: [
        "Direct founder reply within 24 hours",
        "Free open workflow discussion (online or in-person East Java)",
        "Clear feature blueprint & fixed quote with zero obligation",
      ],
      nameLabel: "Full Name",
      namePlaceholder: "e.g., Alex Wijaya",
      bizLabel: "Business Name / Industry",
      bizPlaceholder: "e.g., Kopi Nusantara / F&B",
      formatLabel: "System Format",
      budgetLabel: "Estimated Budget",
      notesLabel: "Briefly Describe Your Bottleneck or Goals",
      notesPlaceholder:
        "e.g., Looking to replace monthly POS fees with a one-time system featuring automated COGS & P&L for 2 outlets...",
      formatOptions: [
        "Profit Dashboard & Automated Reports",
        "Custom POS Cashier & Digital Menu",
        "Operational Business Web App",
        "Business Automation & AI Agents",
        "Not Sure Yet / Free Consultation",
      ],
    },
    ai: {
      closeBtn: "Close AI",
      statusOnline: "● Online 24/7 · Ask Before WhatsApp",
      bannerTitle: "Unsure which system fits your business?",
      bannerSub:
        "Chat with Strata AI Consultant (24/7) to check scope, savings, and system fit before messaging Thoriq directly.",
      bannerCta: "Ask AI Consultant Now",
      welcome:
        "Hi! I'm **Strata AI Consultant**. Before chatting directly with Thoriq, feel free to ask anything here: system recommendations for your industry, one-time vs Majoo/Moka comparison, budget ranges, or timelines.",
      quickHeading: "Quick Questions:",
      quickQuestions: [
        "I run a cafe/restaurant, which system fits best?",
        "How does one-time ownership compare vs Majoo / Moka?",
        "What are the estimated budget & timeline?",
        "Are cloud server & domain costs free?",
        "Can we meet in Malang / Surabaya or online?",
      ],
      waHandoff: "Continue This Chat on WhatsApp with Thoriq",
      copyToBrief: "Copy Chat to Brief Form",
      chatAttachedBadge: "AI chat summary attached",
      inputPlaceholder: "Ask about POS, COGS, budget, or custom SOP...",
    },
    enterpriseTrust: {
      eyebrow: "Data security & governance",
      title: "Verified encryption and full ownership with zero vendor lock-in",
      items: [
        {
          title: "HTTPS/TLS 1.3 & Hardened Headers",
          desc: "Every transaction, form, and API request runs encrypted in transit with strict security headers (CSP, HSTS preload, anti-clickjacking).",
        },
        {
          title: "100% Private Database Isolation",
          desc: "Your operational database runs inside your own private cloud account and is never pooled with other businesses.",
        },
        {
          title: "Full Source Code Ownership",
          desc: "The complete Git repository and clean architecture are transferred upon handover as permanent intellectual property for your company.",
        },
        {
          title: "Role-Based Access & Sandbox Isolation",
          desc: "Separate Owner, Admin, and Cashier permissions with staff authentication, plus public demos strictly isolated from production data.",
        },
      ],
    },
    footer: {
      studioTagline:
        "Founder-led studio engineering custom business systems, SAK EMKM profit dashboards, & practical AI with full ownership.",
      colSystems: "Live Systems",
      colStudio: "Studio & Model",
      colConnect: "Connect",
      openAiLink: "Ask Strata AI (24/7)",
      legalRight: "0% Monthly License · 100% Private Code & Database",
    },
    caseStudy: {
      backToWork: "Back to Live Work",
      openDemo: "Open Live Demo",
      problemEyebrow: "01 · Business Challenge",
      problemTitle: "Real-World Bottlenecks",
      solutionEyebrow: "02 · Engineered Solution",
      solutionTitle: "Architecture & Business Impact",
      featuresEyebrow: "System Capabilities",
      featuresTitle: "Core Production Features",
      prodEyebrow: "Public Sandbox vs Client Production",
      prodTitle: "Client Production Specifications",
      prodSub:
        "The live link above runs in safe sandbox mode so you can test freely. For your company deployment, the system is provisioned as a fully private asset:",
      ctaTitle: "Want a Similar System for Your Business?",
      ctaSub:
        "Share your workflow briefly. This system format will be pre-selected automatically in our WhatsApp brief form.",
      ctaPrimary: "Consult on This System",
      ctaSecondary: "Try Live Demo",
      exploreMore: "Explore Other Live Systems",
    },
  },

  ms: {
    hub: {
      enterStudioBtn: "Buka Laman Utama",
      sendBriefBtn: "Hantar Brief Projek",
      openDemoShort: "Buka Demo",
      caseStudyShort: "Kajian Kes",
      kpiSystems: "4 Sistem Live",
      kpiZeroRent: "0% Sewa Bulanan",
      kpiStandard: "100% Milik Klien",
      aiStripTitle: "Masih ragu memilih sistem yang sesuai?",
      aiStripSub: "Tanya bajet, ciri & perbandingan SaaS secara pantas 24/7.",
      aiStripBtn: "Tanya Strata AI",
      trustCaption: "100% Aset Milik Klien · Pangkalan Data Peribadi",
    },
    marquee: [
      "Piawaian Perakaunan SAK EMKM",
      "Laporan Untung Rugi PSAK 118 (2027)",
      "Pengasingan Cukai Restoran PB1 Automatik",
      "841+ Saham BEI · Zero-Fake-Data",
      "Pembayaran QRIS Dinamik",
      "Pencetak Resit Termal 58mm / 80mm",
      "Pembantu Menu AI & AI Copilot",
      "0% Sewa Bulanan · Beli Putus",
    ],
    showcase: {
      topBadge: "4 Demo Interaktif Sedia Diuji",
      openDemo: "Buka Demo Langsung",
      caseStudy: "Baca Kajian Kes",
      autoSlideActive: "Bertukar automatik setiap 5.5 saat",
      autoSlidePaused: "Slaid automatik dijeda",
      autoSlideHover: "Dijeda apabila kursor di atas kad",
      bottomTag: "0% Sewa Bulanan · Pangkalan Data Peribadi",
      stats: {
        marginlab: {
          stat1Label: "Contoh Kos / Hidangan",
          stat2Label: "Untung Bersih Online",
          stat2Text: "+Rp 15.470 Selamat",
        },
        equilens: {
          stat1Label: "Liputan Saham BEI",
          stat2Label: "Kedalaman Analitik",
          stat2Text: "30 Nisbah · Carta Live",
        },
        "menu-digital": {
          stat1Label: "Menu Sedia Diuji",
          stat2Label: "Integrasi POS",
          stat2Text: "QRIS & Segerak Langsung",
        },
        "kasir-pos": {
          stat1Label: "Jualan Simulasi",
          stat2Label: "Anggaran Untung Bersih",
          stat2Text: "+Rp 428.800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline:
          "Kalkulator Kos 3 Teras SAK EMKM, Simulasi Promo Penghantaran & AI Advisor",
        shortBenefit: "Simulasi Kos & Promo Percuma",
        highlightMetric: "Piawaian SAK EMKM • Mod Simulasi Selamat",
      },
      equilens: {
        tagline:
          "Terminal Analitik & Perbandingan 841+ Syarikat Bursa Efek Indonesia (IDX)",
        shortBenefit: "Terminal Analitik 841+ Saham IDX",
        highlightMetric: "841+ Saham IDX • 30 Indikator Fundamental",
      },
      "menu-digital": {
        tagline:
          "Katalog Pesanan Segera, QRIS Dinamik & Pembantu Menu AI untuk F&B",
        shortBenefit: "Simulasi Pesanan F&B & Pembantu AI",
        highlightMetric: "Mod Simulasi 24 Jam • QRIS & Pembantu AI",
      },
      "kasir-pos": {
        tagline:
          "Sistem POS Masa Nyata, Laporan Untung Rugi PSAK 118 & Ringkasan AI",
        shortBenefit: "Simulasi POS, PSAK 118 & AI Copilot",
        highlightMetric: "ServeCore Suite v4.2 • Mod Simulasi Selamat",
      },
    },
    pillars: {
      eyebrow: "Tiga Fokus · Satu Ekosistem",
      title: "Dibina dengan Logik Perniagaan, Bukan Sekadar Kod.",
      hint: "Klik kad untuk melihat butiran sistem",
      detailPrefix: "Butiran Teras",
      problemHeading: "Masalah Perniagaan yang Kami Selesaikan",
      deliverablesHeading: "Apa yang Anda Terima dalam Pelaksanaan",
      openDetail: "Lihat butiran",
      closeDetail: "Tutup butiran",
      discussBtn: "Bincang Teras Ini",
      items: [
        {
          summary:
            "Direka dengan logik kewangan sebenar termasuk pengiraan kos 3 teras, cukai restoran, dan aliran tunai yang jelas.",
          businessProblem:
            "Kebanyakan aplikasi hanya merekod jualan kasar sehingga pemilik terkejut apabila tunai susut akibat komisen aplikasi 20% dan subsidi diskaun.",
          deliverables: [
            "Pengiraan Kos Murni 3 Teras (Bahan Mentah, Overhed Berubah, Pembungkusan)",
            "Simulasi Harga Kedai vs Harga Dalam Talian + Hasil Bersih Promo",
            "Laporan Untung Rugi Automatik mengikut piawaian SAK EMKM & PSAK 118",
            "Pengasingan automatik cukai PB1 (10%) & amaran menu rugi",
          ],
          proofLabel: "Lihat Kajian Kes MarginLab",
        },
        {
          summary:
            "POS masa nyata, menu digital QRIS dan papan pemuka operasi yang selari dengan aliran kerja juruwang, dapur dan pemilik.",
          businessProblem:
            "Langganan POS bulanan menelan kos tinggi setiap cawangan setiap tahun tetapi masih kaku untuk SOP unik perniagaan anda.",
          deliverables: [
            "Menu Digital QRIS Dinamik yang terus masuk ke paparan dapur",
            "POS pantas dengan pintasan papan kekunci & pencetak termal 58mm",
            "Kawalan stok, pilihan tambahan dan akses berasingan (Pemilik/Admin/POS)",
            "Skim beli putus: 100% pangkalan data & kod menjadi aset anda",
          ],
          proofLabel: "Lihat Kajian Kes ServeCore POS",
        },
        {
          summary:
            "Kejuruteraan data berskala besar dan integrasi AI praktikal untuk mempercepat keputusan harian perniagaan anda.",
          businessProblem:
            "Data transaksi bertimbun tanpa dianalisis sementara staf penat menjawab soalan pelanggan yang sama setiap hari.",
          deliverables: [
            "Ringkasan Eksekutif AI: untung harian, menu terlaris & cadangan pakej",
            "Pembantu Menu AI 24/7 membantu pelanggan memilih & meningkatkan jualan",
            "Papan pemuka analitik masa nyata dengan pengesahan data ketat",
            "AI terikat pada SOP & katalog rasmi perniagaan anda",
          ],
          proofLabel: "Lihat Kajian Kes EquiLens",
        },
      ],
    },
    beam: {
      input1Eyebrow: "Input 01 · Pelanggan",
      input1Title: "Menu Digital AI & QRIS",
      input2Eyebrow: "Input 02 · Kos Resipi",
      input2Title: "MarginLab 3 Teras Kos",
      coreEyebrow: "Enjin Teras · Masa Nyata",
      coreSub: "Pangkalan Data Peribadi · 0% Sewa",
      output1Eyebrow: "Output 01 · Perakaunan",
      output1Title: "Untung Rugi PSAK 118 & PB1",
      output2Eyebrow: "Output 02 · Keputusan",
      output2Title: "AI Executive Copilot",
    },
    ownership: {
      tabStrata: "Strata Labs (1×)",
      tabSaas: "SaaS Langganan",
      saasPrice: "Rp 249rb–999rb / cawangan / bulan selamanya",
      saasSubnote: "(Mencecah Rp 6–24 Jt / cawangan dalam 2 tahun tanpa hak milik)",
      saasBullets: [
        "Yuran sewa berterusan bagi setiap cawangan & peranti",
        "Ciri kaku mengikut templat tetap pembekal",
        "Data operasi terkunci di platform pihak ketiga",
        "Tiada pengiraan kos 3 teras atau AI khas",
      ],
      strataBullets: [
        "100% kod sumber & pangkalan data peribadi milik anda",
        "Aliran kerja & laporan PSAK 118 / PB1 ikut SOP perniagaan",
        "Terintegrasi kalkulator kos & AI Copilot sedia guna",
        "Bebas caj setiap cawangan apabila bisnes berkembang",
      ],
    },
    calculator: {
      eyebrow: "Kalkulator Penjimatan · Beli Putus vs SaaS",
      title: "Kira Berapa Sewa Perisian Bulanan yang Boleh Anda Jimat.",
      sub: "Laras bilangan cawangan dan tempoh operasi untuk membandingkan kos langganan POS dengan skim beli putus Strata Labs.",
      tierPro: "Pakej Pro",
      tierPrime: "Pakej Prime / Enterprise",
      outletsLabel: "Bilangan Cawangan",
      outletUnit: "Cawangan",
      yearsLabel: "Tempoh Penggunaan",
      yearUnit: "Thn",
      monthUnit: "Bln",
      refSaasLabel: "Rujukan Langganan SaaS",
      onetimeBuildLabel: "Ilustrasi Pelaburan 1× Strata Labs",
      totalSaasLabel: "Jumlah Sewa SaaS",
      breakEvenLabel: "Anggaran Pulang Modal",
      netSavingsLabel: "Potensi Penjimatan Bersih",
      netSavingsSub:
        "Ditambah 100% pemilikan kod sumber & pangkalan data peribadi selamanya.",
      footnote: "Angka ilustrasi; sebut harga akhir mengikut skop SOP.",
      cta: "Kira Skim untuk Perniagaan Saya",
    },
    formats: [
      {
        title: "Papan Pemuka Untung & Laporan Automatik",
        duration: "Angg. 1–2 minggu",
        description:
          "Pantau kos 3 teras, simulasi promo, margin bersih dan rekod jualan harian secara automatik tanpa hamparan manual.",
      },
      {
        title: "Sistem POS & Menu Digital Khas",
        duration: "Angg. 2–3 minggu",
        description:
          "Khas untuk kafe, restoran dan runcit yang mahu transaksi masa nyata, QRIS dinamik dan laporan untung rugi tanpa sewa bulanan.",
      },
      {
        title: "Aplikasi Web Operasi Perniagaan",
        duration: "Angg. 2–4 minggu",
        description:
          "Pengurusan tempahan, stok bahan mentah, portal pelanggan atau CRM ringan yang dibina mengikut SOP unik syarikat anda.",
      },
      {
        title: "Automasi & Ejen AI Perniagaan",
        duration: "Skop Khas",
        description:
          "Ejen Jualan & Khidmat Pelanggan AI 24/7, Automated Content Factory (Reels/Carousel), pembantu menu AI, dan ringkasan kewangan harian berasaskan data rasmi anda.",
      },
    ],
    process: {
      eyebrow: "Aliran Kerja",
      title: "Tersusun dari Ringkasan Projek hingga Serah Terima Aset.",
      hint: "Klik setiap tahap untuk melihat butiran & hasil",
      stepBadge: "TAHAP",
      prepHeading: "Apa yang Perlu Anda Sediakan",
      outputHeading: "Hasil Konkrit yang Anda Terima",
      activeLabel: "Sedang dipaparkan",
      detailLabel: "Butiran tahap",
      nextStepLabel: "Lihat Tahap Seterusnya",
      doneNote: "✓ Aset 100% menjadi milik perniagaan anda",
      startStep1Btn: "Mula dari Tahap 01",
      steps: [
        {
          title: "Hantar Brief & Sesi Perbincangan",
          summary:
            "Kongsikan kekangan operasi, kebocoran margin atau aliran kerja melalui WhatsApp atau panggilan singkat.",
          duration: "15–30 Minit (Percuma)",
          clientPrep:
            "Ceritakan aliran jualan semasa, contoh resit/menu dan tugas harian yang paling memakan masa.",
          outputs: [
            "Audit pantas titik kebocoran margin & halangan operasi",
            "Cadangan format sistem paling cekap tanpa ciri membazir",
            "Anggaran kos beli putus & tempoh siap yang jelas",
          ],
        },
        {
          title: "Pelan & Sebut Harga Telus",
          summary:
            "Terima pelan ciri, pratonton paparan, jadual kerja dan kos beli putus yang telus di awal tanpa caj tersembunyi.",
          duration: "1–2 Hari Bekerja",
          clientPrep:
            "Semak dokumen skop ringkas, sahkan ciri teras dan bayaran deposit 50% untuk memulakan pembangunan.",
          outputs: [
            "Dokumen Skop Kerja & jaminan hak milik aset 100%",
            "Pratonton struktur skrin & peranan staf (Pemilik, Admin, POS)",
            "Jadual pencapaian jelas dan had semakan yang telus",
          ],
        },
        {
          title: "Pembangunan & Ujian Langsung",
          summary:
            "Sistem dibina secara modular dengan pautan staging langsung yang boleh diuji di telefon dan komputer.",
          duration: "5–14 Hari Bekerja",
          clientPrep:
            "Uji pautan staging pada telefon/komputer kedai, semak format resit & laporan, lalu beri maklum balas.",
          outputs: [
            "Pautan staging langsung 24 jam sepanjang pembangunan",
            "Penyesuaian jenama (logo, warna, resit termal, SOP kedai)",
            "Pengujian transaksi, pengiraan kos/cukai & respons AI",
          ],
        },
        {
          title: "Serah Terima Aset & Panduan Pasukan",
          summary:
            "Pelancaran ke pangkalan data peribadi anda, penyerahan kod sumber & sesi panduan agar staf terus mahir.",
          duration: "1 Hari Panduan + Jaminan",
          clientPrep:
            "Baki 50% selepas sistem diluluskan siap guna, dan sesi taklimat 30 minit bersama pasukan anda.",
          outputs: [
            "Pelancaran penuh ke akaun awan & pangkalan data peribadi anda",
            "Penyerahan penuh kod sumber, akses admin & panduan video/PDF",
            "Jaminan pembaikan pepijat teknikal selepas pelancaran",
          ],
        },
      ],
    },
    faq: [
      {
        question: "Adakah benar skim beli putus tanpa yuran langganan bulanan?",
        answer:
          "Benar, 0% yuran lesen perisian kepada Strata Labs. Anda hanya bayar sekali dan semua kod serta pangkalan data menjadi milik penuh perniagaan anda.",
      },
      {
        question: "Apakah bezanya dengan aplikasi POS langganan seperti Majoo atau Moka?",
        answer:
          "POS langganan mengenakan caj setiap cawangan setiap bulan tanpa hak milik. Strata Labs membina sistem mengikut SOP anda dengan pengiraan kos 3 teras dan AI Copilot melalui bayaran sekali sahaja.",
      },
      {
        question: "Berapa lama masa pembangunan sehingga siap digunakan?",
        answer:
          "1–2 minggu untuk Papan Pemuka Untung dan 2–3 minggu untuk ekosistem POS + Menu Digital Khas kerana kami sudah mempunyai seni bina teras yang teruji.",
      },
      {
        question: "Bolehkah ciri dan laporan disesuaikan dengan SOP perniagaan saya?",
        answer:
          "100% boleh. Aliran pesanan, peranan staf, format resit termal dan laporan untung rugi direka mengikut cara kerja pasukan anda.",
      },
      {
        question: "Bagaimana jaminan pembaikan pepijat dan sokongan selepas serahan?",
        answer:
          "Setiap projek disertakan jaminan pembaikan pepijat teknikal dan panduan staf. Modul tambahan boleh dibina terus di atas aset milik anda pada bila-bila masa.",
      },
    ],
    brief: {
      riskBadgeStrong: "Perbincangan aliran & simulasi percuma",
      riskBadgeRest:
        "sebelum sebarang deposit. Anda hanya teruskan jika pelannya benar-benar sesuai.",
      checkmarks: [
        "Maklum balas terus Pengasas dalam 24 jam",
        "Sesi perbincangan & audit aliran kerja percuma",
        "Pelan ciri & anggaran telus tanpa komitmen awal",
      ],
      nameLabel: "Nama Penuh",
      namePlaceholder: "Contoh: Ahmad Faris",
      bizLabel: "Nama Perniagaan / Bidang",
      bizPlaceholder: "Contoh: Kafe Kopi / F&B",
      formatLabel: "Format Sistem",
      budgetLabel: "Anggaran Bajet",
      notesLabel: "Ceritakan Ringkas Keperluan Perniagaan Anda",
      notesPlaceholder:
        "Contoh: Ingin tukar POS bulanan kepada sistem beli putus dengan laporan kos & untung automatik...",
      formatOptions: [
        "Papan Pemuka Untung & Laporan Automatik",
        "Sistem POS & Menu Digital Khas",
        "Aplikasi Web Operasi Perniagaan",
        "Automasi & Ejen AI Perniagaan",
        "Belum Pasti / Runding Dahulu",
      ],
    },
    ai: {
      closeBtn: "Tutup AI",
      statusOnline: "● Dalam Talian 24/7 · Tanya Sebelum WA",
      bannerTitle: "Masih ragu memilih sistem yang sesuai?",
      bannerSub:
        "Tanya Strata AI Consultant (24/7) untuk menyemak anggaran & kesesuaian sistem sebelum berhubung terus dengan Thoriq.",
      bannerCta: "Tanya AI Consultant Sekarang",
      welcome:
        "Hai! Saya **Strata AI Consultant**. Sebelum berbual terus dengan Thoriq, tanya apa sahaja di sini tentang cadangan sistem, perbandingan beli putus vs SaaS, anggaran bajet, atau tempoh siap.",
      quickHeading: "Soalan Pantas:",
      quickQuestions: [
        "Saya ada kafe/restoran, sistem apa paling sesuai?",
        "Apa beza beli putus vs Majoo / Moka?",
        "Anggaran bajet & tempoh siap?",
        "Adakah kos pelayan & domain percuma?",
        "Boleh berjumpa di Malang / Surabaya atau dalam talian?",
      ],
      waHandoff: "Teruskan Perbualan Ini ke WhatsApp Thoriq",
      copyToBrief: "Salin Perbualan ke Borang Brief",
      chatAttachedBadge: "Ringkasan perbualan AI dilampirkan",
      inputPlaceholder: "Tanya tentang POS, kos, bajet atau SOP...",
    },
    enterpriseTrust: {
      eyebrow: "Jaminan Keselamatan & Pemilikan Enterprise",
      title: "Dibina Sebagai Aset Syarikat, Tanpa Ikatan Pembekal.",
      items: [
        {
          title: "Penyulitan TLS & Pangkalan Data Peribadi",
          desc: "Setiap transaksi beroperasi melalui HTTPS/TLS ke pangkalan data peribadi anda tanpa bercampur dengan syarikat lain.",
        },
        {
          title: "100% Hak Milik Kod Sumber",
          desc: "Repositori Git penuh diserahkan selepas selesai; aset digital kekal milik penuh perniagaan anda.",
        },
        {
          title: "Tiada Ikatan Pembekal",
          desc: "Tiada caj bulanan per cawangan dan mudah dikembangkan pada bila-bila masa.",
        },
        {
          title: "Jaminan Pepijat & Panduan Staf",
          desc: "Termasuk jaminan pembaikan pepijat teknikal dan sesi latihan supaya pasukan anda terus lancar.",
        },
      ],
    },
    footer: {
      studioTagline:
        "Studio pembangunan sistem perniagaan, papan pemuka untung & AI khas dengan pemilikan penuh.",
      colSystems: "Sistem Live",
      colStudio: "Studio & Skim",
      colConnect: "Hubungi",
      openAiLink: "Tanya Strata AI (24/7)",
      legalRight: "0% Sewa Perisian · 100% Kod & Pangkalan Data Peribadi",
    },
    caseStudy: {
      backToWork: "Kembali ke Karya Live",
      openDemo: "Buka Demo Langsung",
      problemEyebrow: "01 · Masalah Perniagaan",
      problemTitle: "Cabaran di Lapangan",
      solutionEyebrow: "02 · Penyelesaian Dibina",
      solutionTitle: "Seni Bina & Impak Sistem",
      featuresEyebrow: "Keupayaan Sistem",
      featuresTitle: "Ciri Utama yang Beroperasi",
      prodEyebrow: "Ketelusan Demo Awam vs Versi Produksi",
      prodTitle: "Spesifikasi Versi Produksi Klien",
      prodSub:
        "Pautan di atas adalah mod simulasi selamat. Untuk pelaksanaan perniagaan anda, sistem dibina sebagai aset peribadi penuh:",
      ctaTitle: "Ingin Sistem Serupa untuk Perniagaan Anda?",
      ctaSub:
        "Bincangkan keperluan anda secara ringkas. Format projek akan dipilih automatik dalam borang WhatsApp kami.",
      ctaPrimary: "Runding Sistem Ini",
      ctaSecondary: "Cuba Demo Langsung",
      exploreMore: "Terokai Karya Live Lain",
    },
  },

  es: {
    hub: {
      enterStudioBtn: "Ir al Estudio Principal",
      sendBriefBtn: "Enviar Brief del Proyecto",
      openDemoShort: "Abrir Demo",
      caseStudyShort: "Ver Caso",
      kpiSystems: "4 Sistemas Live",
      kpiZeroRent: "0% Renta Mensual",
      kpiStandard: "100% Propiedad Total",
      aiStripTitle: "¿Dudas sobre qué sistema encaja mejor?",
      aiStripSub: "Consulta alcance, precios y ahorro vs SaaS al instante 24/7.",
      aiStripBtn: "Preguntar a IA",
      trustCaption: "100% Activo Propio · Base de Datos Privada",
    },
    marquee: [
      "Estándar Contable SAK EMKM",
      "Reportes de Utilidad PSAK 118 (2027)",
      "Cálculo Automático de Impuesto PB1",
      "841+ Acciones IDX · Zero-Fake-Data",
      "Pagos Instantáneos QRIS Dinámico",
      "Impresión Térmica de Tickets 58mm / 80mm",
      "Asistente de Menú IA y AI Copilot",
      "0% Renta Mensual · Pago Único",
    ],
    showcase: {
      topBadge: "4 Demos Interactivos Listos",
      openDemo: "Abrir Demo en Vivo",
      caseStudy: "Leer Caso de Estudio",
      autoSlideActive: "Cambia automáticamente cada 5,5 s",
      autoSlidePaused: "Cambio automático en pausa",
      autoSlideHover: "En pausa al pasar el cursor",
      bottomTag: "0% Renta Mensual · Base de Datos Privada",
      stats: {
        marginlab: {
          stat1Label: "Costo Ejemplo / Porción",
          stat2Label: "Utilidad Neta Online",
          stat2Text: "+Rp 15.470 Seguro",
        },
        equilens: {
          stat1Label: "Cobertura IDX",
          stat2Label: "Profundidad Analítica",
          stat2Text: "30 Ratios · Gráfico Live",
        },
        "menu-digital": {
          stat1Label: "Menús de Prueba",
          stat2Label: "Integración POS",
          stat2Text: "QRIS y Sincro en Vivo",
        },
        "kasir-pos": {
          stat1Label: "Ingresos Simulados",
          stat2Label: "Utilidad Neta Estimada",
          stat2Text: "+Rp 428.800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline:
          "Calculadora de Costos en 3 Pilares, Simulador de Promos Delivery y Asesor IA",
        shortBenefit: "Simulador Gratis de Costos y Promos",
        highlightMetric: "Estándar SAK EMKM • Sandbox Seguro",
      },
      equilens: {
        tagline:
          "Terminal Analítica y Comparación de 841+ Emisoras de la Bolsa IDX",
        shortBenefit: "Terminal Analítica 841+ Acciones IDX",
        highlightMetric: "841+ Emisoras IDX • 30 Métricas Fundamentales",
      },
      "menu-digital": {
        tagline:
          "Catálogo de Pedidos Instantáneos, QRIS Dinámico y Asistente de Menú IA",
        shortBenefit: "Simulador de Pedidos F&B e IA",
        highlightMetric: "Sandbox 24/7 • QRIS y Asistente IA",
      },
      "kasir-pos": {
        tagline:
          "POS en Tiempo Real, Reportes PSAK 118 y Resumen Ejecutivo con IA",
        shortBenefit: "Simulador POS, PSAK 118 e IA",
        highlightMetric: "ServeCore Suite v4.2 • Sandbox Seguro",
      },
    },
    pillars: {
      eyebrow: "Tres Pilares · Un Ecosistema",
      title: "Diseñado con Lógica Financiera, No Solo Código.",
      hint: "Haz clic en una tarjeta para ver detalles",
      detailPrefix: "Detalle del Pilar",
      problemHeading: "El Problema de Negocio que Resolvemos",
      deliverablesHeading: "Lo que Recibes en Producción",
      openDetail: "Ver detalles",
      closeDetail: "Ocultar detalles",
      discussBtn: "Hablar de Este Pilar",
      items: [
        {
          summary:
            "Construido con verdadera lógica financiera: costos en 3 pilares, impuestos y flujo de caja real, no solo interfaces bonitas.",
          businessProblem:
            "Muchas apps solo registran ventas brutas y el dueño descubre tarde que las comisiones del 20% y descuentos consumieron toda la utilidad.",
          deliverables: [
            "Motor de Costos en 3 Pilares (Insumos, Gastos Variables, Empaque)",
            "Simulador de precios en tienda vs apps de delivery con pago neto real",
            "Estado de resultados automático bajo estándar SAK EMKM y PSAK 118",
            "Separación automática de impuestos PB1 (10%) y alertas de margen negativo",
          ],
          proofLabel: "Ver Caso MarginLab",
        },
        {
          summary:
            "POS en tiempo real, menú digital QRIS y paneles operativos integrados directamente con caja, cocina y dirección.",
          businessProblem:
            "Las suscripciones de POS drenan presupuesto por cada sucursal cada año sin adaptarse a tus procesos reales.",
          deliverables: [
            "Menú Digital QRIS conectado al instante con la cola de cocina",
            "Caja POS veloz con atajos de teclado e impresión térmica 58mm",
            "Control de stock, extras y roles separados (Dueño/Admin/Caja)",
            "Pago único: 100% código fuente y base de datos propios",
          ],
          proofLabel: "Ver Caso ServeCore POS",
        },
        {
          summary:
            "Ingeniería de datos a escala e IA práctica (Asistente de Menú y AI Copilot) para acelerar decisiones diarias.",
          businessProblem:
            "Los datos se acumulan en hojas de cálculo que nadie analiza mientras el equipo responde las mismas dudas cada día.",
          deliverables: [
            "Resumen Ejecutivo IA: utilidades diarias, top ventas y combos sugeridos",
            "Asistente de Menú IA 24/7 para recomendar platillos y elevar el ticket",
            "Dashboards analíticos multifuente en tiempo real con validación estricta",
            "IA anclada a tu catálogo y SOP oficial (cero alucinaciones)",
          ],
          proofLabel: "Ver Caso EquiLens",
        },
      ],
    },
    beam: {
      input1Eyebrow: "Entrada 01 · Cliente",
      input1Title: "Menú Digital IA y QRIS",
      input2Eyebrow: "Entrada 02 · Costos",
      input2Title: "MarginLab 3 Pilares",
      coreEyebrow: "Motor Central · Tiempo Real",
      coreSub: "BD Privada · 0% Renta Mensual",
      output1Eyebrow: "Salida 01 · Contabilidad",
      output1Title: "Utilidad PSAK 118 y PB1",
      output2Eyebrow: "Salida 02 · Decisiones",
      output2Title: "AI Executive Copilot",
    },
    ownership: {
      tabStrata: "Strata Labs (1×)",
      tabSaas: "SaaS Mensual",
      saasPrice: "Rp 249k–999k / sucursal / mes para siempre",
      saasSubnote: "(Suma Rp 6–24M / sucursal en 2 años sin ser dueño de nada)",
      saasBullets: [
        "Renta mensual recurrente por cada sucursal y equipo",
        "Funciones rígidas atadas a plantillas del proveedor",
        "Datos operativos encerrados en plataformas de terceros",
        "Sin motor de costos en 3 pilares ni IA personalizada",
      ],
      strataBullets: [
        "100% código fuente y base de datos privada de tu empresa",
        "Flujos y reportes financieros adaptados a tu SOP real",
        "Costeo SAK EMKM y AI Copilot integrados desde el día 1",
        "Sin costos extra por sucursal al expandir tu negocio",
      ],
    },
    calculator: {
      eyebrow: "Calculadora de Ahorro · Pago Único vs SaaS",
      title: "Calcula Cuánto Ahorras al Dejar de Alquilar Software.",
      sub: "Ajusta sucursales y años de uso para comparar la renta acumulada de un POS SaaS frente al pago único de Strata Labs.",
      tierPro: "Plan Pro",
      tierPrime: "Plan Prime / Enterprise",
      outletsLabel: "Número de Sucursales",
      outletUnit: "Sucursales",
      yearsLabel: "Horizonte de Uso",
      yearUnit: "Años",
      monthUnit: "Meses",
      refSaasLabel: "Suscripción SaaS Referencial",
      onetimeBuildLabel: "Inversión Ilustrativa 1× Strata Labs",
      totalSaasLabel: "Renta SaaS Total",
      breakEvenLabel: "Retorno Estimado",
      netSavingsLabel: "Ahorro Neto Estimado",
      netSavingsSub:
        "Más 100% propiedad permanente del código y base de datos privada.",
      footnote: "Cifra ilustrativa; el presupuesto final depende del alcance.",
      cta: "Cotizar para Mi Negocio",
    },
    formats: [
      {
        title: "Dashboard de Utilidad y Reportes",
        duration: "Est. 1–2 semanas",
        description:
          "Controla costos en 3 pilares, simulaciones de promos, margen neto y cierres diarios sin depender de decenas de hojas de cálculo.",
      },
      {
        title: "POS y Menú Digital a Medida",
        duration: "Est. 2–3 semanas",
        description:
          "Para cafés, restaurantes y retail que buscan POS en vivo, QRIS dinámico y reportes PSAK 118 sin rentas por sucursal.",
      },
      {
        title: "Web App Operativa de Negocio",
        duration: "Est. 2–4 semanas",
        description:
          "Control de pedidos, inventario de insumos, portales de clientes o CRM ligero diseñado alrededor de tus procesos.",
      },
      {
        title: "Automatización y Agentes IA",
        duration: "Alcance a Medida",
        description:
          "Agentes IA de ventas y soporte 24/7, fábrica automática de contenido (Reels y Carruseles), asistentes de menú y resúmenes ejecutivos diarios.",
      },
    ],
    process: {
      eyebrow: "Proceso",
      title: "Estructurado Desde el Brief Hasta la Entrega del Activo.",
      hint: "Haz clic en cada fase para ver entregables",
      stepBadge: "FASE",
      prepHeading: "Qué Necesitas Preparar",
      outputHeading: "Entregables Concretos que Recibes",
      activeLabel: "Viendo ahora",
      detailLabel: "Ver fase",
      nextStepLabel: "Siguiente Fase",
      doneNote: "✓ 100% propiedad entregada a tu empresa",
      startStep1Btn: "Empezar en Fase 01",
      steps: [
        {
          title: "Brief y Conversación Gratis",
          summary:
            "Comparte tus cuellos de botella, fugas de margen o flujos por WhatsApp o una breve videollamada.",
          duration: "15–30 Min (Gratis)",
          clientPrep:
            "Cuéntanos tu flujo actual de ventas, muestra un ticket/menú y señala lo que más tiempo consume cada día.",
          outputs: [
            "Auditoría rápida de fugas de margen y fricción operativa",
            "Recomendación del formato ideal sin funciones innecesarias",
            "Estimación clara de inversión única y plazo de entrega",
          ],
        },
        {
          title: "Blueprint y Presupuesto Transparente",
          summary:
            "Recibes el plano de funciones, vista previa, cronograma y precio único cerrado sin costos ocultos.",
          duration: "1–2 Días Hábiles",
          clientPrep:
            "Revisa el documento de alcance, aprueba los módulos clave y realiza el anticipo del 50% para iniciar.",
          outputs: [
            "Documento de alcance y cláusula de 100% propiedad",
            "Estructura de pantallas y roles (Dueño, Admin, Caja)",
            "Fechas de hitos y política clara de revisiones",
          ],
        },
        {
          title: "Desarrollo y Pruebas en Vivo",
          summary:
            "Construimos el sistema de forma modular con enlace staging 24/7 para probar en móvil y escritorio.",
          duration: "5–14 Días Hábiles",
          clientPrep:
            "Prueba el enlace staging con tu equipo, revisa tickets y reportes y envíanos ajustes finales.",
          outputs: [
            "Enlace staging activo 24/7 durante toda la construcción",
            "Personalización total de marca, ticket térmico 58mm y SOP",
            "Validación completa de cálculos de costos, impuestos e IA",
          ],
        },
        {
          title: "Entrega del Activo y Capacitación",
          summary:
            "Despliegue en tu nube privada, entrega de código fuente y sesión de inducción para tu equipo.",
          duration: "1 Día Inducción + Garantía",
          clientPrep:
            "Liquidación del 50% restante tras tu aprobación y 30 minutos de capacitación con tu personal.",
          outputs: [
            "Despliegue en tu propia cuenta cloud y base de datos privada",
            "Entrega de código fuente, accesos admin y guía en video/PDF",
            "Garantía técnica post-lanzamiento para operar tranquilo",
          ],
        },
      ],
    },
    faq: [
      {
        question: "¿Realmente es pago único sin cuotas mensuales de software?",
        answer:
          "Sí, 0% renta o licencia mensual para Strata Labs. Pagas una sola vez por el desarrollo y el código y base de datos son 100% tuyos.",
      },
      {
        question: "¿En qué se diferencia de apps POS por suscripción como Majoo o Moka?",
        answer:
          "Los SaaS cobran cada mes por sucursal indefinidamente con plantillas rígidas. Strata Labs construye a la medida de tu SOP con costos SAK EMKM y AI Copilot en un solo pago.",
      },
      {
        question: "¿Cuánto tarda en estar listo el sistema?",
        answer:
          "1–2 semanas para Dashboards de Utilidad y 2–3 semanas para un ecosistema POS + Menú Digital a medida, gracias a nuestra arquitectura probada.",
      },
      {
        question: "¿Se pueden adaptar las funciones y reportes a mi SOP?",
        answer:
          "100% adaptable. Mapeamos tu flujo, roles de personal, formato de ticket térmico y reportes antes de construir.",
      },
      {
        question: "¿Qué garantía y soporte incluyen después de la entrega?",
        answer:
          "Cada proyecto incluye garantía de corrección de errores técnicos y capacitación. Además puedes añadir módulos cuando crezcas.",
      },
    ],
    brief: {
      riskBadgeStrong: "Conversación y simulación gratuita sin límite",
      riskBadgeRest:
        "antes de cualquier anticipo. Solo avanzas si el plan encaja con tu negocio.",
      checkmarks: [
        "Respuesta directa del fundador en menos de 24 h",
        "Sesión abierta y gratuita de diagnóstico de flujos",
        "Blueprint y presupuesto fijo sin compromiso inicial",
      ],
      nameLabel: "Nombre Completo",
      namePlaceholder: "Ej.: Carlos Mendoza",
      bizLabel: "Nombre del Negocio / Rubro",
      bizPlaceholder: "Ej.: Café Central / Gastronomía",
      formatLabel: "Formato de Sistema",
      budgetLabel: "Presupuesto Estimado",
      notesLabel: "Cuéntanos Brevemente tu Necesidad",
      notesPlaceholder:
        "Ej.: Quiero reemplazar mi POS mensual por un sistema propio con cálculo de costos y utilidad para 2 locales...",
      formatOptions: [
        "Dashboard de Utilidad y Reportes",
        "POS y Menú Digital a Medida",
        "Web App Operativa de Negocio",
        "Automatización y Agentes IA",
        "Aún no estoy seguro / Consultar",
      ],
    },
    ai: {
      closeBtn: "Cerrar IA",
      statusOnline: "● En Línea 24/7 · Pregunta Antes de WA",
      bannerTitle: "¿No sabes qué sistema encaja mejor?",
      bannerSub:
        "Consulta gratis con Strata AI Consultant (24/7) para revisar estimaciones y alcance antes de escribir a Thoriq.",
      bannerCta: "Preguntar a la IA Ahora",
      welcome:
        "¡Hola! Soy **Strata AI Consultant**. Antes de escribir a Thoriq, pregúntame lo que necesites: sistema ideal para tu negocio, comparación vs SaaS, presupuestos o tiempos.",
      quickHeading: "Preguntas Rápidas:",
      quickQuestions: [
        "Tengo un café/restaurante, ¿qué sistema recomiendas?",
        "¿Cuál es la diferencia vs Majoo / Moka?",
        "¿Presupuesto estimado y tiempo de entrega?",
        "¿El servidor y dominio tienen costo?",
        "¿Podemos reunirnos en línea o presencial?",
      ],
      waHandoff: "Continuar Esta Charla por WhatsApp con Thoriq",
      copyToBrief: "Copiar Chat al Formulario Brief",
      chatAttachedBadge: "Resumen del chat IA adjunto",
      inputPlaceholder: "Pregunta sobre POS, costos, presupuesto o SOP...",
    },
    enterpriseTrust: {
      eyebrow: "Garantía de Seguridad y Propiedad Enterprise",
      title: "Diseñado Como Activo Corporativo, Sin Ataduras de Proveedor.",
      items: [
        {
          title: "Cifrado TLS y BD Privada",
          desc: "Cada transacción y reporte viaja cifrado por HTTPS/TLS hacia tu propia base de datos privada.",
        },
        {
          title: "100% Propiedad del Código Fuente",
          desc: "Entregamos el repositorio Git completo al cierre; propiedad intelectual permanente para tu empresa.",
        },
        {
          title: "Cero Vendor Lock-In",
          desc: "Sin rentas mensuales por sucursal y listo para evolucionar con tu equipo cuando crezcas.",
        },
        {
          title: "Garantía Técnica y Capacitación",
          desc: "Incluye garantía de corrección de errores post-lanzamiento y sesión de inducción para tu personal.",
        },
      ],
    },
    footer: {
      studioTagline:
        "Estudio independiente de sistemas de negocio, analítica de márgenes e IA a medida con propiedad total.",
      colSystems: "Sistemas Live",
      colStudio: "Estudio y Modelo",
      colConnect: "Contacto",
      openAiLink: "Preguntar a Strata AI",
      legalRight: "0% Renta Mensual · 100% Código y BD Privada",
    },
    caseStudy: {
      backToWork: "Volver a Proyectos",
      openDemo: "Abrir Demo en Vivo",
      problemEyebrow: "01 · Problema de Negocio",
      problemTitle: "Retos Operativos Reales",
      solutionEyebrow: "02 · Solución Construida",
      solutionTitle: "Arquitectura e Impacto",
      featuresEyebrow: "Capacidades del Sistema",
      featuresTitle: "Funciones Principales en Vivo",
      prodEyebrow: "Demo Público vs Producción Privada",
      prodTitle: "Especificaciones de Producción",
      prodSub:
        "El enlace superior funciona en modo simulación seguro. Para tu empresa, el sistema se despliega como activo 100% privado:",
      ctaTitle: "¿Quieres un Sistema Similar para tu Negocio?",
      ctaSub:
        "Cuéntanos tu flujo brevemente. Este formato se seleccionará automáticamente en nuestro formulario de WhatsApp.",
      ctaPrimary: "Consultar Este Sistema",
      ctaSecondary: "Probar Demo en Vivo",
      exploreMore: "Explorar Otros Sistemas",
    },
  },
};
