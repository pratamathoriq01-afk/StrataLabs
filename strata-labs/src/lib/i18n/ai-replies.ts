import type { LocaleCode } from "@/lib/i18n";

export interface GroundedAiReply {
  text: string;
  recommendedFormat?: string;
  demoLink?: { label: string; href: string };
}

type ReplyTopic = "fnb" | "saas" | "hpp" | "budget" | "server" | "data" | "default";

function detectTopic(input: string): ReplyTopic {
  const q = input.toLowerCase();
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
      text: "Estimasi investasi menyesuaikan kompleksitas ruang lingkup:\n• **Dashboard Profit / Sistem Ringkas:** kisaran **Rp 3 – 5 Juta** (est. 1–2 minggu).\n• **Ekosistem Kasir POS + Menu Digital Custom:** kisaran **Rp 5 – 15 Juta** (est. 2–3 minggu).\n• **Web App Operasional / AI Agent Custom:** menyesuaikan kebutuhan SOP.\n\nSkema fleksibel: **DP 50% di awal**, pelunasan 50% setelah sistem siap pakai & disetujui.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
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
      text: "Terima kasih atas pertanyaannya! **Strata Labs** membangun 4 jenis sistem beli putus: (1) Dashboard Profit SAK EMKM, (2) Kasir POS & Menu Digital AI, (3) Web App Operasional Bisnis, dan (4) Automasi & AI Agent Custom. Boleh ceritakan jenis usaha Anda supaya saya rekomendasikan format paling pas?",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  en: {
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
      text: "One-time investment depends on scope:\n• **Profit Dashboard / Lean System:** around **Rp 3–5M** (est. 1–2 weeks).\n• **Custom POS + AI Digital Menu Ecosystem:** around **Rp 5–15M** (est. 2–3 weeks).\n• **Operational Web App / Custom AI Agent:** tailored to your SOP.\n\nPayment terms: **50% upfront deposit**, 50% upon UAT approval & asset handover.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Strata Labs charges **0% monthly software license fees** forever. Standard SME operations can run on free or low-cost cloud tiers under your own private account. You only cover third-party costs if using a custom domain (~Rp 200k/year) or high-volume AI API quota.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "For high-volume analytics, B2B order tracking, inventory, or lightweight CRM, we engineer a custom **Operational Business Web App** aligned with your exact SOPs, similar to our **EquiLens (841+ IDX Stocks)** platform.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "View EquiLens Case Study", href: "/projects/equilens" },
    },
    default: {
      text: "Thanks for reaching out! **Strata Labs** builds 4 one-time ownership systems: (1) SAK EMKM Profit Dashboards, (2) Custom POS & AI Digital Menu, (3) Operational Web Apps, and (4) Custom AI Agents. Tell me your business type or click WhatsApp below to book a free 15-minute audit!",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ms: {
    fnb: {
      text: "Untuk kafe, restoran, dan perniagaan F&B, pilihan terbaik ialah **Sistem POS & Menu Digital Khas (ServeCore)**. Anda mendapat katalog QRIS dinamik, Pembantu Menu AI, resit termal 58mm, dan laporan untung rugi automatik dengan bayaran sekali sahaja tanpa sewa bulanan.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "Lihat Kajian Kes ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "Perbezaan utamanya ialah **pemilikan aset 100%**: aplikasi POS langganan mengenakan caj bulanan setiap cawangan selamanya, manakala di **Strata Labs** anda bayar **sekali beli putus**, memiliki kod sumber & pangkalan data peribadi, serta terintegrasi pengiraan kos 3 teras & AI Copilot.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "Jika margin susut akibat diskaun aplikasi penghantaran, mulakan dengan **Papan Pemuka Untung (MarginLab)** untuk mengira kos 3 teras dan simulasi hasil bersih promo sebelum kempen dijalankan.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "Lihat Kajian Kes MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "Anggaran pelaburan sekali bayar:\n• **Papan Pemuka Untung:** sekitar **Rp 3–5 Juta** (1–2 minggu).\n• **Ekosistem POS + Menu Digital Khas:** sekitar **Rp 5–15 Juta** (2–3 minggu).\n• **Aplikasi Web Operasi / Ejen AI:** mengikut skop SOP.\n\nTerma bayaran: **50% deposit awal**, 50% selepas ujian & serahan aset.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "**0% yuran lesen perisian bulanan** kepada Strata Labs selamanya. Operasi PKS biasa boleh berjalan di pelan awan percuma/jimat pada akaun peribadi anda sendiri.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "Untuk analitik berskala besar, tempahan B2B, atau stok gudang, kami membina **Aplikasi Web Operasi Perniagaan** mengikut SOP anda seperti seni bina **EquiLens (841+ Saham IDX)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "Lihat Kajian Kes EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "Terima kasih kerana menghubungi kami! **Strata Labs** membina 4 sistem beli putus: Papan Pemuka Untung, POS & Menu Digital AI, Aplikasi Web Operasi, dan Ejen AI Khas. Kongsikan bidang perniagaan anda supaya saya cadangkan format terbaik.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  es: {
    fnb: {
      text: "Para cafés y restaurantes recomendamos **POS y Menú Digital a Medida (ServeCore)**: catálogo QRIS dinámico, Asistente de Menú IA, tickets térmicos 58mm y reportes de utilidad automáticos con **pago único** y cero rentas mensuales por sucursal.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "Ver Caso ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "La diferencia clave es la **propiedad total del activo**: los POS por suscripción cobran cada mes por local indefinidamente, mientras que con **Strata Labs** pagas **una sola vez**, obtienes 100% del código y base de datos privada, además de costeo en 3 pilares e IA integrada.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "Si los descuentos en apps de delivery reducen tu caja, comienza con nuestro **Dashboard de Utilidad (MarginLab)** para calcular costos en 3 pilares y simular el pago neto real antes de activar promociones.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "Ver Caso MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "La inversión única depende del alcance:\n• **Dashboard de Utilidad:** aprox. **Rp 3–5M** (1–2 semanas).\n• **POS + Menú Digital IA:** aprox. **Rp 5–15M** (2–3 semanas).\n• **Web App Operativa / Agente IA:** según tu SOP.\n\nForma de pago: **50% anticipo**, 50% al aprobar y entregar el activo.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Strata Labs cobra **0% renta mensual de software** para siempre. Operamos sobre niveles cloud gratuitos o económicos bajo tu propia cuenta privada.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "Para analítica avanzada, pedidos B2B o inventarios construimos una **Web App Operativa de Negocio** a medida de tu SOP, como nuestra plataforma **EquiLens (841+ acciones IDX)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "Ver Caso EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "¡Gracias por escribir! **Strata Labs** construye 4 sistemas de pago único: Dashboards de Utilidad, POS y Menú Digital IA, Web Apps Operativas y Agentes IA. Cuéntame tu rubro o pulsa WhatsApp para agendar 15 minutos gratis.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  zh: {
    fnb: {
      text: "对于咖啡馆和餐饮门店，最推荐 **定制收银 POS 与 AI 数字菜单 (ServeCore)**：包含动态 QRIS 点单、AI 点餐助手、58mm 热敏小票及自动损益报表，**一次买断**，永久免收门店月租。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "查看 ServeCore POS 案例", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "核心区别在于 **100% 资产所有权与财务深度**：订阅制 POS 每家门店永久按月收费且模板僵化；在 **Strata Labs** 您只需**一次付费买断**，完全拥有源码与私有数据库，并按贵司 SOP 定制三支柱成本核算与 AI 副驾驶。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "如果外卖满减导致利润流失，建议从 **利润分析看板 (MarginLab)** 起步，精准核算三支柱成本并在上线前模拟真实到手净利。",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "查看 MarginLab 案例", href: "/projects/marginlab" },
    },
    budget: {
      text: "一次买断参考预算：\n• **利润看板 / 轻量系统：** 约 **Rp 300万–500万**（1–2 周）。\n• **定制 POS + AI 数字菜单生态：** 约 **Rp 500万–1500万**（2–3 周）。\n• **企业运营 Web 应用 / 定制 AI 智能体：** 按 SOP 范围报价。\n\n付款方式：**50% 启动首付款**，验收移交后付尾款 50%。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Strata Labs 永久收取 **0% 软件月租费**。常规中小门店可直接运行在您自有账户的免费或低成本云端额度内，仅在使用自定义域名或大流量 AI 接口时直接向第三方支付。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "针对大规模数据分析、B2B 订单或库存管理，我们可按贵司 SOP 定制 **企业运营 Web 应用**，如 **EquiLens (841+ 印尼上市股)** 架构。",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "查看 EquiLens 案例", href: "/projects/equilens" },
    },
    default: {
      text: "感谢咨询！**Strata Labs** 专注 4 类买断制系统：利润分析看板、定制 POS 与 AI 菜单、企业运营 Web 应用及定制 AI 智能体。欢迎告知您的行业，或点击下方 WhatsApp 预约 15 分钟免费诊断！",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ja: {
    fnb: {
      text: "カフェ・飲食店には **カスタムPOSレジ & AIデジタルメニュー (ServeCore)** が最適です。動的QRIS注文、AIメニュー案内、58mmレシート印字、自動損益レポートまで**買い切り型**で月額課金ゼロで導入できます。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "ServeCore POS 事例を見る", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "最大の違いは **100%自社資産化と会計ロジック** です。月額POSは店舗ごとに永続課金されますが、**Strata Labs**は**一度の開発費のみ**でソースコードと専有DBを完全所有でき、自社SOPと3本柱原価計算・AIコパイロットを統合できます。",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "デリバリー販促で利益が減っている場合は **利益ダッシュボード (MarginLab)** から始めるのが効果的です。3本柱原価と販促後の手残り純利益を事前試算できます。",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "MarginLab 事例を見る", href: "/projects/marginlab" },
    },
    budget: {
      text: "買い切り開発の目安費用：\n• **利益ダッシュボード：** 約 **Rp 3–5M**（1–2週間）\n• **カスタムPOS＋AIメニュー：** 約 **Rp 5–15M**（2–3週間）\n• **業務Webアプリ／カスタムAI：** 要件に応じてお見積り\n\nお支払い：**着手金50%**、検収・納品時に残金50%です。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Strata Labsへの**月額ソフト利用料は永続0%**です。標準的な店舗運用は貴社専有アカウントの無料〜低コスト枠で稼働できます。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "大規模データ分析やB2B受発注・在庫管理には、**EquiLens (841+銘柄)** のような堅牢な設計で **業務オペレーションWebアプリ** を構築します。",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "EquiLens 事例を見る", href: "/projects/equilens" },
    },
    default: {
      text: "お問い合わせありがとうございます！**Strata Labs**は利益ダッシュボード、カスタムPOS＆AIメニュー、業務Webアプリ、カスタムAIエージェントの4領域を買い切り提供しています。業種を教えていただくか、下のWhatsAppから15分無料診断をご予約ください。",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ko: {
    fnb: {
      text: "카페와 레스토랑에는 **맞춤형 POS & AI 디지털 메뉴 (ServeCore)**를 추천합니다. 동적 QRIS 주문, AI 메뉴 어시스턴트, 58mm 영수증, 자동 손익 리포트까지 **일시불**로 구축하며 매장당 월 구독료가 없습니다.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "ServeCore POS 사례 보기", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "핵심 차이는 **100% 자산 소유권**입니다. 월 구독 POS는 매장마다 비용이 계속 쌓이지만, **Strata Labs**는 **1회 구축 비용**으로 소스코드와 전용 DB를 영구 소유하고 귀사 SOP에 맞춰 3대 원가 계산과 AI 코파일럿을 통합합니다.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "배달 프로모션으로 마진이 줄어든다면 **수익 대시보드 (MarginLab)**부터 시작해 보세요. 3대 원가와 프로모션 실수령 순익을 사전 시뮬레이션할 수 있습니다.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "MarginLab 사례 보기", href: "/projects/marginlab" },
    },
    budget: {
      text: "일시불 구축 예상 예산:\n• **수익 대시보드:** 약 **Rp 3–5M** (1–2주)\n• **맞춤 POS + AI 메뉴:** 약 **Rp 5–15M** (2–3주)\n• **운영 웹 앱 / 맞춤 AI:** SOP 범위에 따라 산정\n\n결제 조건: **착수금 50%**, 검수 및 자산 인계 시 잔금 50%.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "Strata Labs 월 소프트웨어 라이선스 비용은 **영구 0%**입니다. 일반 매장은 고객사 전용 클라우드 무료·저비용 티어로 운영할 수 있습니다.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "대규모 데이터 분석, B2B 주문 또는 재고 관리는 **EquiLens (841+ IDX 종목)** 같은 구조로 **비즈니스 운영 웹 앱**을 맞춤 제작합니다.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "EquiLens 사례 보기", href: "/projects/equilens" },
    },
    default: {
      text: "문의해 주셔서 감사합니다! **Strata Labs**는 수익 대시보드, 맞춤 POS & AI 메뉴, 운영 웹 앱, 맞춤 AI 에이전트 4가지를 일시불로 구축합니다. 업종을 알려주시거나 아래 WhatsApp으로 15분 무료 진단을 신청해 주세요.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
  ar: {
    fnb: {
      text: "للمقاهي والمطاعم نوصي بـ **نظام الكاشير POS والقائمة الرقمية الذكية (ServeCore)**؛ يشمل دفع QRIS ديناميكي ومساعد قائمة ذكي وفواتير 58mm وتقارير أرباح تلقائية بـ **دفعة واحدة** دون اشتراك شهري للفروع.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
      demoLink: { label: "عرض دراسة حالة ServeCore POS", href: "/projects/kasir-pos" },
    },
    saas: {
      text: "الفرق الجوهري هو **الملكية الكاملة 100%**: تطبيقات الاشتراك تفرض رسوماً شهرية دائمة لكل فرع، بينما في **Strata Labs** تدفع **مرة واحدة** وتمتلك الكود وقاعدة البيانات الخاصة بك مع حساب التكاليف و AI Copilot.",
      recommendedFormat: "Sistem Kasir POS & Menu Digital Custom",
    },
    hpp: {
      text: "إذا كانت خصومات التوصيل تقلص أرباحك، ابدأ بـ **لوحة الأرباح (MarginLab)** لحساب التكلفة ثلاثية الركائز ومحاكاة صافي العائد قبل إطلاق العروض.",
      recommendedFormat: "Dashboard Profit & Laporan Otomatis",
      demoLink: { label: "عرض دراسة حالة MarginLab", href: "/projects/marginlab" },
    },
    budget: {
      text: "الاستثمار لمرة واحدة حسب النطاق:\n• **لوحة الأرباح:** نحو **Rp 3–5M** (1–2 أسبوع).\n• **نظام POS + قائمة ذكية:** نحو **Rp 5–15M** (2–3 أسابيع).\n• **تطبيق ويب تشغيلي / وكيل AI:** حسب إجراءات عملك.\n\nالدفع: **50% دفعة أولى** و50% عند الاعتماد والتسليم.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    server: {
      text: "تتقاضى Strata Labs **0% رسوم ترخيص شهرية** للأبد، ويمكن تشغيل الأنشطة القياسية على الباقات السحابية المجانية أو الاقتصادية في حسابك الخاص.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
    data: {
      text: "لتحليلات البيانات الكبيرة وطلبات B2B والمخزون، نبني **تطبيق ويب تشغيلي** وفق إجراءات شركتك على غرار منصة **EquiLens (+841 سهماً)**.",
      recommendedFormat: "Web App Operasional Bisnis",
      demoLink: { label: "عرض دراسة حالة EquiLens", href: "/projects/equilens" },
    },
    default: {
      text: "شكراً لتواصلك! تبني **Strata Labs** أربعة أنظمة بملكية دائمة: لوحات الأرباح، والكاشير والقائمة الذكية، وتطبيقات التشغيل، ووكلاء الذكاء الاصطناعي. أخبرني بطبيعة نشاطك أو تواصل عبر واتساب لجلسة تشخيص مجانية لمدة 15 دقيقة.",
      recommendedFormat: "Belum Yakin / Konsultasi Dulu",
    },
  },
};

export function getGroundedReply(
  input: string,
  locale: LocaleCode
): GroundedAiReply {
  const topic = detectTopic(input);
  return REPLIES[locale][topic];
}
