import type { LocaleCode } from "@/lib/i18n";

export interface GroundedAiReply {
  text: string;
  recommendedFormat?: string;
  demoLink?: { label: string; href: string };
}

type ReplyTopic =
  | "founder"
  | "process"
  | "security"
  | "fnb"
  | "saas"
  | "hpp"
  | "budget"
  | "server"
  | "data"
  | "default";

function detectTopic(input: string): ReplyTopic {
  const q = input.toLowerCase();

  if (
    q.includes("owner") ||
    q.includes("founder") ||
    q.includes("thoriq") ||
    q.includes("siapa") ||
    q.includes("pemilik") ||
    q.includes("pembuat") ||
    q.includes("who built") ||
    q.includes("who is") ||
    q.includes("creator") ||
    q.includes("lokasi") ||
    q.includes("malang") ||
    q.includes("surabaya") ||
    q.includes("alamat") ||
    q.includes("location") ||
    q.includes("创始人") ||
    q.includes("是谁") ||
    q.includes("オーナー") ||
    q.includes("創業者") ||
    q.includes("代表") ||
    q.includes("창업자") ||
    q.includes("대표") ||
    q.includes("المؤسس") ||
    q.includes("المالك") ||
    q.includes("fundador")
  ) {
    return "founder";
  }

  if (
    q.includes("cara estimasi") ||
    q.includes("cara kerja") ||
    q.includes("cara pesan") ||
    q.includes("cara order") ||
    q.includes("alur") ||
    q.includes("proses") ||
    q.includes("tahap") ||
    q.includes("berapa lama") ||
    q.includes("workflow") ||
    q.includes("how does") ||
    q.includes("how to") ||
    q.includes("process") ||
    q.includes("step") ||
    q.includes("流程") ||
    q.includes("手順") ||
    q.includes("진행") ||
    q.includes("آلية") ||
    q.includes("proceso")
  ) {
    return "process";
  }

  if (
    q.includes("aman") ||
    q.includes("keamanan") ||
    q.includes("privasi") ||
    q.includes("enkripsi") ||
    q.includes("database") ||
    q.includes("source code") ||
    q.includes("kode sumber") ||
    q.includes("security") ||
    q.includes("safe") ||
    q.includes("privacy") ||
    q.includes("encryption") ||
    q.includes("sandbox") ||
    q.includes("安全") ||
    q.includes("セキュリティ") ||
    q.includes("보안") ||
    q.includes("أمان") ||
    q.includes("seguridad")
  ) {
    return "security";
  }

  if (
    q.includes("kafe") ||
    q.includes("cafe") ||
    q.includes("resto") ||
    q.includes("restaurant") ||
    q.includes("kuliner") ||
    q.includes("f&b") ||
    q.includes("kasir") ||
    q.includes("pos") ||
    q.includes("menu") ||
    q.includes("咖啡") ||
    q.includes("餐厅") ||
    q.includes("カフェ") ||
    q.includes("飲食") ||
    q.includes("카페") ||
    q.includes("레스토랑") ||
    q.includes("مقهى") ||
    q.includes("مطعم") ||
    q.includes("café") ||
    q.includes("restaurante")
  ) {
    return "fnb";
  }

  if (
    q.includes("majoo") ||
    q.includes("moka") ||
    q.includes("olsera") ||
    q.includes("saas") ||
    q.includes("beda") ||
    q.includes("beza") ||
    q.includes("difference") ||
    q.includes("diferencia") ||
    q.includes("sewa") ||
    q.includes("langganan") ||
    q.includes("区别") ||
    q.includes("違い") ||
    q.includes("차이") ||
    q.includes("الفرق")
  ) {
    return "saas";
  }

  if (
    q.includes("hpp") ||
    q.includes("cogs") ||
    q.includes("margin") ||
    q.includes("promo") ||
    q.includes("gofood") ||
    q.includes("grabfood") ||
    q.includes("shopeefood") ||
    q.includes("ojol") ||
    q.includes("boncos") ||
    q.includes("成本") ||
    q.includes("原価") ||
    q.includes("원가") ||
    q.includes("تكلفة")
  ) {
    return "hpp";
  }

  if (
    q.includes("harga") ||
    q.includes("biaya") ||
    q.includes("budget") ||
    q.includes("bajet") ||
    q.includes("estimasi") ||
    q.includes("berapa") ||
    q.includes("dp") ||
    q.includes("bayar") ||
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("presupuesto") ||
    q.includes("durasi") ||
    q.includes("timeline") ||
    q.includes("预算") ||
    q.includes("予算") ||
    q.includes("예산") ||
    q.includes("الميزانية")
  ) {
    return "budget";
  }

  if (
    q.includes("server") ||
    q.includes("cloud") ||
    q.includes("domain") ||
    q.includes("hosting") ||
    q.includes("gratis") ||
    q.includes("free") ||
    q.includes("servidor") ||
    q.includes("服务器") ||
    q.includes("サーバー") ||
    q.includes("서버") ||
    q.includes("الخادم")
  ) {
    return "server";
  }

  if (
    q.includes("saham") ||
    q.includes("equilens") ||
    q.includes("analitik") ||
    q.includes("analytics") ||
    q.includes("crm") ||
    q.includes("stok") ||
    q.includes("stock") ||
    q.includes("data")
  ) {
    return "data";
  }

  return "default";
}

