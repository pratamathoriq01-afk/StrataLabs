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
      liveWork: "Karya Live",
      ownership: "Beli Putus vs SaaS",
      process: "Alur Kerja",
      faq: "FAQ",
      ctaWa: "Konsultasi WA",
    },
    bio: {
      availability: "Slot Proyek Q1 2027 Tersedia",
      tagline: "Sistem Bisnis, Dashboard Profit & AI Custom — Tanpa Langganan.",
      ctaWa: "Konsultasi via WhatsApp",
      studioLabel: "Website Utama & Portofolio",
      studioDesc:
        "Lihat 4 karya live, kalkulator hemat Beli Putus vs SaaS, & form brief proyek.",
      demosHeading: "4 Demo Live · Gratis Dicoba",
      caseStudies: "Studi Kasus →",
      footer: "© 2026 Strata Labs · Bayar Sekali, Bebas Langganan",
    },
    hero: {
      badge: "Founder-Led Portfolio & AI Systems Studio",
      headline: "Membangun Sistem Bisnis, Dashboard Profit & AI Custom.",
      subBeforeName: "Saya",
      subMiddle:
        ", founder Strata Labs. Merancang dan membangun sistem web, analitik profit SAK EMKM, serta automasi AI yang benar-benar dipakai bisnis —",
      subBold: "100% jadi aset milik Anda tanpa biaya langganan bulanan.",
      ctaDemos: "Lihat 4 Karya Live",
      ctaDiscuss: "Diskusi Proyek",
      trust1: "0% Biaya Sewa Bulanan",
      trust2: "Database Privat Klien",
      trust3: "Malang, Surabaya & Remote ID",
    },
    sections: {
      ecosystemEyebrow: "Karya & Ekosistem Live",
      ecosystemTitle: "4 Sistem Nyata yang Sudah Beroperasi.",
      ecosystemSub:
        "Bukan sekadar mockup statis. Setiap produk di bawah dapat langsung Anda uji dalam mode simulasi aman untuk melihat kualitas logika finansial, data, dan AI kami.",
      caseStudyBtn: "Detail Studi Kasus",
      openDemoBtn: "Buka Demo",
      beamEyebrow: "Arsitektur Terintegrasi",
      beamTitle: "Satu Aliran Data, Dari Pelanggan Hingga Laba Bersih.",
      beamSub:
        "Lihat bagaimana Menu Digital AI, MarginLab HPP, dan ServeCore POS terhubung otomatis menghasilkan laporan PSAK 118 dan insight AI Copilot.",
      ownershipTitle: "Bayar Sekali. Jadi Aset Bisnis Anda.",
      ownershipSub:
        "Berhenti membayar biaya langganan software per outlet yang terus membengkak setiap tahun. Bangun sistem yang tunduk pada SOP usaha Anda dan 100% Anda miliki.",
      ownershipNote: "Transparan · Tanpa Biaya Lisensi Bulanan",
      saasEyebrow: "Model Sewa Konvensional",
      saasTitle: "Aplikasi Kasir & SaaS Langganan",
      oneTimeBadge: "Rekomendasi Aset",
      oneTimeTitle: "Strata Labs — Beli Putus",
      oneTimeSub: "Bayar 1× di Awal · 0% Biaya Sewa Software",
      oneTimeCta: "Konsultasi Skema Proyek",
      formatsHeading: "Pilih Format Sistem yang Dibutuhkan",
      formatsNote: "Estimasi biaya disesuaikan ruang lingkup di Project Brief Form",
      chooseFormat: "Pilih format ini",
      faqEyebrow: "FAQ",
      faqTitle: "Pertanyaan yang Sering Diajukan",
      faqSub:
        "Transparansi penuh soal skema beli putus, biaya infrastruktur pihak ketiga, dan pendampingan tim Anda.",
      briefBadge: "DISKUSI PROYEK · RESPON CEPAT",
      briefTitle: "Ingin Sistem Serupa untuk Bisnis Anda?",
      briefSub:
        "Isi brief singkat di samping. Pesan Anda otomatis terformat rapi ke WhatsApp Thoriq untuk diskusi & bedah alur gratis 15 menit—tanpa komitmen awal.",
      briefSubmit: "Kirim Brief via WhatsApp",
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
      availability: "Q1 2027 Project Slots Open",
      tagline: "Business Systems, Profit Dashboards & Custom AI — Zero Subscriptions.",
      ctaWa: "Consult via WhatsApp",
      studioLabel: "Main Studio & Portfolio",
      studioDesc:
        "Explore 4 live systems, One-Time vs SaaS savings calculator, & project brief.",
      demosHeading: "4 Live Demos · Free to Try",
      caseStudies: "Case Studies →",
      footer: "© 2026 Strata Labs · One-Time Payment, Full Ownership",
    },
    hero: {
      badge: "Founder-Led Portfolio & AI Systems Studio",
      headline: "Engineering Business Systems, Profit Dashboards & Custom AI.",
      subBeforeName: "I'm",
      subMiddle:
        ", founder of Strata Labs. Designing and building real web applications, SAK EMKM profit analytics, and practical AI automations —",
      subBold: "100% owned as your business asset with zero monthly software fees.",
      ctaDemos: "Explore 4 Live Systems",
      ctaDiscuss: "Discuss a Project",
      trust1: "0% Monthly License Fees",
      trust2: "100% Private Client DB",
      trust3: "East Java & Global Remote",
    },
    sections: {
      ecosystemEyebrow: "Live Production Ecosystem",
      ecosystemTitle: "4 Real Systems Already Built & Testable.",
      ecosystemSub:
        "Not static mockups. Every product below is live in safe demo mode so you can inspect our financial logic, data engineering, and AI UX firsthand.",
      caseStudyBtn: "Case Study",
      openDemoBtn: "Open Demo",
      beamEyebrow: "Connected Architecture",
      beamTitle: "One Seamless Flow, From Order to Net Profit.",
      beamSub:
        "See how AI Digital Menu, MarginLab Costing, and ServeCore POS connect automatically to power PSAK 118 profit reports and AI Copilot insights.",
      ownershipTitle: "Pay Once. Own Your Business Asset.",
      ownershipSub:
        "Stop renting rigid per-outlet software that compounds every year. Build a custom system aligned with your exact SOPs that belongs 100% to your company.",
      ownershipNote: "Transparent · Zero Recurring Software Rent",
      saasEyebrow: "Conventional Rental Model",
      saasTitle: "Subscription POS & SaaS Apps",
      oneTimeBadge: "Asset Recommended",
      oneTimeTitle: "Strata Labs — One-Time Ownership",
      oneTimeSub: "Single Build Fee · 0% Monthly License",
      oneTimeCta: "Discuss Project Scope",
      formatsHeading: "Choose Your System Format",
      formatsNote: "Tailored scope & transparent one-time estimate via Brief Form",
      chooseFormat: "Select format",
      faqEyebrow: "FAQ",
      faqTitle: "Frequently Asked Questions",
      faqSub:
        "Full clarity on one-time ownership, third-party cloud costs, delivery timelines, and post-launch support.",
      briefBadge: "PROJECT BRIEF · FAST RESPONSE",
      briefTitle: "Ready to Build Your Own Business System?",
      briefSub:
        "Fill out the short brief. Your message is formatted cleanly for WhatsApp to book a free 15-minute workflow audit with zero obligation.",
      briefSubmit: "Send Brief via WhatsApp",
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
      availability: "2027 Q1 项目名额开放",
      tagline: "定制商业系统、利润仪表盘与 AI 自动化 — 一次买断无月费。",
      ctaWa: "通过 WhatsApp 咨询",
      studioLabel: "主站与作品集",
      studioDesc: "查看 4 个在线系统、买断对比省钱计算器与项目需求表。",
      demosHeading: "4 个在线演示 · 免费体验",
      caseStudies: "案例详情 →",
      footer: "© 2026 Strata Labs · 一次付费，永久拥有",
    },
    hero: {
      badge: "创始人主导 · 商业系统与 AI 工作室",
      headline: "打造专属商业系统、利润分析看板与定制 AI。",
      subBeforeName: "我是",
      subMiddle:
        "，Strata Labs 创始人。专注构建实战级 Web 应用、成本利润引擎与 AI 自动化系统 —",
      subBold: "代码与数据库 100% 归您所有，告别按月订阅费用。",
      ctaDemos: "体验 4 个在线系统",
      ctaDiscuss: "咨询定制项目",
      trust1: "0% 软件月租费",
      trust2: "客户私有数据库",
      trust3: "印尼本地与全球远程",
    },
    sections: {
      ecosystemEyebrow: "实战在线生态",
      ecosystemTitle: "4 套已上线可立即体验的真实系统。",
      ecosystemSub:
        "绝非静态原型。以下每个产品均可进入安全演示模式，亲身检验我们的财务逻辑、数据工程与 AI 体验。",
      caseStudyBtn: "查看案例",
      openDemoBtn: "打开演示",
      beamEyebrow: "一体化数据架构",
      beamTitle: "从顾客下单到净利润报表，全流程自动打通。",
      beamSub:
        "展示 AI 点餐菜单、MarginLab 成本核算与 ServeCore POS 如何无缝协同，实时生成财务报表与 AI 经营建议。",
      ownershipTitle: "一次买断，沉淀为企业数字资产。",
      ownershipSub:
        "停止按门店永久支付软件月租。为您量身定制贴合业务流程的系统，代码与数据完全掌握在自己手中。",
      ownershipNote: "透明报价 · 无隐性订阅费",
      saasEyebrow: "传统按月租用模式",
      saasTitle: "订阅制收银与 SaaS 软件",
      oneTimeBadge: "资产推荐方案",
      oneTimeTitle: "Strata Labs — 一次买断制",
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
        "填写简短需求，系统将自动整理并跳转 WhatsApp，免费预约 15 分钟流程诊断。",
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
      availability: "2027 Q1 案件受付中",
      tagline: "業務システム・利益分析ダッシュボード・カスタムAI — 月額不要の買い切り型。",
      ctaWa: "WhatsAppで相談する",
      studioLabel: "メインスタジオ & 実績",
      studioDesc: "4つの稼働システム、コスト削減試算ツール、お問い合わせフォームを見る。",
      demosHeading: "4つのライブデモ · 無料体験",
      caseStudies: "事例詳細 →",
      footer: "© 2026 Strata Labs · 買い切り型・自社資産化",
    },
    hero: {
      badge: "ファウンダー主導 · 業務システム & AIスタジオ",
      headline: "業務システム・利益ダッシュボード・独自AIを構築。",
      subBeforeName: "Strata Labs代表の",
      subMiddle:
        "です。原価計算・リアルタイムPOS・AI自動化まで、現場で実際に使えるWebシステムを設計・開発 —",
      subBold: "月額ライセンス不要、100%自社資産として所有できます。",
      ctaDemos: "4つの実績を試す",
      ctaDiscuss: "プロジェクトを相談",
      trust1: "月額ソフト利用料 0%",
      trust2: "専有プライベートDB",
      trust3: "東ジャワ拠点・全国リモート",
    },
    sections: {
      ecosystemEyebrow: "稼働中のエコシステム",
      ecosystemTitle: "今すぐ操作できる4つの実稼働システム。",
      ecosystemSub:
        "モックアップではありません。安全なデモ環境で会計ロジック、データ処理、AI機能を直接お試しいただけます。",
      caseStudyBtn: "導入事例",
      openDemoBtn: "デモを開く",
      beamEyebrow: "統合アーキテクチャ",
      beamTitle: "注文から純利益レポートまで、ひとつのデータフローで完結。",
      beamSub:
        "AIデジタルメニュー、MarginLab原価計算、ServeCore POSが連携し、損益レポートとAI経営提案を自動生成します。",
      ownershipTitle: "一度の投資で、自社の資産に。",
      ownershipSub:
        "店舗ごとに膨らみ続ける月額課金から解放され、自社オペレーションに最適化されたシステムを所有しませんか。",
      ownershipNote: "明朗会計 · 月額ライセンス不要",
      saasEyebrow: "従来の月額レンタル型",
      saasTitle: "サブスク型POS・SaaSアプリ",
      oneTimeBadge: "資産化おすすめ",
      oneTimeTitle: "Strata Labs — 買い切り開発",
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
        "簡単なヒアリング内容を入力するとWhatsApp用に整形され、15分の無料業務診断をご予約いただけます。",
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
      availability: "2027 Q1 프로젝트 예약 가능",
      tagline: "맞춤형 비즈니스 시스템, 수익 대시보드 & AI — 월 구독료 없음.",
      ctaWa: "WhatsApp으로 상담하기",
      studioLabel: "메인 스튜디오 & 포트폴리오",
      studioDesc: "4개 라이브 시스템, 구독 절감 계산기 및 프로젝트 문의 확인.",
      demosHeading: "4개 라이브 데모 · 무료 체험",
      caseStudies: "사례 보기 →",
      footer: "© 2026 Strata Labs · 1회 결제, 100% 자산 소유",
    },
    hero: {
      badge: "파운더 주도 · 비즈니스 & AI 시스템 스튜디오",
      headline: "비즈니스 시스템, 수익 대시보드 & 맞춤 AI 구축.",
      subBeforeName: "Strata Labs 대표",
      subMiddle:
        "입니다. 실제 매장과 기업에서 바로 쓰는 원가 분석, 실시간 POS, AI 자동화 시스템을 설계·개발합니다 —",
      subBold: "월 구독료 없이 100% 귀사의 디지털 자산으로 소유하세요.",
      ctaDemos: "4개 라이브 시스템 체험",
      ctaDiscuss: "프로젝트 상담",
      trust1: "월 소프트웨어 구독료 0%",
      trust2: "100% 전용 데이터베이스",
      trust3: "동자바 현지 & 원격 지원",
    },
    sections: {
      ecosystemEyebrow: "라이브 에코시스템",
      ecosystemTitle: "지금 바로 테스트할 수 있는 4개의 실제 시스템.",
      ecosystemSub:
        "단순 시안이 아닙니다. 안전한 샌드박스 데모 모드에서 재무 로직과 AI 자동화 품질을 직접 확인해 보세요.",
      caseStudyBtn: "상세 사례",
      openDemoBtn: "데모 열기",
      beamEyebrow: "통합 데이터 아키텍처",
      beamTitle: "고객 주문부터 순이익 리포트까지 하나의 흐름으로.",
      beamSub:
        "AI 디지털 메뉴, MarginLab 원가 엔진, ServeCore POS가 실시간 연동되어 손익 리포트와 AI 인사이트를 생성합니다.",
      ownershipTitle: "한 번의 결제로, 완전한 기업 자산으로.",
      ownershipSub:
        "매장마다 매년 누적되는 월 구독료를 멈추고, 우리 비즈니스 SOP에 딱 맞는 시스템을 직접 소유하세요.",
      ownershipNote: "투명한 견적 · 월 라이선스 비용 없음",
      saasEyebrow: "기존 월 구독 임대 모델",
      saasTitle: "구독형 POS & SaaS 앱",
      oneTimeBadge: "자산 소유 추천",
      oneTimeTitle: "Strata Labs — 일시불 소유권",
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
        "간단한 브리프를 작성하면 WhatsApp 메시지로 자동 정리되어 15분 무료 업무 진단을 바로 예약할 수 있습니다.",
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
      availability: "مقاعد مشاريع الربع الأول 2027 متاحة",
      tagline: "أنظمة أعمال، لوحات أرباح وذكاء اصطناعي مخصص — بدون اشتراكات شهرية.",
      ctaWa: "تواصل عبر واتساب",
      studioLabel: "الموقع الرئيسي ومعرض الأعمال",
      studioDesc: "استكشف 4 أنظمة حية، حاسبة التوفير، ونموذج طلب المشروع.",
      demosHeading: "4 عروض تفاعلية · تجربة مجانية",
      caseStudies: "دراسات الحالة ←",
      footer: "© 2026 Strata Labs · دفع لمرة واحدة، ملكية كاملة",
    },
    hero: {
      badge: "استوديو أنظمة الأعمال والذكاء الاصطناعي",
      headline: "نبني أنظمة الأعمال ولوحات الأرباح والذكاء الاصطناعي المخصص.",
      subBeforeName: "أنا",
      subMiddle:
        "، مؤسس Strata Labs. أصمم وأبني تطبيقات ويب وتحليلات ربحية وأتمتة ذكاء اصطناعي عملية —",
      subBold: "تمتلكها كأصل خاص بشركتك بنسبة 100% دون رسوم اشتراك شهرية.",
      ctaDemos: "استكشف 4 أنظمة حية",
      ctaDiscuss: "ناقش مشروعك",
      trust1: "0% رسوم ترخيص شهرية",
      trust2: "قاعدة بيانات خاصة للعميل",
      trust3: "جاوة الشرقية وعمل عن بُعد",
    },
    sections: {
      ecosystemEyebrow: "منظومة الأنظمة الحية",
      ecosystemTitle: "4 أنظمة حقيقية جاهزة للتجربة اليوم.",
      ecosystemSub:
        "ليست مجرد تصاميم ثابتة. يمكنك تجربة كل منتج في وضع المحاكاة الآمن لاختبار المنطق المالي والذكاء الاصطناعي بنفسك.",
      caseStudyBtn: "تفاصيل المشروع",
      openDemoBtn: "افتح العرض",
      beamEyebrow: "بنية مترابطة",
      beamTitle: "تدفق بيانات واحد من طلب العميل حتى صافي الربح.",
      beamSub:
        "شاهد كيف تتكامل القائمة الذكية وحاسبة التكاليف ونظام نقاط البيع لتوليد التقارير المالية وتوصيات الذكاء الاصطناعي تلقائياً.",
      ownershipTitle: "ادفع مرة واحدة. امتلك نظامك للأبد.",
      ownershipSub:
        "توقف عن دفع اشتراكات شهرية متزايدة لكل فرع، وامتلك نظاماً مصمماً خصيصاً لإجراءات عملك.",
      ownershipNote: "شفافية تامة · بدون إيجار شهري للبرنامج",
      saasEyebrow: "نموذج الإيجار التقليدي",
      saasTitle: "تطبيقات الكاشير بالاشتراك الشهري",
      oneTimeBadge: "الخيار الموصى به",
      oneTimeTitle: "Strata Labs — تملك لمرة واحدة",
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
        "املأ النموذج المختصر لتنسيق رسالتك تلقائياً إلى واتساب وحجز جلسة تشخيص مجانية لمدة 15 دقيقة.",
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
      availability: "Cupos Q1 2027 Disponibles",
      tagline: "Sistemas de Negocio, Dashboards de Margen e IA a Medida — Sin Suscripciones.",
      ctaWa: "Consultar por WhatsApp",
      studioLabel: "Estudio Principal y Portafolio",
      studioDesc: "Explora 4 sistemas en vivo, calculadora de ahorro y formulario de proyecto.",
      demosHeading: "4 Demos Interactivos · Gratis",
      caseStudies: "Casos de Estudio →",
      footer: "© 2026 Strata Labs · Pago Único, Propiedad Total",
    },
    hero: {
      badge: "Estudio de Sistemas de Negocio e IA",
      headline: "Construimos Sistemas de Negocio, Dashboards de Margen e IA a Medida.",
      subBeforeName: "Soy",
      subMiddle:
        ", fundador de Strata Labs. Diseño y desarrollo aplicaciones web, analítica financiera y automatización con IA real —",
      subBold: "100% de tu propiedad sin cuotas mensuales de software.",
      ctaDemos: "Ver 4 Sistemas en Vivo",
      ctaDiscuss: "Hablar de tu Proyecto",
      trust1: "0% Cuotas Mensuales",
      trust2: "Base de Datos Privada",
      trust3: "Indonesia y Remoto Global",
    },
    sections: {
      ecosystemEyebrow: "Ecosistema en Producción",
      ecosystemTitle: "4 Sistemas Reales Listos para Probar Hoy.",
      ecosystemSub:
        "No son simples maquetas. Cada producto puede probarse en modo simulación seguro para validar nuestra lógica financiera e IA.",
      caseStudyBtn: "Ver Caso",
      openDemoBtn: "Abrir Demo",
      beamEyebrow: "Arquitectura Conectada",
      beamTitle: "Un Solo Flujo de Datos, Del Pedido a la Utilidad Neta.",
      beamSub:
        "Observa cómo el Menú Digital IA, MarginLab y ServeCore POS se conectan para generar reportes financieros e insights de IA al instante.",
      ownershipTitle: "Paga Una Vez. Hazlo Activo de tu Negocio.",
      ownershipSub:
        "Deja de alquilar software rígido por sucursal cada mes y construye un sistema adaptado a tus procesos que sea 100% tuyo.",
      ownershipNote: "Transparente · Sin Rentas Mensuales",
      saasEyebrow: "Modelo de Alquiler Convencional",
      saasTitle: "POS y Apps SaaS por Suscripción",
      oneTimeBadge: "Recomendado",
      oneTimeTitle: "Strata Labs — Pago Único",
      oneTimeSub: "Un Solo Pago · 0% Alquiler de Software",
      oneTimeCta: "Consultar Alcance",
      formatsHeading: "Elige el Formato de tu Sistema",
      formatsNote: "Presupuesto transparente según alcance en el formulario",
      chooseFormat: "Elegir formato",
      faqEyebrow: "FAQ",
      faqTitle: "Preguntas Frecuentes",
      faqSub: "Claridad total sobre propiedad del código, hosting, tiempos y garantía.",
      briefBadge: "BRIEF DE PROYECTO · RESPUESTA RÁPIDA",
      briefTitle: "¿Listo para Construir tu Propio Sistema?",
      briefSub:
        "Completa este breve formulario para enviar un resumen estructurado por WhatsApp y agendar 15 minutos de diagnóstico gratis.",
      briefSubmit: "Enviar Brief por WhatsApp",
      backToBio: "Volver al Bio Hub",
      aiLauncher: "Preguntar a Strata AI",
    },
  },
  ms: {
    nav: {
      linkBio: "Pautan Bio",
      liveWork: "Karya Live",
      ownership: "Beli Putus vs SaaS",
      process: "Aliran Kerja",
      faq: "Soalan Lazim",
      ctaWa: "Rundingan WA",
    },
    bio: {
      availability: "Slot Projek Q1 2027 Dibuka",
      tagline: "Sistem Perniagaan, Papan Pemuka Untung & AI Khas — Tanpa Langganan.",
      ctaWa: "Runding melalui WhatsApp",
      studioLabel: "Laman Utama & Portfolio",
      studioDesc: "Lihat 4 sistem langsung, kalkulator penjimatan & borang projek.",
      demosHeading: "4 Demo Langsung · Percuma Dicuba",
      caseStudies: "Kajian Kes →",
      footer: "© 2026 Strata Labs · Bayar Sekali, Milik Penuh",
    },
    hero: {
      badge: "Studio Portfolio & Sistem AI Diterajui Pengasas",
      headline: "Membina Sistem Perniagaan, Papan Pemuka Untung & AI Khas.",
      subBeforeName: "Saya",
      subMiddle:
        ", pengasas Strata Labs. Mereka bentuk dan membina aplikasi web, analitik margin, serta automasi AI yang benar-benar digunakan perniagaan —",
      subBold: "100% menjadi aset perniagaan anda tanpa yuran langganan bulanan.",
      ctaDemos: "Lihat 4 Karya Live",
      ctaDiscuss: "Bincang Projek",
      trust1: "0% Yuran Sewa Bulanan",
      trust2: "Pangkalan Data Peribadi",
      trust3: "Jawa Timur & Jarak Jauh",
    },
    sections: {
      ecosystemEyebrow: "Ekosistem Produksi Langsung",
      ecosystemTitle: "4 Sistem Sebenar yang Sedia Diuji Hari Ini.",
      ecosystemSub:
        "Bukan sekadar lakaran statik. Setiap produk di bawah boleh diuji terus dalam mod simulasi selamat untuk melihat logik kewangan dan AI kami.",
      caseStudyBtn: "Kajian Kes",
      openDemoBtn: "Buka Demo",
      beamEyebrow: "Seni Bina Bersepadu",
      beamTitle: "Satu Aliran Data, Dari Pesanan Hingga Untung Bersih.",
      beamSub:
        "Lihat bagaimana Menu Digital AI, MarginLab dan ServeCore POS berhubung automatik menghasilkan laporan untung rugi serta cadangan AI Copilot.",
      ownershipTitle: "Bayar Sekali. Jadi Aset Perniagaan Anda.",
      ownershipSub:
        "Hentikan pembayaran sewa perisian bulanan yang meningkat setiap tahun. Bina sistem mengikut SOP perniagaan anda dan miliki 100%.",
      ownershipNote: "Telus · Tiada Yuran Lesen Bulanan",
      saasEyebrow: "Model Sewaan Konvensional",
      saasTitle: "Aplikasi POS & SaaS Langganan",
      oneTimeBadge: "Disyorkan",
      oneTimeTitle: "Strata Labs — Beli Putus",
      oneTimeSub: "Bayar 1× di Awal · 0% Sewa Perisian",
      oneTimeCta: "Runding Skema Projek",
      formatsHeading: "Pilih Format Sistem Diperlukan",
      formatsNote: "Anggaran kos telus mengikut skop di Borang Projek",
      chooseFormat: "Pilih format ini",
      faqEyebrow: "Soalan Lazim",
      faqTitle: "Soalan yang Sering Ditanya",
      faqSub: "Ketelusan penuh mengenai hak milik kod, kos awan, tempoh siap dan jaminan.",
      briefBadge: "RINGKASAN PROJEK · PANTAS",
      briefTitle: "Ingin Sistem Serupa untuk Perniagaan Anda?",
      briefSub:
        "Isi ringkasan singkat ini. Mesej anda diformat kemas ke WhatsApp untuk sesi audit aliran kerja percuma selama 15 minit.",
      briefSubmit: "Hantar Brief via WhatsApp",
      backToBio: "Kembali ke Pautan Bio",
      aiLauncher: "Tanya Strata AI",
    },
  },
};
