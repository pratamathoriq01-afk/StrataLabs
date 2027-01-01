export type LocaleCode = "id" | "en" | "zh" | "ja" | "ko" | "ar" | "es" | "ms";

export interface LocaleMeta {
  code: LocaleCode;
  shortLabel: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export const LOCALES_LIST: LocaleMeta[] = [
  { code: "id", shortLabel: "ID", nativeName: "Bahasa Indonesia", dir: "ltr" },
  { code: "en", shortLabel: "EN", nativeName: "English", dir: "ltr" },
  { code: "zh", shortLabel: "中文", nativeName: "中文 (简体)", dir: "ltr" },
  { code: "ja", shortLabel: "日本語", nativeName: "日本語", dir: "ltr" },
  { code: "ko", shortLabel: "한국어", nativeName: "한국어", dir: "ltr" },
  { code: "ar", shortLabel: "العربية", nativeName: "العربية (RTL)", dir: "rtl" },
  { code: "es", shortLabel: "ES", nativeName: "Español", dir: "ltr" },
  { code: "ms", shortLabel: "MS", nativeName: "Bahasa Melayu", dir: "ltr" },
];

export interface UiCopy {
  nav: {
    linkBio: string;
    liveWork: string;
    ownership: string;
    process: string;
    faq: string;
    ctaWa: string;
  };
  bio: {
    availability: string;
    tagline: string;
    ctaWa: string;
    studioLabel: string;
    studioDesc: string;
    demosHeading: string;
    caseStudies: string;
    footer: string;
  };
  hero: {
    badge: string;
    headline: string;
    subBeforeName: string;
    subMiddle: string;
    subBold: string;
    ctaDemos: string;
    ctaDiscuss: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  sections: {
    ecosystemEyebrow: string;
    ecosystemTitle: string;
    ecosystemSub: string;
    caseStudyBtn: string;
    openDemoBtn: string;
    beamEyebrow: string;
    beamTitle: string;
    beamSub: string;
    ownershipTitle: string;
    ownershipSub: string;
    ownershipNote: string;
    saasEyebrow: string;
    saasTitle: string;
    oneTimeBadge: string;
    oneTimeTitle: string;
    oneTimeSub: string;
    oneTimeCta: string;
    formatsHeading: string;
    formatsNote: string;
    chooseFormat: string;
    faqEyebrow: string;
    faqTitle: string;
    faqSub: string;
    briefBadge: string;
    briefTitle: string;
    briefSub: string;
    briefSubmit: string;
    backToBio: string;
    aiLauncher: string;
  };
}

export const DICTIONARY: Record<LocaleCode, UiCopy> = {
  id: {
    nav: {
      linkBio: "Link Bio",
      liveWork: "Sistem Live",
      ownership: "Beli Putus vs SaaS",
      process: "Alur Kerja",
      faq: "FAQ",
      ctaWa: "Konsultasi WA",
    },
    bio: {
      availability: "Slot Proyek Tersedia",
      tagline:
        "Sistem bisnis, dashboard profit, dan AI custom dengan kepemilikan penuh tanpa biaya langganan.",
      ctaWa: "Konsultasi via WhatsApp",
      studioLabel: "Website Utama & Portofolio",
      studioDesc:
        "Lihat 4 sistem live, kalkulator hemat beli putus vs SaaS, dan formulir brief proyek.",
      demosHeading: "4 Demo Live · Gratis Dicoba",
      caseStudies: "Studi Kasus →",
      footer: "© 2026 Strata Labs. Bayar sekali, bebas biaya langganan.",
    },
    hero: {
      badge: "Ekosistem sistem bisnis & AI",
      headline: "Sistem bisnis, dashboard profit, dan AI custom milik bisnis Anda",
      subBeforeName: "Bersama",
      subMiddle:
        "di Strata Labs, bangun kalkulasi HPP akurat, kasir POS realtime, menu digital QRIS, hingga laporan laba rugi dan automasi AI dalam satu ekosistem terpadu.",
      subBold:
        "Investasi sekali sebagai aset bisnis, tanpa biaya langganan bulanan.",
      ctaDemos: "Lihat 4 sistem live",
      ctaDiscuss: "Diskusi proyek",
      trust1: "0% Biaya Sewa Bulanan",
      trust2: "Database Privat Klien",
      trust3: "Indonesia & Remote",
    },
    sections: {
      ecosystemEyebrow: "Ekosistem produk live",
      ecosystemTitle: "Empat sistem bisnis yang siap Anda uji hari ini",
      ecosystemSub:
        "Setiap aplikasi di bawah sudah berjalan dalam mode simulasi aman agar Anda bisa menilai kualitas logika keuangan, data, dan AI secara langsung.",
      caseStudyBtn: "Studi Kasus",
      openDemoBtn: "Buka Demo",
      beamEyebrow: "Arsitektur terintegrasi",
      beamTitle: "Satu aliran data dari pesanan pelanggan hingga laba bersih",
      beamSub:
        "Menu Digital AI, kalkulator HPP MarginLab, dan ServeCore POS terhubung otomatis untuk menyusun laporan laba rugi serta rekomendasi AI Copilot.",
      ownershipTitle: "Bayar sekali, miliki sepenuhnya sebagai aset bisnis",
      ownershipSub:
        "Hentikan biaya sewa software per outlet yang terus bertambah setiap tahun. Bangun sistem yang mengikuti SOP usaha dan menjadi milik Anda sepenuhnya.",
      ownershipNote: "Transparan tanpa biaya lisensi bulanan",
      saasEyebrow: "Model sewa konvensional",
      saasTitle: "Aplikasi kasir & SaaS langganan",
      oneTimeBadge: "Rekomendasi aset",
      oneTimeTitle: "Strata Labs (Beli Putus)",
      oneTimeSub: "Bayar 1× di awal · 0% biaya sewa software",
      oneTimeCta: "Konsultasi skema proyek",
      formatsHeading: "Pilih format sistem yang sesuai",
      formatsNote: "Estimasi biaya disesuaikan dengan ruang lingkup di formulir brief",
      chooseFormat: "Pilih format ini",
      faqEyebrow: "Tanya jawab",
      faqTitle: "Pertanyaan yang sering diajukan",
      faqSub:
        "Penjelasan transparan mengenai skema beli putus, biaya infrastruktur pihak ketiga, dan pendampingan tim Anda.",
      briefBadge: "Diskusi proyek · Respon cepat",
      briefTitle: "Siap membangun sistem untuk bisnis Anda?",
      briefSub:
        "Isi brief singkat berikut agar pesan Anda otomatis tersusun rapi ke WhatsApp Thoriq untuk sesi diskusi & bedah alur gratis tanpa batas waktu.",
      briefSubmit: "Kirim brief via WhatsApp",
      backToBio: "Kembali ke Link Bio",
      aiLauncher: "Tanya AI Strata Labs",
    },
  },
  en: {
    nav: {
      linkBio: "Link Hub",
      liveWork: "Live Work",
      ownership: "One-Time vs SaaS",
      process: "Process",
      faq: "FAQ",
      ctaWa: "WhatsApp Consult",
    },
    bio: {
      availability: "Project Slots Open",
      tagline:
        "Custom business systems, profit dashboards, and practical AI with zero monthly subscriptions.",
      ctaWa: "Consult via WhatsApp",
      studioLabel: "Main Studio & Portfolio",
      studioDesc:
        "Explore 4 live systems, the one-time vs SaaS savings calculator, and project brief.",
      demosHeading: "4 Live Demos · Free to Try",
      caseStudies: "Case Studies →",
      footer: "© 2026 Strata Labs. One-time payment, full ownership.",
    },
    hero: {
      badge: "Business systems & AI studio",
      headline: "Business systems, profit dashboards, and custom AI owned by your company",
      subBeforeName: "With",
      subMiddle:
        "at Strata Labs, streamline SAK EMKM costing, realtime POS, QRIS digital menus, and automated profit reports in one connected system.",
      subBold: "Pay once upfront with zero monthly software license fees.",
      ctaDemos: "Explore 4 live systems",
      ctaDiscuss: "Discuss a project",
      trust1: "0% Monthly License Fees",
      trust2: "Private Client DB",
      trust3: "Remote & On-Site",
    },
    sections: {
      ecosystemEyebrow: "Live production ecosystem",
      ecosystemTitle: "Four working business systems ready to test today",
      ecosystemSub:
        "Every product below runs live in safe sandbox mode so you can inspect our financial logic, data engineering, and AI experience firsthand.",
      caseStudyBtn: "Case Study",
      openDemoBtn: "Open Demo",
      beamEyebrow: "Connected architecture",
      beamTitle: "One seamless data flow from customer order to net profit",
      beamSub:
        "AI Digital Menu, MarginLab costing, and ServeCore POS connect automatically to power real-time profit reports and AI Copilot insights.",
      ownershipTitle: "Pay once, own it permanently as a business asset",
      ownershipSub:
        "Stop renting rigid per-outlet software that compounds every year. Build a custom system aligned with your exact SOPs.",
      ownershipNote: "Transparent with zero recurring software rent",
      saasEyebrow: "Conventional rental model",
      saasTitle: "Subscription POS & SaaS apps",
      oneTimeBadge: "Asset recommended",
      oneTimeTitle: "Strata Labs (One-Time)",
      oneTimeSub: "Single build fee · 0% monthly license",
      oneTimeCta: "Discuss project scope",
      formatsHeading: "Choose the system format you need",
      formatsNote: "Tailored scope and transparent estimate via the brief form",
      chooseFormat: "Select format",
      faqEyebrow: "FAQ",
      faqTitle: "Frequently asked questions",
      faqSub:
        "Full clarity on one-time ownership, third-party cloud costs, delivery timelines, and post-launch support.",
      briefBadge: "Project brief · Fast response",
      briefTitle: "Ready to build your own business system?",
      briefSub:
        "Fill out this short brief to format your summary for WhatsApp and start a free, unhurried workflow discussion with zero obligation.",
      briefSubmit: "Send brief via WhatsApp",
      backToBio: "Back to Link Hub",
      aiLauncher: "Ask Strata AI",
    },
  },
  zh: {
    nav: {
      linkBio: "简介页",
      liveWork: "在线作品",
      ownership: "买断 vs 订阅",
      process: "合作流程",
      faq: "常见问题",
      ctaWa: "WhatsApp 咨询",
    },
    bio: {
      availability: "项目名额开放中",
      tagline: "定制商业系统、利润仪表盘与 AI 自动化，一次买断无月费。",
      ctaWa: "通过 WhatsApp 咨询",
      studioLabel: "主站与作品集",
      studioDesc: "查看 4 个在线系统、买断省钱计算器与项目需求表。",
      demosHeading: "4 个在线演示 · 免费体验",
      caseStudies: "案例详情 →",
      footer: "© 2026 Strata Labs. 一次付费，永久拥有。",
    },
    hero: {
      badge: "商业系统与 AI 工作室",
      headline: "打造完全归贵司所有的商业系统、利润看板与定制 AI",
      subBeforeName: "由",
      subMiddle:
        "创立的 Strata Labs，将成本核算、实时收银 POS、扫码点单与利润报表整合为一体化系统。",
      subBold: "一次付费买断，告别按月软件订阅费用。",
      ctaDemos: "体验 4 个在线系统",
      ctaDiscuss: "咨询定制项目",
      trust1: "0% 软件月租费",
      trust2: "客户私有数据库",
      trust3: "本地与远程支持",
    },
    sections: {
      ecosystemEyebrow: "实战在线生态",
      ecosystemTitle: "四套已上线可立即体验的真实系统",
      ecosystemSub:
        "以下产品均已部署在安全演示环境中，您可以直接体验我们的财务逻辑、数据工程与 AI 能力。",
      caseStudyBtn: "查看案例",
      openDemoBtn: "打开演示",
      beamEyebrow: "一体化数据架构",
      beamTitle: "从顾客下单到净利润报表，全流程自动打通",
      beamSub:
        "AI 点餐菜单、MarginLab 成本核算与 ServeCore POS 无缝协同，实时生成财务报表与经营建议。",
      ownershipTitle: "一次买断，沉淀为企业长期数字资产",
      ownershipSub:
        "停止按门店永久支付软件月租，为您量身定制贴合业务流程的专属系统。",
      ownershipNote: "透明报价，无隐性月租费用",
      saasEyebrow: "传统按月租用模式",
      saasTitle: "订阅制收银与 SaaS 软件",
      oneTimeBadge: "资产推荐方案",
      oneTimeTitle: "Strata Labs (一次买断)",
      oneTimeSub: "一次性开发交付 · 0% 月度软件租金",
      oneTimeCta: "咨询项目方案",
      formatsHeading: "选择适合您企业的系统模块",
      formatsNote: "通过项目需求表获取透明定制报价",
      chooseFormat: "选择此方案",
      faqEyebrow: "常见问题",
      faqTitle: "客户最关心的问题",
      faqSub: "关于买断机制、云端成本、交付周期与售后保障的完整透明说明。",
      briefBadge: "项目需求 · 快速响应",
      briefTitle: "准备好构建您的专属商业系统了吗？",
      briefSub:
        "填写简短需求，系统将自动整理并跳转 WhatsApp，免费预约不限时业务流程沟通与诊断。",
      briefSubmit: "通过 WhatsApp 发送需求",
      backToBio: "返回简介导航",
      aiLauncher: "咨询 Strata AI",
    },
  },
  ja: {
    nav: {
      linkBio: "リンク集",
      liveWork: "稼働実績",
      ownership: "買い切り vs SaaS",
      process: "導入の流れ",
      faq: "よくある質問",
      ctaWa: "WhatsApp相談",
    },
    bio: {
      availability: "新規案件受付中",
      tagline: "業務システム、利益ダッシュボード、カスタムAIを月額不要の買い切り型で提供します。",
      ctaWa: "WhatsAppで相談する",
      studioLabel: "メインスタジオ & 実績",
      studioDesc: "4つの稼働システム、コスト削減試算ツール、お問い合わせフォームを見る。",
      demosHeading: "4つのライブデモ · 無料体験",
      caseStudies: "事例詳細 →",
      footer: "© 2026 Strata Labs. 買い切り型・自社資産化。",
    },
    hero: {
      badge: "業務システム & AIスタジオ",
      headline: "業務システム、利益ダッシュボード、独自AIを完全な自社資産に",
      subBeforeName: "Strata Labs代表の",
      subMiddle:
        "が、原価計算、リアルタイムPOS、QRISメニュー、損益レポートを一貫して設計・開発します。",
      subBold: "月額ライセンス不要で、100%自社資産として所有できます。",
      ctaDemos: "4つの実績を試す",
      ctaDiscuss: "プロジェクトを相談",
      trust1: "月額ソフト利用料 0%",
      trust2: "専有プライベートDB",
      trust3: "全国リモート対応",
    },
    sections: {
      ecosystemEyebrow: "稼働中のエコシステム",
      ecosystemTitle: "今すぐ操作できる4つの実稼働システム",
      ecosystemSub:
        "安全なデモ環境で会計ロジック、データ処理、AI機能をそのままお試しいただけます。",
      caseStudyBtn: "導入事例",
      openDemoBtn: "デモを開く",
      beamEyebrow: "統合アーキテクチャ",
      beamTitle: "注文から純利益レポートまでひとつのデータフローで完結",
      beamSub:
        "AIデジタルメニュー、MarginLab原価計算、ServeCore POSが連携し、損益レポートとAI経営提案を自動生成します。",
      ownershipTitle: "一度の投資で、自社の長期資産に",
      ownershipSub:
        "店舗ごとに増え続ける月額課金から解放され、自社オペレーションに最適化されたシステムを所有できます。",
      ownershipNote: "明朗会計、月額ライセンス不要",
      saasEyebrow: "従来の月額レンタル型",
      saasTitle: "サブスク型POS・SaaSアプリ",
      oneTimeBadge: "資産化おすすめ",
      oneTimeTitle: "Strata Labs (買い切り)",
      oneTimeSub: "初期開発費のみ · 月額ソフト費 0%",
      oneTimeCta: "見積もり・相談へ",
      formatsHeading: "システム形式を選ぶ",
      formatsNote: "ご要望に応じた透明なお見積りをご案内します",
      chooseFormat: "この形式を選ぶ",
      faqEyebrow: "FAQ",
      faqTitle: "よくあるご質問",
      faqSub: "買い切りモデル、サーバー費用、開発期間、導入後サポートについて。",
      briefBadge: "お問い合わせ · 迅速対応",
      briefTitle: "ビジネスに最適なシステムを作りませんか？",
      briefSub:
        "簡単なヒアリング内容を入力するとWhatsApp用に整形され、時間制限なしの無料業務相談をご予約いただけます。",
      briefSubmit: "WhatsAppで相談を送る",
      backToBio: "リンク集へ戻る",
      aiLauncher: "Strata AIに質問",
    },
  },
  ko: {
    nav: {
      linkBio: "링크 허브",
      liveWork: "라이브 포트폴리오",
      ownership: "일시불 vs SaaS",
      process: "진행 절차",
      faq: "FAQ",
      ctaWa: "WhatsApp 상담",
    },
    bio: {
      availability: "프로젝트 예약 가능",
      tagline: "맞춤형 비즈니스 시스템, 수익 대시보드, AI를 월 구독료 없이 구축합니다.",
      ctaWa: "WhatsApp으로 상담하기",
      studioLabel: "메인 스튜디오 & 포트폴리오",
      studioDesc: "4개 라이브 시스템, 구독 절감 계산기 및 프로젝트 문의 확인.",
      demosHeading: "4개 라이브 데모 · 무료 체험",
      caseStudies: "사례 보기 →",
      footer: "© 2026 Strata Labs. 1회 결제, 100% 자산 소유.",
    },
    hero: {
      badge: "비즈니스 & AI 시스템 스튜디오",
      headline: "비즈니스 시스템, 수익 대시보드, 맞춤 AI를 완전한 자사 자산으로",
      subBeforeName: "Strata Labs 대표",
      subMiddle:
        "가 원가 분석, 실시간 POS, QRIS 메뉴, 손익 리포트를 하나의 통합 시스템으로 설계합니다.",
      subBold: "월 구독료 없이 100% 귀사의 디지털 자산으로 소유하세요.",
      ctaDemos: "4개 라이브 시스템 체험",
      ctaDiscuss: "프로젝트 상담",
      trust1: "월 소프트웨어 구독료 0%",
      trust2: "전용 데이터베이스",
      trust3: "온·오프라인 지원",
    },
    sections: {
      ecosystemEyebrow: "라이브 에코시스템",
      ecosystemTitle: "지금 바로 테스트할 수 있는 4개의 실제 시스템",
      ecosystemSub:
        "안전한 샌드박스 데모 모드에서 재무 로직과 AI 자동화 품질을 직접 확인해 보세요.",
      caseStudyBtn: "상세 사례",
      openDemoBtn: "데모 열기",
      beamEyebrow: "통합 데이터 아키텍처",
      beamTitle: "고객 주문부터 순이익 리포트까지 하나의 흐름으로",
      beamSub:
        "AI 디지털 메뉴, MarginLab 원가 엔진, ServeCore POS가 실시간 연동되어 손익 리포트와 AI 인사이트를 생성합니다.",
      ownershipTitle: "한 번의 결제로 완전한 기업 자산으로",
      ownershipSub:
        "매장마다 매년 누적되는 월 구독료를 멈추고, 우리 비즈니스 SOP에 딱 맞는 시스템을 직접 소유하세요.",
      ownershipNote: "투명한 견적, 월 라이선스 비용 없음",
      saasEyebrow: "기존 월 구독 임대 모델",
      saasTitle: "구독형 POS & SaaS 앱",
      oneTimeBadge: "자산 소유 추천",
      oneTimeTitle: "Strata Labs (일시불)",
      oneTimeSub: "1회 구축 비용 · 월 소프트웨어 비용 0%",
      oneTimeCta: "프로젝트 구성 상담",
      formatsHeading: "필요한 시스템 유형 선택",
      formatsNote: "브리프 폼을 통해 투명한 맞춤 견적을 안내합니다",
      chooseFormat: "이 유형 선택",
      faqEyebrow: "FAQ",
      faqTitle: "자주 묻는 질문",
      faqSub: "일시불 소유 구조, 클라우드 비용, 개발 기간 및 사후 지원 안내.",
      briefBadge: "프로젝트 문의 · 빠른 응답",
      briefTitle: "귀사에 맞는 시스템을 구축할 준비가 되셨나요?",
      briefSub:
        "간단한 브리프를 작성하면 WhatsApp 메시지로 자동 정리되어 시간 부담 없는 무료 업무 상담을 바로 시작할 수 있습니다.",
      briefSubmit: "WhatsApp으로 브리프 보내기",
      backToBio: "링크 허브로 돌아가기",
      aiLauncher: "Strata AI에게 질문",
    },
  },
  ar: {
    nav: {
      linkBio: "الروابط",
      liveWork: "الأعمال الحية",
      ownership: "التملك مقابل الاشتراك",
      process: "آلية العمل",
      faq: "الأسئلة الشائعة",
      ctaWa: "استشارة واتساب",
    },
    bio: {
      availability: "مقاعد المشاريع متاحة",
      tagline: "أنظمة أعمال، لوحات أرباح، وذكاء اصطناعي مخصص بملكية كاملة دون اشتراكات شهرية.",
      ctaWa: "تواصل عبر واتساب",
      studioLabel: "الموقع الرئيسي ومعرض الأعمال",
      studioDesc: "استكشف 4 أنظمة حية، حاسبة التوفير، ونموذج طلب المشروع.",
      demosHeading: "4 عروض تفاعلية · تجربة مجانية",
      caseStudies: "دراسات الحالة ←",
      footer: "© 2026 Strata Labs. دفع لمرة واحدة وملكية كاملة.",
    },
    hero: {
      badge: "استوديو أنظمة الأعمال والذكاء الاصطناعي",
      headline: "أنظمة أعمال ولوحات أرباح وذكاء اصطناعي مخصص بملكية كاملة لشركتك",
      subBeforeName: "مع",
      subMiddle:
        "في Strata Labs، اربط حساب التكاليف ونظام الكاشير والقائمة الرقمية والتقارير المالية في منظومة واحدة.",
      subBold: "ادفع مرة واحدة دون أي رسوم اشتراك شهرية.",
      ctaDemos: "استكشف 4 أنظمة حية",
      ctaDiscuss: "ناقش مشروعك",
      trust1: "0% رسوم ترخيص شهرية",
      trust2: "قاعدة بيانات خاصة",
      trust3: "دعم حضوري وعن بُعد",
    },
    sections: {
      ecosystemEyebrow: "منظومة الأنظمة الحية",
      ecosystemTitle: "أربعة أنظمة حقيقية جاهزة للتجربة اليوم",
      ecosystemSub:
        "يمكنك تجربة كل منتج في وضع المحاكاة الآمن لاختبار المنطق المالي والذكاء الاصطناعي بنفسك.",
      caseStudyBtn: "تفاصيل المشروع",
      openDemoBtn: "افتح العرض",
      beamEyebrow: "بنية مترابطة",
      beamTitle: "تدفق بيانات واحد من طلب العميل حتى صافي الربح",
      beamSub:
        "تتكامل القائمة الذكية وحاسبة التكاليف ونظام نقاط البيع لتوليد التقارير المالية وتوصيات الذكاء الاصطناعي تلقائياً.",
      ownershipTitle: "ادفع مرة واحدة وامتلك نظامك للأبد",
      ownershipSub:
        "توقف عن دفع اشتراكات شهرية متزايدة لكل فرع، وامتلك نظاماً مصمماً خصيصاً لإجراءات عملك.",
      ownershipNote: "شفافية تامة بدون إيجار شهري للبرنامج",
      saasEyebrow: "نموذج الإيجار التقليدي",
      saasTitle: "تطبيقات الكاشير بالاشتراك الشهري",
      oneTimeBadge: "الخيار الموصى به",
      oneTimeTitle: "Strata Labs (تملك دائم)",
      oneTimeSub: "دفعة تطوير واحدة · 0% إيجار برمجي",
      oneTimeCta: "ناقش تفاصيل المشروع",
      formatsHeading: "اختر نوع النظام المناسب لعملك",
      formatsNote: "يتم تحديد التكلفة بشفافية عبر نموذج ملخص المشروع",
      chooseFormat: "اختر هذا النظام",
      faqEyebrow: "الأسئلة الشائعة",
      faqTitle: "إجابات واضحة قبل البدء",
      faqSub: "شفافية كاملة حول التملك الدائم، تكاليف الاستضافة، ومدة التنفيذ.",
      briefBadge: "ملخص المشروع · رد سريع",
      briefTitle: "هل تريد نظاماً مماثلاً لعملك؟",
      briefSub:
        "املأ النموذج المختصر لتنسيق رسالتك تلقائياً إلى واتساب لبدء جلسة نقاش وتشخيص مجانية ومرنة دون قيود زمنية.",
      briefSubmit: "إرسال الملخص عبر واتساب",
      backToBio: "العودة لصفحة الروابط",
      aiLauncher: "اسأل Strata AI",
    },
  },
  es: {
    nav: {
      linkBio: "Bio Hub",
      liveWork: "Proyectos",
      ownership: "Pago Único vs SaaS",
      process: "Proceso",
      faq: "FAQ",
      ctaWa: "Consulta WA",
    },
    bio: {
      availability: "Cupos Disponibles",
      tagline:
        "Sistemas de negocio, dashboards de margen e IA a medida con propiedad total y sin suscripciones.",
      ctaWa: "Consultar por WhatsApp",
      studioLabel: "Estudio Principal y Portafolio",
      studioDesc: "Explora 4 sistemas en vivo, calculadora de ahorro y formulario de proyecto.",
      demosHeading: "4 Demos Interactivos · Gratis",
      caseStudies: "Casos de Estudio →",
      footer: "© 2026 Strata Labs. Pago único, propiedad total.",
    },
    hero: {
      badge: "Estudio de sistemas e IA",
      headline: "Sistemas de negocio, dashboards de margen e IA a medida propios de tu empresa",
      subBeforeName: "Con",
      subMiddle:
        "en Strata Labs, integra costeo, POS en vivo, menú digital QRIS y reportes financieros en un solo ecosistema.",
      subBold: "Paga una sola vez sin cuotas mensuales de software.",
      ctaDemos: "Ver 4 sistemas en vivo",
      ctaDiscuss: "Hablar de tu proyecto",
      trust1: "0% Cuotas Mensuales",
      trust2: "Base de Datos Privada",
      trust3: "Remoto Global",
    },
    sections: {
      ecosystemEyebrow: "Ecosistema en producción",
      ecosystemTitle: "Cuatro sistemas reales listos para probar hoy",
      ecosystemSub:
        "Cada producto puede probarse en modo simulación seguro para validar nuestra lógica financiera e IA.",
      caseStudyBtn: "Ver Caso",
      openDemoBtn: "Abrir Demo",
      beamEyebrow: "Arquitectura conectada",
      beamTitle: "Un solo flujo de datos del pedido a la utilidad neta",
      beamSub:
        "Menú Digital IA, MarginLab y ServeCore POS se conectan automáticamente para generar reportes financieros e insights de IA.",
      ownershipTitle: "Paga una vez y hazlo activo de tu negocio",
      ownershipSub:
        "Deja de alquilar software rígido por sucursal cada mes y construye un sistema adaptado a tus procesos.",
      ownershipNote: "Transparente sin rentas mensuales",
      saasEyebrow: "Modelo de alquiler convencional",
      saasTitle: "POS y apps SaaS por suscripción",
      oneTimeBadge: "Recomendado",
      oneTimeTitle: "Strata Labs (Pago Único)",
      oneTimeSub: "Un solo pago · 0% alquiler de software",
      oneTimeCta: "Consultar alcance",
      formatsHeading: "Elige el formato de tu sistema",
      formatsNote: "Presupuesto transparente según alcance en el formulario",
      chooseFormat: "Elegir formato",
      faqEyebrow: "FAQ",
      faqTitle: "Preguntas frecuentes",
      faqSub: "Claridad total sobre propiedad del código, hosting, tiempos y garantía.",
      briefBadge: "Brief de proyecto · Respuesta rápida",
      briefTitle: "¿Listo para construir tu propio sistema?",
      briefSub:
        "Completa este breve formulario para enviar un resumen estructurado por WhatsApp y conversar gratis sobre tu flujo de trabajo sin límite de tiempo.",
      briefSubmit: "Enviar brief por WhatsApp",
      backToBio: "Volver al Bio Hub",
      aiLauncher: "Preguntar a Strata AI",
    },
  },
  ms: {
    nav: {
      linkBio: "Pautan Bio",
      liveWork: "Sistem Live",
      ownership: "Beli Putus vs SaaS",
      process: "Aliran Kerja",
      faq: "Soalan Lazim",
      ctaWa: "Rundingan WA",
    },
    bio: {
      availability: "Slot Projek Dibuka",
      tagline:
        "Sistem perniagaan, papan pemuka untung, dan AI khas milik penuh tanpa yuran langganan.",
      ctaWa: "Runding melalui WhatsApp",
      studioLabel: "Laman Utama & Portfolio",
      studioDesc: "Lihat 4 sistem langsung, kalkulator penjimatan, dan borang projek.",
      demosHeading: "4 Demo Langsung · Percuma Dicuba",
      caseStudies: "Kajian Kes →",
      footer: "© 2026 Strata Labs. Bayar sekali, milik penuh.",
    },
    hero: {
      badge: "Studio sistem perniagaan & AI",
      headline: "Sistem perniagaan, papan pemuka untung, dan AI khas milik syarikat anda",
      subBeforeName: "Bersama",
      subMiddle:
        "di Strata Labs, urus kos 3 teras, POS masa nyata, menu digital QRIS, dan laporan untung rugi dalam satu ekosistem.",
      subBold: "Bayar sekali di awal tanpa yuran langganan bulanan.",
      ctaDemos: "Lihat 4 sistem live",
      ctaDiscuss: "Bincang projek",
      trust1: "0% Yuran Sewa Bulanan",
      trust2: "Pangkalan Data Peribadi",
      trust3: "Dalam Talian & Lapangan",
    },
    sections: {
      ecosystemEyebrow: "Ekosistem produksi langsung",
      ecosystemTitle: "Empat sistem sebenar yang sedia diuji hari ini",
      ecosystemSub:
        "Setiap produk di bawah boleh diuji terus dalam mod simulasi selamat untuk melihat logik kewangan dan AI kami.",
      caseStudyBtn: "Kajian Kes",
      openDemoBtn: "Buka Demo",
      beamEyebrow: "Seni bina bersepadu",
      beamTitle: "Satu aliran data dari pesanan pelanggan hingga untung bersih",
      beamSub:
        "Menu Digital AI, MarginLab, dan ServeCore POS berhubung automatik menghasilkan laporan untung rugi serta cadangan AI Copilot.",
      ownershipTitle: "Bayar sekali, miliki sepenuhnya sebagai aset perniagaan",
      ownershipSub:
        "Hentikan pembayaran sewa perisian bulanan yang meningkat setiap tahun. Bina sistem mengikut SOP perniagaan anda.",
      ownershipNote: "Telus tanpa yuran lesen bulanan",
      saasEyebrow: "Model sewaan konvensional",
      saasTitle: "Aplikasi POS & SaaS langganan",
      oneTimeBadge: "Disyorkan",
      oneTimeTitle: "Strata Labs (Beli Putus)",
      oneTimeSub: "Bayar 1× di awal · 0% sewa perisian",
      oneTimeCta: "Runding skema projek",
      formatsHeading: "Pilih format sistem yang diperlukan",
      formatsNote: "Anggaran kos telus mengikut skop di borang projek",
      chooseFormat: "Pilih format ini",
      faqEyebrow: "Soalan lazim",
      faqTitle: "Soalan yang sering ditanya",
      faqSub: "Ketelusan penuh mengenai hak milik kod, kos awan, tempoh siap, dan jaminan.",
      briefBadge: "Ringkasan projek · Pantas",
      briefTitle: "Ingin sistem serupa untuk perniagaan anda?",
      briefSub:
        "Isi ringkasan singkat ini agar mesej anda diformat kemas ke WhatsApp untuk sesi perbincangan & audit aliran kerja percuma tanpa had masa.",
      briefSubmit: "Hantar brief via WhatsApp",
      backToBio: "Kembali ke Pautan Bio",
      aiLauncher: "Tanya Strata AI",
    },
  },
};