const REPLIES: Record<LocaleCode, Record<ReplyTopic, GroundedAiReply>> = {
  id: {
    founder: {
      text: "Founder sekaligus pemilik **Strata Labs** adalah **Thoriq** (*Financial & AI Systems Builder*), berbasis di **Malang & Jawa Timur** serta melayani klien area Malang, Surabaya, hingga remote seluruh Indonesia dan global. Semua sistem dirancang langsung bersama founder tanpa perantara agensi berlapis.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Diskusi Langsung dengan Thoriq", href: "/site#brief" },
    },
    process: {
      text: "Alur kerja & estimasi di **Strata Labs** sangat transparan dalam 4 tahap:\n• **1. Diskusi & Bedah Alur (Gratis):** cerita kendala SOP dengan santai via WA atau tatap muka area Malang tanpa dibatasi waktu.\n• **2. Blueprint & Estimasi Pasti (1–2 Hari):** Anda terima rincian fitur, jadwal, dan harga beli putus tanpa biaya tersembunyi.\n• **3. Build & Uji Coba Live (5–14 Hari):** sistem dibangun modular dengan link staging di HP & desktop.\n• **4. Serah Terima Aset:** deploy ke database privat Anda + serah terima 100% kode & panduan tim.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Isi Form Brief Proyek", href: "/site#brief" },
    },
    security: {
      text: "Keamanan & kepemilikan data adalah prioritas utama di **Strata Labs**:\n• **Enkripsi TLS 1.3 + CSP Grade A+** di seluruh koneksi dan form.\n• **100% Database Privat Terisolasi** di akun cloud milik perusahaan Anda sendiri (tidak pernah bercampur dengan bisnis lain).\n• **Hak Akses RBAC & PIN Staf** agar laporan profit hanya bisa dibuka Owner.\n• Semua demo publik memakai sandbox `?demo=true` yang terisolasi 100% dari data produksi.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Lihat Spesifikasi Keamanan", href: "/site#keamanan" },
    },
    fnb: {
      text: "Untuk kafe, resto, atau bisnis F&B, format paling cocok adalah **Sistem Kasir POS & Menu Digital Custom (ServeCore)**. Anda mendapat katalog QRIS dinamis, Asisten Menu AI, struk thermal 58mm, hingga laporan laba rugi otomatis & PB1. Bayar sekali tanpa biaya sewa bulanan per outlet.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "Lihat Studi Kasus ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "Perbedaan utamanya ada di **kepemilikan aset & logika keuangan**:\n• Aplikasi kasir langganan (Majoo/Moka) umumnya menagih Rp 249rb–999rb/outlet/bulan selamanya tanpa hak milik dan fiturnya kaku.\n• Di **Strata Labs**, Anda bayar **1× beli putus**, 100% kode & database jadi milik bisnis Anda, alurnya mengikuti SOP toko, serta terintegrasi HPP 3 pilar SAK EMKM & AI Copilot.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "Jika margin sering bocor saat pasang diskon GoFood/GrabFood/ShopeeFood, mulailah dari **Dashboard Profit & Laporan Otomatis (berbasis MarginLab SAK EMKM)**. Sistem menghitung HPP 3 pilar (Bahan Utama, BOP Variabel, Kemasan) dan menyimulasikan Net Payout promo sebelum kampanye berjalan.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "Lihat Studi Kasus MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "Estimasi investasi menyesuaikan ruang lingkup SOP Anda:\n• **Dashboard Profit / Sistem Ringkas:** kisaran **Rp 3 – 5 Juta** (est. 1–2 minggu).\n• **Ekosistem Kasir POS + Menu Digital Custom:** kisaran **Rp 5 – 15 Juta** (est. 2–3 minggu).\n• **Web App Operasional / AI Agent Custom:** menyesuaikan kompleksitas alur.\n\nSkema fleksibel: **DP 50% di awal**, pelunasan 50% setelah sistem siap pakai & disetujui.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Hitung Hemat vs SaaS", href: "/site#kepemilikan" },
    },
    server: {
      text: "Ada **0% biaya lisensi/langganan software ke Strata Labs** selamanya. Untuk operasional UMKM standar, sistem berjalan di tier cloud gratis/hemat atas akun privat Anda sendiri. Anda hanya menanggung biaya pihak ketiga jika memakai domain custom (~Rp 200rb/tahun) atau kuota API AI skala besar.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "Untuk pengolahan data skala besar, order B2B, stok gudang, atau CRM ringan, kami membangun **Web App Operasional Bisnis** yang mengikuti SOP unik perusahaan Anda, seperti arsitektur analitik yang kami bangun di **EquiLens (841+ Emiten BEI)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "Lihat Studi Kasus EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "Terima kasih atas pertanyaannya! **Strata Labs** (didirikan oleh **Thoriq**) membangun 4 jenis sistem beli putus: (1) Dashboard Profit SAK EMKM, (2) Kasir POS & Menu Digital AI, (3) Web App Operasional Bisnis, dan (4) Automasi & AI Agent Custom. Boleh ceritakan jenis usaha Anda supaya saya rekomendasikan format paling pas?",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  en: {
    founder: {
      text: "**Strata Labs** is founded and led directly by **Thoriq** (*Financial & AI Systems Builder*), based in **Malang & East Java** and serving clients across Indonesia and globally. You work directly with the founder from architecture blueprint to handover with zero agency middlemen.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Discuss Directly with Thoriq", href: "/site#brief" },
    },
    process: {
      text: "Our estimation and build process runs in 4 clear steps:\n• **1. Free Open Discussion:** share your workflow bottlenecks comfortably via WhatsApp or meeting.\n• **2. Transparent Blueprint & Quote (1–2 Days):** fixed one-time scope, timeline, and asset ownership terms.\n• **3. Modular Build & Live Staging (5–14 Days):** test directly on mobile and desktop.\n• **4. Private Handover:** deployed to your private cloud DB with 100% source code & team onboarding.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Fill Project Brief", href: "/site#brief" },
    },
    security: {
      text: "Security and private ownership are built into every Strata Labs system:\n• **TLS 1.3 Encryption + Grade A+ CSP Headers** across all requests.\n• **100% Isolated Private Cloud Database** under your own company account.\n• **Role-Based Access (RBAC) & Staff PIN** protecting profit reports for Owners only.\n• All public demos run inside isolated `?demo=true` sandboxes.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Inspect Security Architecture", href: "/site#keamanan" },
    },
    fnb: {
      text: "For cafes, restaurants, and F&B outlets, our top recommendation is **Custom POS Cashier & AI Digital Menu (ServeCore)**. You get a dynamic QRIS catalog, AI Menu Assistant, 58mm thermal printing, and automated profit & PB1 tax reports, paid **once** with zero per-outlet monthly software fees.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "View ServeCore POS Case Study", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "The core difference is **100% asset ownership & financial depth**:\n• Subscription POS apps charge Rp 249k–999k/outlet/month indefinitely with rigid templates.\n• With **Strata Labs**, you pay **once**, own 100% of the source code & private database, customize workflows to your SOP, and get built-in 3-pillar SAK EMKM COGS & AI Copilot.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "If delivery discounts are shrinking your cash flow, start with our **Profit Dashboard & Automated Reports (MarginLab SAK EMKM)**. It calculates 3-pillar COGS (ingredients, variable overhead, packaging) and simulates exact delivery promo Net Payouts before you launch.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "View MarginLab Case Study", href: "/projects/marginlab" },
    },
    budget: {
      text: "Indicative one-time build budgets depend on workflow scope:\n• **Profit Dashboard / Compact Tool:** around **Rp 3 – 5M** (1–2 weeks).\n• **Custom POS + AI Digital Menu Suite:** around **Rp 5 – 15M** (2–3 weeks).\n• **Operational Web App / Custom AI Agent:** tailored to your SOP.\n\nPayment terms: **50% upfront**, 50% upon UAT approval & handover.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Calculate One-Time vs SaaS", href: "/site#kepemilikan" },
    },
    server: {
      text: "You pay **0% monthly software license fees to Strata Labs** forever. Standard SME workloads run on free or low-cost cloud tiers under your own private account. Third-party costs only apply if you buy a custom domain (~Rp 200k/year) or high-volume AI API usage.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "For large-scale analytics, B2B ordering, warehouse stock, or custom CRM, we engineer **Operational Business Web Apps** tailored to your SOP, proven by **EquiLens (841+ IDX Stocks)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "View EquiLens Case Study", href: "/projects/equilens" },
    },
    default: {
      text: "Thanks for reaching out! **Strata Labs** (founded by **Thoriq**) builds 4 one-time-owned systems: (1) SAK EMKM Profit Dashboards, (2) Custom POS & AI Digital Menus, (3) Operational Web Apps, and (4) Custom AI Automation. What kind of business are you running so I can suggest the best fit?",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ms: {
    founder: {
      text: "**Strata Labs** diasaskan dan dipimpin secara langsung oleh **Thoriq** (*Financial & AI Systems Builder*), berpangkalan di **Malang & Jawa Timur** serta melayani pelanggan di Indonesia dan serantau tanpa perantara agensi.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Bincang Terus dengan Thoriq", href: "/site#brief" },
    },
    process: {
      text: "Proses anggaran dan pembangunan berjalan dalam 4 tahap jelas:\n• **1. Perbincangan & Audit Percuma:** kongsikan cabaran SOP perniagaan anda dengan santai tanpa had masa.\n• **2. Pelan & Anggaran Tetap (1–2 Hari):** skop dan kos beli putus yang telus.\n• **3. Pembangunan & Ujian Langsung (5–14 Hari):** uji terus di telefon & desktop.\n• **4. Serahan Aset:** deploy ke pangkalan data peribadi anda dengan 100% kod sumber.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Isi Borang Ringkas Projek", href: "/site#brief" },
    },
    security: {
      text: "Keselamatan data terjamin di semua sistem Strata Labs: **Penyulitan TLS 1.3 + CSP Gred A+**, **100% Pangkalan Data Peribadi Terasing**, kawalan akses RBAC + PIN staf, serta demo awam `?demo=true` yang terasing sepenuhnya.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Lihat Spesifikasi Keselamatan", href: "/site#keamanan" },
    },
    fnb: {
      text: "Untuk kafe, restoran, dan perniagaan F&B, pilihan terbaik ialah **Sistem POS Juruwang & Menu Digital AI Custom (ServeCore)**. Dilengkapi katalog QRIS dinamik, Pembantu Menu AI, resit 58mm, dan laporan untung rugi automatik dengan bayaran sekali sahaja.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "Lihat Kajian Kes ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "Perbezaan utama ialah **pemilikan aset penuh**:\n• POS langganan menagih bayaran bulanan setiap cawangan selama-lamanya.\n• Di **Strata Labs**, anda bayar **1× beli putus**, miliki 100% kod sumber & pangkalan data peribadi, serta ikut SOP perniagaan anda sepenuhnya.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "Jika diskaun aplikasi penghantaran mengurangkan tunai anda, mulakan dengan **Papan Pemuka Profit & Laporan Automatik (MarginLab)** untuk mengira kos 3 pilar dan simulasi hasil bersih promo sebelum dijalankan.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "Lihat Kajian Kes MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "Anggaran kos sekali bayar mengikut skop:\n• **Papan Pemuka Profit:** sekitar **Rp 3 – 5 Juta** (1–2 minggu).\n• **POS + Menu Digital AI Custom:** sekitar **Rp 5 – 15 Juta** (2–3 minggu).\n• **Web App Operasi / AI Custom:** mengikut keperluan SOP.\n\nSkema bayaran: **50% deposit awal**, 50% selepas sistem siap & diluluskan.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Tiada yuran lesen perisian bulanan ke **Strata Labs** (0% selamanya). Operasi PKS standard boleh berjalan di tier awan percuma/jimat bawah akaun peribadi anda sendiri.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "Untuk analitik skala besar, pesanan B2B, atau stok gudang, kami membina **Web App Operasi Perniagaan** mengikut SOP unik anda seperti **EquiLens (841+ Saham IDX)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "Lihat Kajian Kes EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "Terima kasih atas soalan anda! **Strata Labs** (diasaskan oleh **Thoriq**) membina 4 kategori sistem beli putus: Papan Pemuka Profit, POS & Menu Digital AI, Web App Operasi, dan Automasi AI. Apakah jenis perniagaan anda?",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  es: {
    founder: {
      text: "**Strata Labs** es fundado y dirigido directamente por **Thoriq** (*Financial & AI Systems Builder*), con sede en **Malang y Java Oriental**, atendiendo a clientes en Indonesia y de forma remota a nivel global.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Hablar con Thoriq", href: "/site#brief" },
    },
    process: {
      text: "Nuestro proceso de estimación y entrega consta de 4 pasos claros:\n• **1. Conversación y Diagnóstico Gratis:** revisamos con calma tus cuellos de botella operativos.\n• **2. Plano y Presupuesto Fijo (1–2 días):** alcance claro de pago único.\n• **3. Desarrollo Modular y Staging (5–14 días):** pruebas reales en móvil y escritorio.\n• **4. Entrega Total:** despliegue en tu base de datos privada con 100% del código.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Completar Brief", href: "/site#brief" },
    },
    security: {
      text: "Todos los sistemas incluyen **cifrado TLS 1.3 + CSP Grado A+**, **base de datos privada 100% aislada** en tu propia cuenta cloud, permisos por rol (RBAC) y sandboxes públicos `?demo=true` aislados.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Ver Arquitectura de Seguridad", href: "/site#keamanan" },
    },
    fnb: {
      text: "Para cafeterías y restaurantes, recomendamos **POS a Medida y Menú Digital IA (ServeCore)**: catálogo QRIS, Asistente IA de Menú, tickets térmicos 58mm y estado de resultados automático con **pago único** sin rentas mensuales por sucursal.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "Ver Caso ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "La diferencia clave es la **propiedad total del activo**:\n• Los SaaS cobran suscripciones perpetuas por cada sucursal con flujos rígidos.\n• En **Strata Labs** pagas **una sola vez**, obtienes 100% del código y base de datos privada, e integras costos SAK EMKM y AI Copilot.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "Si las promociones en apps de delivery erosionan tu margen, inicia con el **Dashboard de Rentabilidad (MarginLab)**: calcula costos en 3 pilares y simula el pago neto real antes de publicar descuentos.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "Ver Caso MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "Estimaciones de pago único según alcance:\n• **Dashboard de Rentabilidad:** aprox. **Rp 3 – 5M** (1–2 semanas).\n• **POS + Menú Digital IA:** aprox. **Rp 5 – 15M** (2–3 semanas).\n• **Web App Operativa / Agente IA:** a medida de tu operación.\n\nCondiciones: **50% anticipo** y 50% contra aprobación final.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Cobramos **0% de licencia mensual** a Strata Labs de por vida. La operación PyME estándar corre en niveles cloud gratuitos o económicos bajo tu propia cuenta privada.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "Para analítica avanzada, pedidos B2B o inventarios, construimos **Web Apps Operativas** a la medida de tu flujo, respaldadas por nuestra arquitectura en **EquiLens (841+ acciones IDX)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "Ver Caso EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "¡Gracias por escribir! **Strata Labs** (fundado por **Thoriq**) crea 4 soluciones de pago único: Dashboards de Rentabilidad, POS y Menú IA, Web Apps Operativas y Agentes IA. ¿Qué tipo de negocio operas para recomendarte el formato ideal?",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  zh: {
    founder: {
      text: "**Strata Labs** 由 **Thoriq**（*财务与 AI 系统架构师*）创立并亲自带领，立足于**玛琅 & 东爪哇**，面向印尼及全球客户提供无中间商的一对一系统定制服务。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "直接与 Thoriq 沟通", href: "/site#brief" },
    },
    process: {
      text: "我们的评估与交付流程分为 4 个透明阶段：\n• **1. 免费深度流程沟通：** 不限时梳理门店与财务痛点。\n• **2. 蓝图与固定报价（1–2 天）：** 明确一次性买断范围与工期。\n• **3. 模块化开发与在线测试（5–14 天）：** 手机与电脑同步体验。\n• **4. 私有化交付：** 部署至贵司私有云数据库，移交 100% 源码并培训团队。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "填写项目需求单", href: "/site#brief" },
    },
    security: {
      text: "所有系统均内建企业级安全：**TLS 1.3 加密 + A+ 级 CSP 防护**、**100% 独立私有云数据库**、老板/店长/收银多角色权限隔离（RBAC），以及完全隔离生产数据的 `?demo=true` 公开沙盒。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "查看安全规格", href: "/site#keamanan" },
    },
    fnb: {
      text: "对于咖啡馆、餐厅及餐饮连锁，首选 **定制 POS 收银与 AI 数字菜单 (ServeCore)**：包含动态 QRIS 点餐、AI 点餐助手、58mm 热敏小票和自动损益与 PB1 税费报表，**一次买断**，零门店月租。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "查看 ServeCore POS 案例", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "核心区别在于 **100% 资产所有权与财务深度**：\n• 订阅制 POS 每家门店按月永久收费且功能受限。\n• 在 **Strata Labs**，您只需 **一次性付费**，永久拥有全部源码与私有数据库，并原生集成 SAK EMKM 三支柱成本核算与 AI 经营副驾驶。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "如果外卖平台抽成和满减正在侵蚀利润，建议先从 **利润仪表盘与自动报表 (MarginLab)** 入手：精确核算原料、变动能耗与包装三支柱成本，上线前实时模拟到手净利。",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "查看 MarginLab 案例", href: "/projects/marginlab" },
    },
    budget: {
      text: "一次性买断参考预算：\n• **利润仪表盘 / 轻量系统：** 约 **Rp 3 – 5M**（1–2 周）。\n• **定制 POS + AI 数字菜单套装：** 约 **Rp 5 – 15M**（2–3 周）。\n• **企业运营 Web 应用 / 定制 AI 代理：** 按 SOP 复杂度评估。\n\n付款方式：**首付 50%**，验收交付后付尾款 50%。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "向 **Strata Labs** 支付的软件月费永久为 **0%**。标准中小商户可运行在您自有账户的免费/低成本云端方案上，仅在使用自定义域名或高并发 AI 接口时向第三方付费。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "如需大规模数据分析、B2B 订单或库存管理，我们可按贵司 SOP 定制 **运营级 Web 应用**，如 **EquiLens（841+ IDX 上市股分析终端）**。",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "查看 EquiLens 案例", href: "/projects/equilens" },
    },
    default: {
      text: "感谢咨询！**Strata Labs**（由 **Thoriq** 创立）打造 4 类买断制系统：利润仪表盘、定制 POS 与 AI 菜单、运营 Web 应用、以及定制 AI 自动化。方便介绍一下您的行业，我为您匹配最合适方案吗？",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ja: {
    founder: {
      text: "**Strata Labs** の創業者兼代表は **Thoriq**（*財務・AIシステムビルダー*）です。**マラン・東ジャワ**を拠点に、代理店を挟まず創業者自身が直接設計・開発まで伴走します。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Thoriqに直接相談する", href: "/site#brief" },
    },
    process: {
      text: "お見積りから納品まで4ステップで進めます：\n• **1. 無料ヒアリング相談：** 時間制限なく業務課題やSOPをじっくり確認。\n• **2. 設計図と固定見積（1〜2日）：** 買い切り価格とスケジュールを明示。\n• **3. モジュール開発＆テスト（5〜14日）：** スマホ・PCで確認可能。\n• **4. 資産引き渡し：** 専有クラウドDBへ公開し、100%ソースコードと運用ガイドを納品。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "相談フォームへ進む", href: "/site#brief" },
    },
    security: {
      text: "全システムに **TLS 1.3暗号化・CSPグレードA+**、**顧客専有の独立クラウドDB**、オーナー権限を保護する **RBAC・スタッフPIN** を標準実装し、公開デモは `?demo=true` で本番と完全分離しています。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "セキュリティ仕様を見る", href: "/site#keamanan" },
    },
    fnb: {
      text: "カフェ・飲食店には **カスタムPOSレジ & AIデジタルメニュー (ServeCore)** が最適です。動的QRIS注文、AIメニュー案内、58mmレシート印刷、自動損益・PB1税集計まで **買い切り（月額ソフト料0%）** で導入できます。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "ServeCore POS 事例を見る", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "最大の違いは **完全な資産所有権と財務ロジック** です：\n• サブスク型POSは店舗ごとに毎月の利用料が永続的に発生します。\n• **Strata Labs** は **1回買い切り**。100%ソースコードと専有DBが御社資産になり、3本柱原価計算とAIコパイロットを標準統合できます。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "デリバリー割引で利益が圧迫されている場合、**利益ダッシュボード & 自動レポート (MarginLab)** から始めるのが最適です。原材料・変動費・包材の3本柱原価と割引後の実質入金額を事前に試算できます。",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "MarginLab 事例を見る", href: "/projects/marginlab" },
    },
    budget: {
      text: "買い切り導入の目安費用：\n• **利益ダッシュボード / 業務ツール：** 約 **Rp 3 – 5M**（1〜2週間）\n• **カスタムPOS + AIメニュー：** 約 **Rp 5 – 15M**（2〜3週間）\n• **業務Webアプリ / AIエージェント：** 要件に応じてお見積り\n\nお支払い：**着手時50%・納品検収後50%**。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "**Strata Labsへの月額ライセンス料は永続0%** です。標準規模の店舗運用はお客様専有アカウントの無料・低コストクラウド枠で稼働できます。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "大規模データ分析、B2B受発注、在庫管理には **EquiLens（841+ IDX銘柄分析）** の実績を活かした **業務Webアプリ** を御社SOPに合わせて構築します。",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "EquiLens 事例を見る", href: "/projects/equilens" },
    },
    default: {
      text: "お問い合わせありがとうございます！**Strata Labs**（創業者：**Thoriq**）は買い切り型の利益ダッシュボード、POS & AIメニュー、業務Webアプリ、AI自動化の4分野を構築しています。御社の業種を教えていただければ最適な構成をご提案します。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ko: {
    founder: {
      text: "**Strata Labs**의 창업자 겸 대표는 **Thoriq**(*재무 & AI 시스템 빌더*)입니다. **말랑 & 동자바**를 기반으로 대행사 중간 단계 없이 창업자가 직접 설계부터 인도까지 책임집니다.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "Thoriq와 직접 상담하기", href: "/site#brief" },
    },
    process: {
      text: "견적 및 구축은 투명한 4단계로 진행됩니다:\n• **1. 무료 워크플로우 상담:** 시간 제한 없이 현장 병목과 SOP 확인.\n• **2. 설계도 및 확정 견적 (1–2일):** 숨은 비용 없는 1회 구매 조건.\n• **3. 모듈형 개발 및 스테이징 (5–14일):** 모바일·데스크톱 실시간 검증.\n• **4. 자산 인도:** 전용 DB 배포 및 100% 소스코드·팀 온보딩 제공.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "프로젝트 브리프 작성", href: "/site#brief" },
    },
    security: {
      text: "모든 시스템은 **TLS 1.3 암호화 + CSP A+ 등급**, **100% 독립 전용 클라우드 DB**, 오너 전용 권한(RBAC & 직원 PIN)을 적용하며 공개 데모는 `?demo=true` 샌드박스로 완전 격리됩니다.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "보안 아키텍처 보기", href: "/site#keamanan" },
    },
    fnb: {
      text: "카페·레스토랑에는 **맞춤형 POS & AI 디지털 메뉴 (ServeCore)**를 추천합니다. 동적 QRIS 주문, AI 메뉴 어시스턴트, 58mm 영수증 출력, 자동 손익·PB1 세금 리포트를 **1회 구매(월 구독료 0%)**로 구축해 드립니다.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "ServeCore POS 사례 보기", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "핵심 차이는 **100% 자산 소유권과 재무 정밀도**입니다:\n• 구독형 POS는 매장당 매월 이용료를 영구적으로 청구합니다.\n• **Strata Labs**는 **단 1회 결제**로 소스코드와 전용 DB를 100% 소유하며, 3대 원가 계산과 AI 코파일럿을 귀사 SOP에 맞춰 통합합니다.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "배달앱 할인으로 순이익이 줄고 있다면 **수익 대시보드 & 자동 리포트 (MarginLab)**로 시작하세요. 주원재료·변동경비·포장재 3대 원가와 프로모션 실수령액을 사전 시뮬레이션합니다.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "MarginLab 사례 보기", href: "/projects/marginlab" },
    },
    budget: {
      text: "1회 구매 기준 참고 예산:\n• **수익 대시보드 / 경량 도구:** 약 **Rp 3 – 5M** (1–2주)\n• **맞춤 POS + AI 메뉴:** 약 **Rp 5 – 15M** (2–3주)\n• **운영 웹 앱 / AI 에이전트:** SOP 범위에 따라 산정\n\n결제 조건: **착수금 50%**, 최종 검수 및 인도 후 **잔금 50%**.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "**Strata Labs에 내는 월 소프트웨어 구독료는 영구 0%**입니다. 일반 매장 운영은 고객 전용 계정의 무료/저비용 클라우드 티어에서 안정적으로 작동합니다.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "대규모 데이터 분석, B2B 주문, 재고 관리에는 **EquiLens (841+ IDX 종목 분석)** 역량을 기반으로 한 **비즈니스 운영 웹 앱**을 맞춤 구축합니다.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "EquiLens 사례 보기", href: "/projects/equilens" },
    },
    default: {
      text: "문의해 주셔서 감사합니다! **Strata Labs**(창업자 **Thoriq**)는 1회 구매형 수익 대시보드, POS & AI 메뉴, 운영 웹 앱, AI 자동화를 구축합니다. 어떤 업종을 운영 중이신가요?",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ar: {
    founder: {
      text: "مؤسس ومالك **Strata Labs** هو **Thoriq** (*مهندس الأنظمة المالية والذكاء الاصطناعي*)، ومقره في **مالانغ وجاوة الشرقية**، ويعمل مع العملاء مباشرة من التصميم حتى التسليم دون وسطاء.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "تواصل مباشرة مع Thoriq", href: "/site#brief" },
    },
    process: {
      text: "تتم عملية التقدير والبناء في 4 خطوات واضحة:\n• **1. جلسة نقاش وتشخيص مجانية:** مناقشة تحديات التشغيل بكل أريحية دون قيود وقت.\n• **2. مخطط وسعر ثابت (1–2 يوم):** عرض تملك نهائي دون رسوم مخفية.\n• **3. تطوير وتجربة حية (5–14 يوماً):** اختبار مباشر على الجوال والحاسوب.\n• **4. تسليم الأصول:** النشر على قاعدة بياناتك الخاصة مع 100% من الكود المصدري.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "املأ ملخص المشروع", href: "/site#brief" },
    },
    security: {
      text: "الأمان مدمج في كل نظام: **تشفير TLS 1.3 وترويسات CSP فئة A+**، **قاعدة بيانات سحابية خاصة معزولة 100%**، صلاحيات RBAC ورمز PIN للموظفين، وعروض `?demo=true` معزولة تماماً عن بيانات الإنتاج.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
      demoLink: { label: "عرض مواصفات الأمان", href: "/site#keamanan" },
    },
    fnb: {
      text: "للمقاهي والمطاعم نوصي بـ **نظام الكاشير والقائمة الذكية المخصص (ServeCore)**؛ يشمل كتالوج QRIS ديناميكي، مساعد قائمة AI، طباعة فواتير 58mm، وتقارير أرباح وضريبة PB1 تلقائياً بدفعة **مرة واحدة** دون إيجار شهري للفروع.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "عرض دراسة حالة ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "الفرق الجوهري هو **ملكية الأصول الكاملة والدقة المالية**:\n• تطبيقات الاشتراك تفرض رسوماً شهرية دائمة لكل فرع.\n• مع **Strata Labs** تدفع **مرة واحدة** وتمتلك 100% من الكود وقاعدة البيانات الخاصة مع حساب التكاليف ثلاثي الركائز و AI Copilot.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "إذا كانت خصومات تطبيقات التوصيل تقلص أرباحك، ابدأ بـ **لوحة الأرباح والتقارير التلقائية (MarginLab)** لحساب التكاليف ثلاثية الركائز ومحاكاة صافي العائد قبل إطلاق أي عرض.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "عرض دراسة حالة MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "الميزانية التقديرية للتملك النهائي:\n• **لوحة أرباح / أداة تشغيلية:** حوالي **Rp 3 – 5M** (1–2 أسبوع).\n• **نظام POS + قائمة ذكية AI:** حوالي **Rp 5 – 15M** (2–3 أسابيع).\n• **تطبيق ويب تشغيلي / وكيل AI مخصص:** حسب نطاق العمل.\n\nالدفع: **50% دفعة أولى** و50% عند الاعتماد والتسليم.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "رسوم الترخيص الشهرية لـ **Strata Labs** هي **0% للأبد**. تعمل الأعمال القياسية على باقات سحابية مجانية أو منخفضة التكلفة ضمن حسابك الخاص.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "لتحليل البيانات الضخمة أو طلبات B2B والمخزون، نبني **تطبيقات ويب تشغيلية** مصممة وفق إجراءاتك، كما أثبتنا في **EquiLens (+841 سهماً في IDX)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "عرض دراسة حالة EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "شكراً لتواصلك! تبني **Strata Labs** (بقيادة المؤسس **Thoriq**) 4 فئات أنظمة بتملك نهائي: لوحات الأرباح، الكاشير والقائمة الذكية، تطبيقات الويب التشغيلية، وأتمتة AI. ما نوع نشاطك التجاري لأقترح الأنسب؟",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
};

export function getGroundedReply(
  input: string,
  locale: LocaleCode
): GroundedAiReply {
  const topic = detectTopic(input);
  const pack = REPLIES[locale] ?? REPLIES.id;
  return pack[topic] ?? pack.default;
}
