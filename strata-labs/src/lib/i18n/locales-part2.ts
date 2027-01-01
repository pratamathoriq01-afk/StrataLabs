import type { FullContentCopy } from "./content-types";

export const CONTENT_PART_2: Record<"zh" | "ja" | "ko" | "ar", FullContentCopy> = {
  zh: {
    hub: {
      enterStudioBtn: "进入主站与作品集",
      sendBriefBtn: "提交项目需求",
      openDemoShort: "打开演示",
      caseStudyShort: "查看案例",
      kpiSystems: "4 套在线系统",
      kpiZeroRent: "0% 软件月租",
      kpiStandard: "100% 客户所有",
      aiStripTitle: "不确定哪套系统最适合您的业务？",
      aiStripSub: "24/7 实时咨询报价区间、功能与买断省钱对比。",
      aiStripBtn: "咨询 Strata AI",
      trustCaption: "100% 客户独享资产 · 私有数据库",
    },
    marquee: [
      "SAK EMKM 会计成本标准",
      "PSAK 118 (2027) 损益利润报表",
      "餐饮 PB1 税费自动拆分",
      "841+ 印尼上市股 · 零假数据",
      "动态 QRIS 即时扫码支付",
      "58mm / 80mm 热敏小票打印",
      "AI 点餐助手与经营副驾驶",
      "0% 软件月租 · 一次买断",
    ],
    showcase: {
      topBadge: "4 套交互演示随时体验",
      openDemo: "打开在线演示",
      caseStudy: "查看案例详情",
      autoSlideActive: "每 5.5 秒自动轮播",
      autoSlidePaused: "自动轮播已暂停",
      autoSlideHover: "鼠标悬停时已暂停",
      bottomTag: "0% 月租费 · 客户私有数据库",
      stats: {
        marginlab: {
          stat1Label: "示例单份成本",
          stat2Label: "外卖单份净利",
          stat2Text: "+Rp 15,470 安全",
        },
        equilens: {
          stat1Label: "覆盖印尼上市股",
          stat2Label: "分析深度",
          stat2Text: "30 指标 · 实时图表",
        },
        "menu-digital": {
          stat1Label: "可测试菜品",
          stat2Label: "POS 实时同步",
          stat2Text: "QRIS 与厨房直连",
        },
        "kasir-pos": {
          stat1Label: "模拟营业额",
          stat2Label: "预估净利润",
          stat2Text: "+Rp 428,800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline: "三支柱成本核算器、外卖平台促销净利模拟与 AI 顾问",
        shortBenefit: "免费成本与外卖促销模拟",
        highlightMetric: "SAK EMKM 标准 • 安全沙盒演示",
      },
      equilens: {
        tagline: "841+ 印尼证券交易所 (IDX) 上市公司深度分析与对比终端",
        shortBenefit: "841+ 印尼股票分析终端",
        highlightMetric: "841+ 上市股 • 30 项基本面指标",
      },
      "menu-digital": {
        tagline: "餐饮即时点单目录、动态 QRIS 支付与 24/7 AI 点餐助手",
        shortBenefit: "餐饮点单与 AI 助手模拟",
        highlightMetric: "24 小时沙盒演示 • QRIS 与 AI 助手",
      },
      "kasir-pos": {
        tagline: "实时收银 POS、PSAK 118 利润报表与 AI 经营决策摘要",
        shortBenefit: "POS、PSAK 118 与 AI 副驾驶",
        highlightMetric: "ServeCore v4.2 • 安全沙盒演示",
      },
    },
    pillars: {
      eyebrow: "三大核心 · 一体化生态",
      title: "以财务与商业逻辑构建，绝非花瓶界面。",
      hint: "点击卡片查看系统落地细节",
      detailPrefix: "核心详情",
      problemHeading: "我们解决的经营痛点",
      deliverablesHeading: "正式上线交付内容",
      openDetail: "查看详情",
      closeDetail: "收起详情",
      discussBtn: "咨询此模块",
      items: [
        {
          summary:
            "融合真实财务管理逻辑、三支柱成本核算、税费拆分与现金流透明化，而非单纯的界面开发。",
          businessProblem:
            "大多数软件只记录毛流水，老板月底才发现 20% 外卖抽成、无底线满减与燃气耗材正在吞噬净利润。",
          deliverables: [
            "三支柱纯成本核算引擎（主料、变动能耗、包装耗材）",
            "堂食价与外卖价自动测算 + 促销活动真实到手净利模拟",
            "符合 SAK EMKM 与 PSAK 118 标准的自动损益表",
            "10% 餐饮税自动隔离与负毛利菜品预警",
          ],
          proofLabel: "查看 MarginLab 案例",
        },
        {
          summary:
            "实时收银 POS、动态 QRIS 点单与运营看板，紧密贴合收银员、后厨与老板的真实工作流。",
          businessProblem:
            "按月订阅的收银软件每家门店每年持续消耗大笔租金，却无法灵活适配门店专属 SOP 与配料规则。",
          deliverables: [
            "动态 QRIS 数字菜单，顾客下单直推后厨与收银队列",
            "极速收银 POS，支持键盘快捷键与 58mm 热敏小票打印",
            "库存开关、加料规格与多角色权限（老板/店长/收银）",
            "一次买断制：100% 源码与私有数据库归企业所有",
          ],
          proofLabel: "查看 ServeCore POS 案例",
        },
        {
          summary:
            "大规模数据工程与实用 AI 智能体，将每日交易数据直接转化为清晰的经营行动建议。",
          businessProblem:
            "交易数据堆积在表格里无人分析，客服和店员每天疲于重复回答顾客相同的问题。",
          deliverables: [
            "AI 经营日报：自动汇总净利润、热销菜品与套餐组合建议",
            "24/7 AI 点餐助手：智能推荐菜品并自动提升客单价",
            "多数据源实时分析看板与严格数据校验机制",
            "AI 严格绑定企业官方目录与 SOP（杜绝胡编乱造）",
          ],
          proofLabel: "查看 EquiLens 案例",
        },
      ],
    },
    beam: {
      input1Eyebrow: "输入 01 · 顾客端",
      input1Title: "AI 数字菜单 & QRIS",
      input2Eyebrow: "输入 02 · 配方成本",
      input2Title: "MarginLab 三支柱成本",
      coreEyebrow: "核心引擎 · 实时同步",
      coreSub: "私有数据库 · 0% 软件月租",
      output1Eyebrow: "输出 01 · 财务核算",
      output1Title: "PSAK 118 损益 & PB1 税",
      output2Eyebrow: "输出 02 · 经营决策",
      output2Title: "AI 经营副驾驶",
    },
    ownership: {
      tabStrata: "Strata Labs (买断)",
      tabSaas: "SaaS 月租",
      saasPrice: "每店每月 Rp 249k–999k 永久续费",
      saasSubnote: "（单店两年累计 Rp 6–24M 且无任何所有权）",
      saasBullets: [
        "按门店和设备持续收取月度软件租金",
        "功能僵化，只能迁就软件商固定模板",
        "经营数据被锁定在第三方平台内部",
        "缺乏三支柱成本引擎与定制 AI 流程",
      ],
      strataBullets: [
        "100% 源码与私有数据库永久归贵司所有",
        "流程与财务报表完全按企业 SOP 量身定制",
        "原生集成成本核算引擎与 AI 经营副驾驶",
        "开分店扩展零额外软件授权费",
      ],
    },
    calculator: {
      eyebrow: "省钱计算器 · 买断 vs 订阅制",
      title: "测算一次买断能帮您省下多少软件月租。",
      sub: "拖动门店数量与使用年限，直观对比 SaaS 按月累计租金与 Strata Labs 一次买断方案。",
      tierPro: "标准版 Pro",
      tierPrime: "旗舰版 Prime",
      outletsLabel: "门店 / 分店数量",
      outletUnit: "家门店",
      yearsLabel: "使用周期",
      yearUnit: "年",
      monthUnit: "个月",
      refSaasLabel: "对比 SaaS 月租标准",
      onetimeBuildLabel: "Strata Labs 买断参考价",
      totalSaasLabel: "SaaS 累计租金",
      breakEvenLabel: "预计回本周期",
      netSavingsLabel: "预计净节省费用",
      netSavingsSub: "外加 100% 源码与私有数据库永久所有权。",
      footnote: "以上为示例测算；最终报价视具体业务范围而定。",
      cta: "获取我的专属报价",
    },
    formats: [
      {
        title: "利润分析看板与自动报表",
        duration: "约 1–2 周",
        description:
          "实时掌控三支柱成本、外卖促销净利与每日销售汇总，告别繁琐手工表格。",
      },
      {
        title: "定制收银 POS 与 AI 数字菜单",
        duration: "约 2–3 周",
        description:
          "专为咖啡馆、餐厅与零售打造，支持实时收银、动态 QRIS 与损益表，零月租。",
      },
      {
        title: "企业运营 Web 应用系统",
        duration: "约 2–4 周",
        description:
          "订单管理、原料库存、客户门户或轻量 CRM，严格贴合贵司内部流程。",
      },
      {
        title: "业务自动化与定制 AI 智能体",
        duration: "按需定制",
        description:
          "24/7 AI 销售与客服智能体、自动化内容工厂（短视频与图文）、AI 点餐顾问与基于官方数据的每日财务摘要。",
      },
    ],
    process: {
      eyebrow: "合作流程",
      title: "从需求梳理到资产交付，全程清晰可控。",
      hint: "点击各阶段查看具体交付物",
      stepBadge: "阶段",
      prepHeading: "您需要准备的内容",
      outputHeading: "您将收到的具体成果",
      activeLabel: "当前查看",
      detailLabel: "查看详情",
      nextStepLabel: "查看下一阶段",
      doneNote: "✓ 100% 数字资产正式移交归您所有",
      startStep1Btn: "从阶段 01 开始",
      steps: [
        {
          title: "提交需求与免费深度沟通",
          summary: "通过 WhatsApp 或简短通话，梳理您的运营痛点与利润流失环节。",
          duration: "15–30 分钟（免费）",
          clientPrep: "简单介绍当前销售流程、小票/菜单示例以及最耗时的日常工作。",
          outputs: [
            "快速诊断利润漏洞与运营效率瓶颈",
            "推荐最精简高效的系统方案，拒绝冗余功能",
            "提供透明的一次性买断预算区间与周期",
          ],
        },
        {
          title: "方案蓝图与透明报价",
          summary: "交付功能清单、界面原型、开发排期与清晰买断总价，无隐藏费用。",
          duration: "1–2 个工作日",
          clientPrep: "确认核心功能范围并支付 50% 首付款，正式启动项目。",
          outputs: [
            "需求范围说明书与 100% 资产所有权条款",
            "界面结构及角色权限预览（老板/管理/收银）",
            "明确里程碑节点与修改边界说明",
          ],
        },
        {
          title: "模块化开发与在线测试",
          summary: "分模块敏捷交付，提供 24 小时可访问的测试链接，手机电脑随时体验。",
          duration: "5–14 个工作日",
          clientPrep: "在门店手机或电脑上实测点单、小票打印与报表，提出微调意见。",
          outputs: [
            "开发全程可随时访问的在线测试环境",
            "品牌深度定制（Logo、配色、58mm 小票、SOP）",
            "交易、成本税费公式与 AI 回复全链路验收",
          ],
        },
        {
          title: "资产移交与团队培训",
          summary: "部署至您的私有云数据库，完整移交源码文档并培训店员顺畅上手。",
          duration: "1 天培训 + 质保",
          clientPrep: "验收满意后支付尾款 50%，并安排 30 分钟店员上手指导。",
          outputs: [
            "完整部署至贵司专属云端与私有数据库",
            "移交完整源码仓库、管理员权限及视频/PDF 指南",
            "上线后技术缺陷保修服务，保障运营无忧",
          ],
        },
      ],
    },
    faq: [
      {
        question: "真的是一次买断、没有任何软件月租费吗？",
        answer:
          "是的，Strata Labs 收取 0% 软件月费。一次性开发完成后，全部代码与数据库归贵司所有；常规中小门店可直接运行在自有免费/低成本云端额度内。",
      },
      {
        question: "与 Majoo 或 Moka 等订阅制收银软件有什么区别？",
        answer:
          "订阅制软件按门店永久月付且模板僵化；Strata Labs 按您的 SOP 定制，内置三支柱成本核算与 AI 副驾驶，只需一次投入即可永久拥有。",
      },
      {
        question: "从启动到上线通常需要多久？",
        answer:
          "依托我们已在 4 套真实系统上验证的核心架构，利润看板约 1–2 周，定制 POS 与数字菜单生态约 2–3 周即可上线。",
      },
      {
        question: "功能和财务报表可以按我们公司的 SOP 定制吗？",
        answer:
          "完全可以。开发前我们会梳理下单动线、员工权限、热敏小票格式与您最习惯阅读的损益表结构。",
      },
      {
        question: "交付后的 Bug 保修与后续支持如何保障？",
        answer:
          "每个项目均包含上线后技术 Bug 修复质保与团队使用指导；未来开新分店或加功能可直接基于您已有的资产平滑扩展。",
      },
    ],
    brief: {
      riskBadgeStrong: "免费不限时流程沟通与演示",
      riskBadgeRest: "无需提前付定金，方案完全契合后再决定合作。",
      checkmarks: [
        "创始人 24 小时内亲自回复沟通",
        "免费流程与利润深度沟通会议",
        "清晰功能蓝图与买断报价，零前期绑定",
      ],
      nameLabel: "您的姓名",
      namePlaceholder: "例如：陈先生",
      bizLabel: "企业名称 / 行业",
      bizPlaceholder: "例如：星禾咖啡 / 餐饮连锁",
      formatLabel: "系统类型",
      budgetLabel: "预算区间",
      notesLabel: "简述您的业务痛点或系统需求",
      notesPlaceholder:
        "例如：希望将 2 家门店的月租收银替换为买断制系统，并自动核算成本与净利润...",
      formatOptions: [
        "利润分析看板与自动报表",
        "定制收银 POS 与 AI 数字菜单",
        "企业运营 Web 应用系统",
        "业务自动化与定制 AI 智能体",
        "暂不确定 / 先免费咨询",
      ],
    },
    ai: {
      closeBtn: "关闭 AI",
      statusOnline: "● 24/7 在线 · 联系前先问 AI",
      bannerTitle: "不确定哪套系统最适合您的业务？",
      bannerSub:
        "随时向 Strata AI 顾问提问，先了解预算区间与系统匹配度，再通过 WhatsApp 联系 Thoriq。",
      bannerCta: "立即咨询 AI 顾问",
      welcome:
        "您好！我是 **Strata AI 顾问**。在直接联系 Thoriq 之前，欢迎随时询问适合您行业的系统方案、买断对比 SaaS、预算范围或开发周期。",
      quickHeading: "快捷提问：",
      quickQuestions: [
        "我经营咖啡馆/餐厅，最适合哪套系统？",
        "一次买断和 Majoo / Moka 有何区别？",
        "大概预算与开发周期是多少？",
        "服务器和域名费用怎么算？",
        "支持线下见面或线上会议吗？",
      ],
      waHandoff: "带着本次对话转至 WhatsApp 联系 Thoriq",
      copyToBrief: "将对话一键填入需求表单",
      chatAttachedBadge: "已附带 AI 对话摘要",
      inputPlaceholder: "询问 POS、成本核算、预算或定制 SOP...",
    },
    enterpriseTrust: {
      eyebrow: "企业级安全与数字资产保障",
      title: "按企业级资产标准交付，彻底告别平台绑定。",
      items: [
        {
          title: "TLS 加密与独立私有库",
          desc: "所有交易与报表通过 HTTPS/TLS 加密存入贵司专属私有数据库，绝不与外部商户混用。",
        },
        {
          title: "100% 源码永久所有权",
          desc: "项目验收后完整移交 Git 代码仓库，成为贵司永久自主可控的数字资产。",
        },
        {
          title: "零供应商锁定",
          desc: "无按店月租费，未来您的内部团队或任何开发者都可随时无缝扩展功能。",
        },
        {
          title: "质保期与团队上手培训",
          desc: "含上线后技术 Bug 修复质保与 30 分钟实操培训，确保收银与管理团队顺畅交接。",
        },
      ],
    },
    footer: {
      studioTagline:
        "专注一次买断制商业系统、利润分析看板与实用定制 AI 的独立工程工作室。",
      colSystems: "在线系统",
      colStudio: "工作室与模式",
      colConnect: "联系咨询",
      openAiLink: "咨询 Strata AI (24/7)",
      legalRight: "0% 软件月租 · 100% 源码与私有数据库",
    },
    caseStudy: {
      backToWork: "返回在线作品",
      openDemo: "打开在线演示",
      problemEyebrow: "01 · 业务痛点",
      problemTitle: "一线经营挑战",
      solutionEyebrow: "02 · 系统方案",
      solutionTitle: "架构设计与业务价值",
      featuresEyebrow: "系统能力",
      featuresTitle: "已落地的核心功能",
      prodEyebrow: "公开沙盒演示 vs 正式私有部署",
      prodTitle: "客户正式生产环境规格",
      prodSub:
        "上方链接为安全演示模式供您自由体验。正式交付贵司时，系统将部署为 100% 私有资产：",
      ctaTitle: "希望为您的企业打造同类系统？",
      ctaSub: "简述您的业务流程，系统将在 WhatsApp 需求表中自动预选此方案。",
      ctaPrimary: "咨询此系统方案",
      ctaSecondary: "体验在线演示",
      exploreMore: "探索更多在线系统",
    },
  },

  ja: {
    hub: {
      enterStudioBtn: "メインスタジオを見る",
      sendBriefBtn: "相談フォームを送る",
      openDemoShort: "デモを開く",
      caseStudyShort: "事例詳細",
      kpiSystems: "4つの稼働実績",
      kpiZeroRent: "月額ソフト費 0%",
      kpiStandard: "100% 顧客所有",
      aiStripTitle: "どのシステムが最適か迷っていますか？",
      aiStripSub: "24時間いつでも予算感や月額POSとの比較をAIに相談。",
      aiStripBtn: "Strata AIに質問",
      trustCaption: "100%自社資産 · 専有プライベートDB",
    },
    marquee: [
      "SAK EMKM 会計原価基準",
      "PSAK 118 (2027) 損益計算レポート",
      "飲食店税 PB1 自動仕分け",
      "841+ IDX銘柄 · ゼロ架空データ",
      "動的 QRIS 即時決済",
      "58mm / 80mm サーマルレシート対応",
      "AIメニュー案内 & 経営コパイロット",
      "月額ソフト費 0% · 買い切り型",
    ],
    showcase: {
      topBadge: "4つの体験デモが稼働中",
      openDemo: "ライブデモを開く",
      caseStudy: "導入事例を読む",
      autoSlideActive: "5.5秒ごとに自動切替",
      autoSlidePaused: "自動切替を一時停止中",
      autoSlideHover: "カーソル中は一時停止",
      bottomTag: "月額利用料 0% · 専有プライベートDB",
      stats: {
        marginlab: {
          stat1Label: "原価例 / 1食",
          stat2Label: "オンライン純利益",
          stat2Text: "+Rp 15,470 黒字",
        },
        equilens: {
          stat1Label: "対象IDX銘柄数",
          stat2Label: "分析指標",
          stat2Text: "30指標 · ライブチャート",
        },
        "menu-digital": {
          stat1Label: "体験メニュー数",
          stat2Label: "POS連携",
          stat2Text: "QRIS & リアルタイム同期",
        },
        "kasir-pos": {
          stat1Label: "デモ売上高",
          stat2Label: "推計純利益",
          stat2Text: "+Rp 428,800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline: "3本柱原価計算・デリバリー販促シミュレーター・AIアドバイザー",
        shortBenefit: "無料原価・販促シミュレーション",
        highlightMetric: "SAK EMKM準拠 • 安全なデモ環境",
      },
      equilens: {
        tagline: "インドネシア証券取引所 (IDX) 841+銘柄の財務分析・比較ターミナル",
        shortBenefit: "841+ IDX銘柄分析ターミナル",
        highlightMetric: "841+銘柄 • 30財務指標対応",
      },
      "menu-digital": {
        tagline: "飲食店向け即時注文カタログ・動的QRIS決済・AIメニューアシスタント",
        shortBenefit: "飲食注文 & AIメニュー体験",
        highlightMetric: "24時間デモ稼働 • QRIS & AI案内",
      },
      "kasir-pos": {
        tagline: "リアルタイムレジPOS・PSAK 118損益レポート・AI経営サマリー",
        shortBenefit: "POS・損益レポート・AI体験",
        highlightMetric: "ServeCore v4.2 • 安全なデモ環境",
      },
    },
    pillars: {
      eyebrow: "3つの柱 · ひとつのエコシステム",
      title: "見た目だけでなく、財務と現場のロジックで構築。",
      hint: "カードをクリックして詳細を確認",
      detailPrefix: "詳細",
      problemHeading: "私たちが解決する経営課題",
      deliverablesHeading: "導入時に提供される機能",
      openDetail: "詳細を見る",
      closeDetail: "詳細を閉じる",
      discussBtn: "この領域を相談",
      items: [
        {
          summary:
            "3本柱の原価計算、税分離、キャッシュフロー管理まで実務の会計ロジックをシステムに組み込みます。",
          businessProblem:
            "売上高だけを記録するアプリでは、デリバリー手数料20%や販促割引・光熱費による利益圧迫に月末まで気づけません。",
          deliverables: [
            "3本柱純原価エンジン（食材・変動費・包材）",
            "店内価格とデリバリー価格・販促後純利益の自動試算",
            "SAK EMKM・PSAK 118準拠の損益レポート自動出力",
            "10%飲食税の自動分離と赤字メニュー検知",
          ],
          proofLabel: "MarginLab 事例を見る",
        },
        {
          summary:
            "リアルタイムPOS、QRISデジタルメニュー、管理画面を店舗オペレーションに完全一体化します。",
          businessProblem:
            "月額制POSは店舗数ごとに固定費が膨らみ続け、独自のSOPやトッピング運用にも柔軟に対応できません。",
          deliverables: [
            "厨房へ即時連携する動的QRISデジタルメニュー",
            "キーボード操作・58mmレシート印刷対応の高速POS",
            "在庫切替・オプション管理・権限分離（オーナー/管理/レジ）",
            "買い切り型：ソースコードとDBを100%自社所有",
          ],
          proofLabel: "ServeCore POS 事例を見る",
        },
        {
          summary:
            "大規模データ処理と実用AIエージェントで、日々の売上データを即座に経営判断へ変えます。",
          businessProblem:
            "取引データが表計算に眠ったまま活用されず、スタッフは毎日同じ問い合わせ対応に追われます。",
          deliverables: [
            "AI経営サマリー：日次利益・売れ筋・セット提案を自動生成",
            "24時間対応AIメニュー案内で注文単価を自然に向上",
            "厳格なデータ検証を備えたマルチソース分析ダッシュボード",
            "公式メニュー・SOPに厳密準拠（ハルシネーション抑制）",
          ],
          proofLabel: "EquiLens 事例を見る",
        },
      ],
    },
    beam: {
      input1Eyebrow: "入力 01 · 来店客",
      input1Title: "AIデジタルメニュー & QRIS",
      input2Eyebrow: "入力 02 · レシピ原価",
      input2Title: "MarginLab 3本柱原価",
      coreEyebrow: "コアエンジン · リアルタイム",
      coreSub: "専有DB · 月額利用料 0%",
      output1Eyebrow: "出力 01 · 会計",
      output1Title: "PSAK 118 損益 & 税管理",
      output2Eyebrow: "出力 02 · 経営判断",
      output2Title: "AI経営コパイロット",
    },
    ownership: {
      tabStrata: "Strata Labs (買切)",
      tabSaas: "月額SaaS",
      saasPrice: "1店舗あたり月額 Rp 249k–999k を永続支払い",
      saasSubnote: "（1店舗2年で Rp 6–24M 消費しても資産は残らない）",
      saasBullets: [
        "店舗・端末を増やすたびに月額課金が増加",
        "ベンダー固定のテンプレートに業務を合わせる必要",
        "業務データが外部プラットフォームに依存",
        "本格的な原価計算や独自AI連携が非対応",
      ],
      strataBullets: [
        "ソースコードと専有DBを100%自社資産として保有",
        "自社SOPに最適化した画面とPSAK 118レポート",
        "原価計算エンジンとAIコパイロットを標準統合",
        "多店舗展開しても月額ライセンス追加費用ゼロ",
      ],
    },
    calculator: {
      eyebrow: "コスト削減試算 · 買い切り vs SaaS",
      title: "月額ソフト費用をどれだけ削減できるか試算する。",
      sub: "店舗数と利用年数を動かして、サブスク型POSの累計費用とStrata Labs買い切り開発を比較できます。",
      tierPro: "Proプラン",
      tierPrime: "Prime / 法人プラン",
      outletsLabel: "店舗数",
      outletUnit: "店舗",
      yearsLabel: "利用期間",
      yearUnit: "年",
      monthUnit: "ヶ月",
      refSaasLabel: "比較SaaS月額目安",
      onetimeBuildLabel: "Strata Labs 買い切り目安",
      totalSaasLabel: "SaaS累計支払額",
      breakEvenLabel: "回収目安",
      netSavingsLabel: "想定コスト削減額",
      netSavingsSub: "さらにコードと専有データベースを永続所有できます。",
      footnote: "試算イメージです。最終見積りは要件に応じて提示します。",
      cta: "自社向けの見積もりを相談",
    },
    formats: [
      {
        title: "利益ダッシュボード & 自動レポート",
        duration: "目安 1–2週間",
        description:
          "3本柱原価、販促シミュレーション、純利益と日次売上集計を自動化し手作業を削減します。",
      },
      {
        title: "カスタムPOSレジ & デジタルメニュー",
        duration: "目安 2–3週間",
        description:
          "カフェ・飲食店・小売向けにリアルタイムPOS・動的QRIS・損益レポートを月額なしで構築。",
      },
      {
        title: "業務オペレーションWebアプリ",
        duration: "目安 2–4週間",
        description:
          "受発注管理、原材料在庫、顧客ポータル、軽量CRMを貴社SOPに合わせて構築します。",
      },
      {
        title: "業務自動化 & カスタムAIエージェント",
        duration: "要件別設計",
        description:
          "24時間対応AI営業・CSエージェント、自動コンテンツ工場（Reels/カルーセル）、AIメニュー案内、日次財務サマリーを実装します。",
      },
    ],
    process: {
      eyebrow: "導入ステップ",
      title: "ヒアリングから資産納品まで明確な4段階。",
      hint: "各ステップをクリックして成果物を確認",
      stepBadge: "STEP",
      prepHeading: "ご準備いただくもの",
      outputHeading: "お渡しする具体的な成果物",
      activeLabel: "表示中",
      detailLabel: "詳細を見る",
      nextStepLabel: "次のステップへ",
      doneNote: "✓ 100%自社資産として納品完了",
      startStep1Btn: "STEP 01から始める",
      steps: [
        {
          title: "ヒアリング & 無料個別相談",
          summary:
            "現在の業務課題や利益漏れポイントをWhatsAppまたは短時間の通話で共有いただきます。",
          duration: "15–30分（無料）",
          clientPrep:
            "現在の販売フローやレシート・メニュー例、手間のかかる作業をお聞かせください。",
          outputs: [
            "利益漏れと業務ボトルネックの簡易診断",
            "無駄のない最適なシステム構成の提案",
            "買い切り概算費用と開発スケジュール",
          ],
        },
        {
          title: "設計書 & 明朗お見積り",
          summary:
            "機能要件、画面プレビュー、開発日程、追加費用なしの買い切り見積りをご提示します。",
          duration: "1–2営業日",
          clientPrep:
            "要件書をご確認いただき、着手金50%のお支払いで開発を開始します。",
          outputs: [
            "要件定義書および100%所有権条件の明記",
            "画面構成と権限フロー（オーナー/管理/レジ）",
            "明確なマイルストーンと修正範囲の合意",
          ],
        },
        {
          title: "開発 & ステージング実機テスト",
          summary:
            "24時間アクセス可能なテスト環境で、スマホやPCから実際に操作確認いただけます。",
          duration: "5–14営業日",
          clientPrep:
            "店舗端末でテスト環境を操作し、レシートやレポートの調整点をお知らせください。",
          outputs: [
            "開発中いつでも確認できるステージングURL",
            "ブランド反映（ロゴ・カラー・58mmレシート・SOP）",
            "会計計算・税計算・AI応答の最終検証",
          ],
        },
        {
          title: "資産納品 & スタッフ導入支援",
          summary:
            "専有データベースへ本番公開し、全ソースコード納品とスタッフ向け操作案内を実施します。",
          duration: "1日導入 + 保証付",
          clientPrep:
            "検収完了後の残金50%お支払いと、30分間のスタッフ向け説明会。",
          outputs: [
            "貴社専有クラウド・DBへの本番デプロイ",
            "ソースコード・管理者権限・動画/PDFマニュアル一式",
            "公開後の技術不具合修正保証",
          ],
        },
      ],
    },
    faq: [
      {
        question: "本当に月額ソフトウェア利用料なしの買い切りですか？",
        answer:
          "はい。Strata Labsへの月額ライセンス料は0%です。開発費のみの一括払いでコードとDBはすべて貴社資産となります。",
      },
      {
        question: "MajooやMokaなど月額制POSとの違いは何ですか？",
        answer:
          "月額制POSは店舗ごとに課金が続き仕様も固定ですが、Strata Labsは貴社SOPに最適化し原価計算・AI機能を含めて買い切り提供します。",
      },
      {
        question: "導入までどれくらいの期間がかかりますか？",
        answer:
          "実証済みの基盤アーキテクチャを活用するため、利益ダッシュボードは1–2週間、カスタムPOS＋デジタルメニューは2–3週間が目安です。",
      },
      {
        question: "機能や帳票を自社の業務フローに合わせられますか？",
        answer:
          "100%カスタマイズ可能です。注文導線、スタッフ権限、レシート印字、損益表形式まで事前設計します。",
      },
      {
        question: "納品後の不具合対応やサポートはありますか？",
        answer:
          "公開後の技術バグ修正保証と操作ガイドが含まれます。将来の新店舗展開や機能追加も既存資産の上で柔軟に拡張できます。",
      },
    ],
    brief: {
      riskBadgeStrong: "時間制限なしの業務相談・デモ体験が無料",
      riskBadgeRest:
        "着手金不要です。提案内容にご納得いただいた場合のみ進行します。",
      checkmarks: [
        "代表より24時間以内に直接ご返信",
        "時間制限なしの業務フロー無料相談セッション",
        "明朗な設計案とお見積り（無理な営業なし）",
      ],
      nameLabel: "お名前",
      namePlaceholder: "例：山田 太郎",
      bizLabel: "会社名・店舗名 / 業種",
      bizPlaceholder: "例：カフェ・飲食 / 小売",
      formatLabel: "ご希望のシステム形式",
      budgetLabel: "ご予算目安",
      notesLabel: "課題やご要望を簡単にお聞かせください",
      notesPlaceholder:
        "例：2店舗の月額POSを買い切り型に切り替え、原価と損益を自動集計したい...",
      formatOptions: [
        "利益ダッシュボード & 自動レポート",
        "カスタムPOSレジ & デジタルメニュー",
        "業務オペレーションWebアプリ",
        "業務自動化 & カスタムAIエージェント",
        "未定 / まず相談したい",
      ],
    },
    ai: {
      closeBtn: "AIを閉じる",
      statusOnline: "● 24時間対応 · 相談前の事前質問に",
      bannerTitle: "どのシステムが最適か迷っていますか？",
      bannerSub:
        "Thoriqへ直接連絡する前に、Strata AIコンサルタントへ24時間いつでも予算や構成をご質問いただけます。",
      bannerCta: "AIコンサルタントに質問する",
      welcome:
        "こんにちは！**Strata AIコンサルタント**です。Thoriqへご連絡いただく前に、業種に合うシステム、月額POSとの比較、予算感や納期など何でもご質問ください。",
      quickHeading: "よくある質問：",
      quickQuestions: [
        "カフェ・飲食店に最適なシステムは？",
        "Majoo / Mokaとの違いは？",
        "予算目安と開発期間は？",
        "サーバーやドメイン費用は無料？",
        "オンライン・対面での打ち合わせは可能？",
      ],
      waHandoff: "この相談内容を引き継いでWhatsAppで連絡",
      copyToBrief: "相談内容をフォームへ自動入力",
      chatAttachedBadge: "AI相談サマリー添付済み",
      inputPlaceholder: "POS、原価計算、予算、SOPについて質問...",
    },
    enterpriseTrust: {
      eyebrow: "エンタープライズ品質のセキュリティと所有権保証",
      title: "ベンダーロックインのない自社デジタル資産として構築。",
      items: [
        {
          title: "TLS暗号化 & 専有DB",
          desc: "すべての取引・帳票データはHTTPS/TLS通信で貴社専用のクラウドDBへ安全に保存されます。",
        },
        {
          title: "100%ソースコード所有権",
          desc: "検収完了後にGitリポジトリ一式を納品。長期的な自社資産として自由に運用できます。",
        },
        {
          title: "ゼロ・ベンダーロックイン",
          desc: "店舗ごとの月額ライセンス課金はなく、将来の機能拡張や内製移行も自在です。",
        },
        {
          title: "不具合保証 & 導入トレーニング",
          desc: "公開後の技術不具合修正保証とスタッフ向け導入説明会が含まれます。",
        },
      ],
    },
    footer: {
      studioTagline:
        "買い切り型の業務システム・利益分析ダッシュボード・カスタムAIを構築するスタジオ。",
      colSystems: "稼働システム",
      colStudio: "スタジオ案内",
      colConnect: "お問い合わせ",
      openAiLink: "Strata AIに質問 (24/7)",
      legalRight: "月額ソフト費0% · 100%自社資産納品",
    },
    caseStudy: {
      backToWork: "稼働実績へ戻る",
      openDemo: "ライブデモを開く",
      problemEyebrow: "01 · 業務課題",
      problemTitle: "現場のボトルネック",
      solutionEyebrow: "02 · 構築ソリューション",
      solutionTitle: "アーキテクチャと導入効果",
      featuresEyebrow: "システム機能",
      featuresTitle: "実稼働中の主要機能",
      prodEyebrow: "公開デモと本番納品仕様の違い",
      prodTitle: "クライアント本番環境仕様",
      prodSub:
        "上記リンクは自由に操作できる安全なデモ環境です。貴社導入時は100%専有資産として構築します：",
      ctaTitle: "貴社向けに同様のシステムを構築しませんか？",
      ctaSub: "簡単なヒアリング内容を入力するだけでWhatsApp相談フォームに自動反映されます。",
      ctaPrimary: "このシステムを相談する",
      ctaSecondary: "ライブデモを試す",
      exploreMore: "他の稼働システムを見る",
    },
  },

  ko: {
    hub: {
      enterStudioBtn: "메인 스튜디오 열기",
      sendBriefBtn: "프로젝트 문의 작성",
      openDemoShort: "데모 열기",
      caseStudyShort: "상세 사례",
      kpiSystems: "4개 라이브 시스템",
      kpiZeroRent: "월 구독료 0%",
      kpiStandard: "100% 고객 소유",
      aiStripTitle: "어떤 시스템이 맞을지 고민되시나요?",
      aiStripSub: "24/7 예산·기능·SaaS 절감 비교를 AI에게 바로 물어보세요.",
      aiStripBtn: "Strata AI 질문",
      trustCaption: "100% 고객 자산 소유 · 전용 DB",
    },
    marquee: [
      "SAK EMKM 회계 원가 기준",
      "PSAK 118 (2027) 손익 리포트",
      "외식세 PB1 자동 분리 정산",
      "841+ IDX 상장사 · 제로 가짜 데이터",
      "동적 QRIS 즉시 결제",
      "58mm / 80mm 영수증 프린터 지원",
      "AI 메뉴 어시스턴트 & 경영 코파일럿",
      "월 구독료 0% · 일시불 소유",
    ],
    showcase: {
      topBadge: "4개 라이브 데모 체험 가능",
      openDemo: "라이브 데모 열기",
      caseStudy: "사례 자세히 보기",
      autoSlideActive: "5.5초마다 자동 전환",
      autoSlidePaused: "자동 전환 일시정지됨",
      autoSlideHover: "마우스 오버 시 일시정지",
      bottomTag: "월 구독료 0% · 전용 프라이빗 DB",
      stats: {
        marginlab: {
          stat1Label: "샘플 1인분 원가",
          stat2Label: "배달 순이익",
          stat2Text: "+Rp 15,470 안전",
        },
        equilens: {
          stat1Label: "IDX 상장사 커버리지",
          stat2Label: "분석 깊이",
          stat2Text: "30 지표 · 실시간 차트",
        },
        "menu-digital": {
          stat1Label: "테스트 메뉴 수",
          stat2Label: "POS 실시간 연동",
          stat2Text: "QRIS & 주방 동기화",
        },
        "kasir-pos": {
          stat1Label: "시뮬레이션 매출",
          stat2Label: "추정 순이익",
          stat2Text: "+Rp 428,800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline: "3대 원가 계산기, 배달앱 프로모션 순익 시뮬레이터 & AI 어드바이저",
        shortBenefit: "무료 원가·프로모션 시뮬레이터",
        highlightMetric: "SAK EMKM 기준 • 안전 샌드박스 모드",
      },
      equilens: {
        tagline: "인도네시아 거래소(IDX) 841+ 상장사 재무 분석 및 비교 터미널",
        shortBenefit: "841+ IDX 종목 분석 터미널",
        highlightMetric: "841+ 종목 • 30개 핵심 재무 지표",
      },
      "menu-digital": {
        tagline: "F&B 전용 즉시 주문 카탈로그, 동적 QRIS 결제 & AI 메뉴 어시스턴트",
        shortBenefit: "F&B 주문 & AI 메뉴 체험",
        highlightMetric: "24시간 데모 • QRIS & AI 어시스턴트",
      },
      "kasir-pos": {
        tagline: "실시간 카운터 POS, PSAK 118 손익계산서 & AI 경영 요약",
        shortBenefit: "POS, PSAK 118 & AI 코파일럿 체험",
        highlightMetric: "ServeCore v4.2 • 안전 샌드박스 모드",
      },
    },
    pillars: {
      eyebrow: "3대 핵심 · 하나의 생태계",
      title: "단순 코드가 아닌 재무와 비즈니스 로직으로 설계합니다.",
      hint: "카드를 클릭해 상세 구현 내용을 확인하세요",
      detailPrefix: "핵심 상세",
      problemHeading: "우리가 해결하는 비즈니스 병목",
      deliverablesHeading: "실제 도입 시 제공 항목",
      openDetail: "상세 보기",
      closeDetail: "닫기",
      discussBtn: "이 영역 상담하기",
      items: [
        {
          summary:
            "단순 화면을 넘어 3대 원가 구조, 세금 분리, 실제 현금흐름 등 재무 회계 로직을 시스템에 내장합니다.",
          businessProblem:
            "대부분의 앱은 총매출만 기록해, 20% 배달 수수료와 할인 보조금·부자재 비용으로 순이익이 줄어든 사실을 월말에야 알게 됩니다.",
          deliverables: [
            "3대 순원가 엔진 (원재료, 변동 경비, 포장재)",
            "매장가 vs 배달앱 가격 및 프로모션 실수령 순익 시뮬레이션",
            "SAK EMKM · PSAK 118 기준 손익계산서 자동 생성",
            "10% 세금 자동 분리 및 적자 메뉴 즉시 감지",
          ],
          proofLabel: "MarginLab 사례 보기",
        },
        {
          summary:
            "실시간 POS, 동적 QRIS 메뉴, 운영 대시보드를 카운터·주방·대표님의 실제 업무 동선에 맞춥니다.",
          businessProblem:
            "월 구독형 POS는 매장마다 고정비가 계속 불어나면서도 우리 매장만의 SOP와 옵션 규칙을 담지 못합니다.",
          deliverables: [
            "주문 즉시 주방 대기열로 연동되는 동적 QRIS 디지털 메뉴",
            "키보드 단축키 및 58mm 영수증 프린터 지원 초고속 POS",
            "품절 제어, 추가 토핑 옵션, 직급별 권한 분리(대표/관리자/캐셔)",
            "일시불 소유권: 100% 전용 코드와 데이터베이스 영구 소유",
          ],
          proofLabel: "ServeCore POS 사례 보기",
        },
        {
          summary:
            "대규모 데이터 처리와 실무형 AI 에이전트로 매일의 거래 데이터를 명확한 의사결정으로 바꿉니다.",
          businessProblem:
            "거래 기록이 엑셀에 쌓이기만 하고 활용되지 못하며, 직원들은 반복적인 고객 문의에 시간을 소모합니다.",
          deliverables: [
            "AI 경영 요약: 일일 순익, 베스트셀러, 번들 추천 자동 리포트",
            "24/7 AI 메뉴 어시스턴트로 고객 추천 및 객단가 자연 상승",
            "엄격한 데이터 검증을 거친 멀티소스 실시간 분석 대시보드",
            "공식 카탈로그와 SOP에만 기반한 무할루시네이션 AI",
          ],
          proofLabel: "EquiLens 사례 보기",
        },
      ],
    },
    beam: {
      input1Eyebrow: "입력 01 · 고객",
      input1Title: "AI 디지털 메뉴 & QRIS",
      input2Eyebrow: "입력 02 · 레시피 원가",
      input2Title: "MarginLab 3대 원가",
      coreEyebrow: "코어 엔진 · 실시간",
      coreSub: "전용 DB · 월 구독료 0%",
      output1Eyebrow: "출력 01 · 회계",
      output1Title: "PSAK 118 손익 & 세금",
      output2Eyebrow: "출력 02 · 의사결정",
      output2Title: "AI 경영 코파일럿",
    },
    ownership: {
      tabStrata: "Strata Labs (1회)",
      tabSaas: "월 구독 SaaS",
      saasPrice: "매장당 매월 Rp 249k–999k 영구 과금",
      saasSubnote: "(매장당 2년이면 Rp 6–24M 지출, 소유권은 0%)",
      saasBullets: [
        "매장 및 단말기 추가마다 월 구독료 계속 증가",
        "공급사 고정 템플릿에 맞춘 경직된 기능",
        "운영 데이터가 외부 플랫폼에 종속됨",
        "3대 원가 계산 및 맞춤 AI 자동화 부재",
      ],
      strataBullets: [
        "100% 소스코드 및 전용 데이터베이스 완전 소유",
        "우리 회사 SOP에 맞춘 화면과 PSAK 118 리포트",
        "SAK EMKM 원가 엔진 & AI 코파일럿 기본 통합",
        "지점 확장 시 추가 월 소프트웨어 라이선스 없음",
      ],
    },
    calculator: {
      eyebrow: "절감 계산기 · 일시불 vs SaaS",
      title: "매달 나가는 소프트웨어 임대료를 얼마나 아낄 수 있는지 계산해 보세요.",
      sub: "매장 수와 사용 기간을 조절해 구독형 POS 누적 비용과 Strata Labs 일시불 구축을 비교해 보세요.",
      tierPro: "Pro 플랜",
      tierPrime: "Prime / 기업형",
      outletsLabel: "매장 / 지점 수",
      outletUnit: "개 매장",
      yearsLabel: "사용 기간",
      yearUnit: "년",
      monthUnit: "개월",
      refSaasLabel: "비교 SaaS 구독 기준",
      onetimeBuildLabel: "Strata Labs 1회 구축 예시",
      totalSaasLabel: "SaaS 누적 임대료",
      breakEvenLabel: "예상 손익분기점",
      netSavingsLabel: "예상 순 절감액",
      netSavingsSub: "플러스 100% 소스코드 및 전용 DB 영구 소유.",
      footnote: "예시 수치이며 최종 견적은 SOP 범위에 따라 산정됩니다.",
      cta: "우리 매장 맞춤 견적 받기",
    },
    formats: [
      {
        title: "수익 대시보드 & 자동 리포트",
        duration: "약 1–2주",
        description:
          "3대 원가, 배달 프로모션 순익, 일일 매출 마감을 수작업 엑셀 없이 자동으로 추적합니다.",
      },
      {
        title: "맞춤형 POS & AI 디지털 메뉴",
        duration: "약 2–3주",
        description:
          "카페·레스토랑·리테일을 위한 실시간 POS, 동적 QRIS, 손익 리포트를 월 구독료 없이 제공합니다.",
      },
      {
        title: "비즈니스 운영 웹 앱",
        duration: "약 2–4주",
        description:
          "주문 관리, 원재료 재고, 고객 포털, 경량 CRM을 귀사의 고유 SOP에 맞춰 설계합니다.",
      },
      {
        title: "업무 자동화 & 맞춤 AI 에이전트",
        duration: "맞춤 범위",
        description:
          "24/7 AI 세일즈·상담 에이전트, 자동화 콘텐츠 팩토리(릴스/카드뉴스), AI 메뉴 추천 및 일일 경영 요약을 구축합니다.",
      },
    ],
    process: {
      eyebrow: "진행 절차",
      title: "브리프 접수부터 자산 인계까지 체계적인 4단계.",
      hint: "각 단계를 클릭해 산출물을 확인하세요",
      stepBadge: "단계",
      prepHeading: "준비해 주실 사항",
      outputHeading: "받게 되는 구체적 산출물",
      activeLabel: "현재 선택됨",
      detailLabel: "단계 상세",
      nextStepLabel: "다음 단계 보기",
      doneNote: "✓ 100% 기업 자산으로 인계 완료",
      startStep1Btn: "01단계부터 시작하기",
      steps: [
        {
          title: "브리프 접수 & 무료 오픈 상담",
          summary:
            "운영 병목이나 마진 누수 지점을 WhatsApp 또는 짧은 미팅으로 공유해 주세요.",
          duration: "15–30분 (무료)",
          clientPrep:
            "현재 판매 흐름, 영수증/메뉴 예시, 가장 번거로운 반복 업무만 알려주시면 됩니다.",
          outputs: [
            "마진 누수 및 운영 병목 신속 진단",
            "불필요한 기능을 뺀 최적의 시스템 구성 제안",
            "투명한 일시불 예상 견적 및 일정 안내",
          ],
        },
        {
          title: "설계 청사진 & 투명 견적",
          summary:
            "기능 청사진, 화면 미리보기, 일정표 및 숨은 비용 없는 일시불 견적을 제공합니다.",
          duration: "1–2 영업일",
          clientPrep:
            "범위 문서 확인 후 핵심 기능 승인 및 착수금 50% 입금으로 개발을 시작합니다.",
          outputs: [
            "작업 범위 문서 및 100% 소유권 명시",
            "화면 구조 및 권한 흐름(대표/관리자/캐셔)",
            "명확한 마일스톤과 수정 범위 기준",
          ],
        },
        {
          title: "모듈 개발 & 라이브 스테이징 테스트",
          summary:
            "24시간 접속 가능한 스테이징 링크를 제공해 모바일과 PC에서 직접 테스트할 수 있습니다.",
          duration: "5–14 영업일",
          clientPrep:
            "매장 기기에서 스테이징 링크를 테스트하고 영수증/리포트 수정 의견을 공유해 주세요.",
          outputs: [
            "개발 기간 내내 24시간 접근 가능한 테스트 URL",
            "브랜드 커스터마이징(로고, 컬러, 58mm 영수증, SOP)",
            "결제·원가·세금 계산 및 AI 응답 최종 검증",
          ],
        },
        {
          title: "자산 인계 & 팀 온보딩",
          summary:
            "전용 DB 배포, 전체 소스코드 및 문서 전달, 직원들이 바로 쓸 수 있는 교육을 진행합니다.",
          duration: "1일 온보딩 + 보증",
          clientPrep:
            "최종 검수 후 잔금 50% 정산 및 30분 직원 사용법 안내 세션.",
          outputs: [
            "귀사 전용 클라우드 및 프라이빗 DB 최종 배포",
            "전체 소스코드, 관리자 권한, 영상/PDF 가이드 제공",
            "오픈 후 기술 버그 수정 보증으로 안심 운영",
          ],
        },
      ],
    },
    faq: [
      {
        question: "정말 월 소프트웨어 구독료가 없는 일시불 방식인가요?",
        answer:
          "네, Strata Labs에 내는 월 라이선스 비용은 0%입니다. 한 번의 개발 비용으로 코드와 데이터베이스를 100% 소유합니다.",
      },
      {
        question: "Majoo나 Moka 같은 월 구독형 POS와 무엇이 다른가요?",
        answer:
          "구독형 POS는 매장마다 매달 비용이 쌓이고 기능이 고정되어 있습니다. Strata Labs는 귀사 SOP에 맞춰 원가 엔진과 AI 코파일럿까지 일시불로 구축합니다.",
      },
      {
        question: "개발 완료까지 보통 얼마나 걸리나요?",
        answer:
          "이미 검증된 4개 실전 아키텍처를 기반으로 수익 대시보드는 1–2주, 맞춤형 POS+디지털 메뉴는 2–3주 내에 완료됩니다.",
      },
      {
        question: "기능과 리포트를 우리 회사 SOP에 맞게 바꿀 수 있나요?",
        answer:
          "100% 가능합니다. 주문 동선, 직원 권한, 영수증 양식, 손익계산서 구조까지 모두 맞춤 설계합니다.",
      },
      {
        question: "인계 후 버그 보증과 지원은 어떻게 되나요?",
        answer:
          "오픈 후 기술 버그 수정 보증과 팀 가이드가 포함됩니다. 추후 지점 확장이나 기능 추가도 기존 자산 위에서 유연하게 이어갈 수 있습니다.",
      },
    ],
    brief: {
      riskBadgeStrong: "시간 제한 없는 무료 업무 상담 및 시뮬레이션",
      riskBadgeRest:
        "착수금 부담 없이, 청사진이 딱 맞을 때만 진행하시면 됩니다.",
      checkmarks: [
        "파운더가 24시간 이내 직접 회신",
        "시간 부담 없는 무료 업무 흐름 및 마진 상담",
        "부담 없는 투명 청사진 및 일시불 견적 제공",
      ],
      nameLabel: "성함",
      namePlaceholder: "예: 김민수",
      bizLabel: "상호명 / 업종",
      bizPlaceholder: "예: 누산타라 카페 / F&B",
      formatLabel: "시스템 유형",
      budgetLabel: "예상 예산",
      notesLabel: "현재 고민이나 필요한 기능을 간단히 적어주세요",
      notesPlaceholder:
        "예: 2개 매장의 월 구독 POS를 일시불 시스템으로 바꾸고 원가·손익을 자동 집계하고 싶습니다...",
      formatOptions: [
        "수익 대시보드 & 자동 리포트",
        "맞춤형 POS & AI 디지털 메뉴",
        "비즈니스 운영 웹 앱",
        "업무 자동화 & 맞춤 AI 에이전트",
        "아직 미정 / 먼저 상담하기",
      ],
    },
    ai: {
      closeBtn: "AI 닫기",
      statusOnline: "● 24/7 온라인 · WA 문의 전 질문",
      bannerTitle: "어떤 시스템이 맞을지 고민되시나요?",
      bannerSub:
        "Thoriq에게 직접 연락하기 전에 Strata AI 컨설턴트에게 24시간 언제든 예산과 구성을 물어보세요.",
      bannerCta: "지금 AI 컨설턴트에게 질문",
      welcome:
        "안녕하세요! **Strata AI 컨설턴트**입니다. Thoriq에게 연락하기 전에 업종별 추천 시스템, 일시불 vs SaaS 비교, 예산이나 기간 등 편하게 물어보세요.",
      quickHeading: "빠른 질문:",
      quickQuestions: [
        "카페/레스토랑에 가장 적합한 시스템은?",
        "일시불 소유와 Majoo / Moka의 차이는?",
        "예상 예산과 개발 기간은 얼마인가요?",
        "서버와 도메인 비용도 무료인가요?",
        "온라인 또는 오프라인 미팅이 가능한가요?",
      ],
      waHandoff: "이 상담 내용으로 WhatsApp에서 Thoriq와 이어가기",
      copyToBrief: "상담 내용을 의뢰서 폼에 자동 입력",
      chatAttachedBadge: "AI 상담 요약 첨부됨",
      inputPlaceholder: "POS, 원가 계산, 예산, SOP에 대해 질문하세요...",
    },
    enterpriseTrust: {
      eyebrow: "엔터프라이즈 보안 및 자산 소유권 보장",
      title: "벤더 종속 없는 완전한 기업 전용 디지털 자산.",
      items: [
        {
          title: "TLS 암호화 & 전용 DB",
          desc: "모든 거래와 재무 데이터는 HTTPS/TLS로 암호화되어 귀사 전용 데이터베이스에 독립 저장됩니다.",
        },
        {
          title: "100% 소스코드 소유권",
          desc: "완료 시 전체 Git 저장소와 깔끔한 아키텍처를 영구 자산으로 인계합니다.",
        },
        {
          title: "제로 벤더 락인",
          desc: "매장당 월 구독료가 없으며 추후 내부 개발팀이나 파트너가 자유롭게 확장할 수 있습니다.",
        },
        {
          title: "버그 보증 & 팀 온보딩",
          desc: "오픈 후 기술 버그 수정 보증과 직원들이 즉시 쓸 수 있는 온보딩 세션이 포함됩니다.",
        },
      ],
    },
    footer: {
      studioTagline:
        "100% 고객 자산 소유의 맞춤형 비즈니스 시스템, 수익 대시보드 및 AI 에이전트 스튜디오.",
      colSystems: "라이브 시스템",
      colStudio: "스튜디오 안내",
      colConnect: "상담 연결",
      openAiLink: "Strata AI 질문 (24/7)",
      legalRight: "월 구독료 0% · 100% 코드 및 DB 소유",
    },
    caseStudy: {
      backToWork: "라이브 포트폴리오로",
      openDemo: "라이브 데모 열기",
      problemEyebrow: "01 · 비즈니스 과제",
      problemTitle: "현장의 핵심 문제",
      solutionEyebrow: "02 · 구축 솔루션",
      solutionTitle: "아키텍처 및 비즈니스 효과",
      featuresEyebrow: "시스템 역량",
      featuresTitle: "실제 운영 중인 핵심 기능",
      prodEyebrow: "공개 데모 vs 실제 프로덕션 납품",
      prodTitle: "고객사 전용 프로덕션 사양",
      prodSub:
        "위 링크는 자유롭게 체험할 수 있는 안전한 샌드박스입니다. 실제 도입 시 100% 전용 자산으로 배포됩니다:",
      ctaTitle: "귀사에 맞는 유사 시스템을 구축하고 싶으신가요?",
      ctaSub: "간단히 업무 흐름을 남겨주시면 WhatsApp 문의 폼에 이 유형이 자동 선택됩니다.",
      ctaPrimary: "이 시스템 상담하기",
      ctaSecondary: "라이브 데모 체험",
      exploreMore: "다른 라이브 시스템 보기",
    },
  },

  ar: {
    hub: {
      enterStudioBtn: "افتح الموقع الرئيسي",
      sendBriefBtn: "أرسل ملخص المشروع",
      openDemoShort: "افتح العرض",
      caseStudyShort: "دراسة الحالة",
      kpiSystems: "4 أنظمة حية",
      kpiZeroRent: "0% إيجار شهري",
      kpiStandard: "ملكية كاملة 100%",
      aiStripTitle: "متردد في اختيار النظام الأنسب لعملك؟",
      aiStripSub: "اسأل عن الميزانية والميزات والتوفير فوراً على مدار الساعة.",
      aiStripBtn: "اسأل Strata AI",
      trustCaption: "ملكية كاملة 100% · قاعدة بيانات خاصة",
    },
    marquee: [
      "معيار المحاسبة SAK EMKM",
      "تقارير الأرباح والخسائر PSAK 118",
      "فصل ضريبة المطاعم PB1 تلقائياً",
      "+841 شركة في بورصة IDX · بيانات حقيقية",
      "دفع فوري عبر QRIS الديناميكي",
      "دعم طابعات الفواتير الحرارية 58/80mm",
      "مساعد القائمة الذكي و AI Copilot",
      "0% إيجار شهري · تملك لمرة واحدة",
    ],
    showcase: {
      topBadge: "4 عروض تفاعلية جاهزة للتجربة",
      openDemo: "افتح العرض الحي",
      caseStudy: "اقرأ دراسة الحالة",
      autoSlideActive: "يتبدل تلقائياً كل 5.5 ثوانٍ",
      autoSlidePaused: "تم إيقاف التبديل التلقائي",
      autoSlideHover: "متوقف مؤقتاً عند مرور المؤشر",
      bottomTag: "0% إيجار شهري · قاعدة بيانات خاصة",
      stats: {
        marginlab: {
          stat1Label: "مثال التكلفة / وجبة",
          stat2Label: "صافي الربح أونلاين",
          stat2Text: "+Rp 15,470 آمن",
        },
        equilens: {
          stat1Label: "تغطية أسهم IDX",
          stat2Label: "عمق التحليل",
          stat2Text: "30 مؤشر · رسم حي",
        },
        "menu-digital": {
          stat1Label: "أصناف جاهزة للتجربة",
          stat2Label: "ربط الكاشير",
          stat2Text: "QRIS ومزامنة فورية",
        },
        "kasir-pos": {
          stat1Label: "إيرادات المحاكاة",
          stat2Label: "صافي الربح التقديري",
          stat2Text: "+Rp 428,800 · PB1",
        },
      },
    },
    projects: {
      marginlab: {
        tagline:
          "حاسبة تكلفة من 3 ركائز، محاكاة عروض التوصيل ومستشار ذكاء اصطناعي",
        shortBenefit: "محاكاة مجانية للتكلفة والعروض",
        highlightMetric: "معيار SAK EMKM • وضع محاكاة آمن",
      },
      equilens: {
        tagline:
          "منصة تحليل ومقارنة احترافية لأكثر من 841 شركة مدرجة في بورصة IDX",
        shortBenefit: "منصة تحليل +841 سهماً في IDX",
        highlightMetric: "+841 سهماً • 30 مؤشراً مالياً",
      },
      "menu-digital": {
        tagline:
          "قائمة طلب فورية، دفع QRIS ديناميكي ومساعد قائمة بالذكاء الاصطناعي",
        shortBenefit: "محاكاة طلبات المطاعم والذكاء الاصطناعي",
        highlightMetric: "محاكاة 24/7 • QRIS ومساعد ذكي",
      },
      "kasir-pos": {
        tagline:
          "نظام كاشير فوري، تقارير أرباح PSAK 118 وملخص تنفيذي بالذكاء الاصطناعي",
        shortBenefit: "محاكاة POS وتقارير الأرباح و AI",
        highlightMetric: "ServeCore v4.2 • وضع محاكاة آمن",
      },
    },
    pillars: {
      eyebrow: "ثلاث ركائز · منظومة واحدة",
      title: "مصممة بمنطق مالي وتشغيلي حقيقي، لا مجرد واجهات.",
      hint: "انقر على أي بطاقة لعرض تفاصيل التنفيذ",
      detailPrefix: "تفاصيل الركيزة",
      problemHeading: "المشكلة التجارية التي نحلها",
      deliverablesHeading: "ما تحصل عليه عند التسليم",
      openDetail: "عرض التفاصيل",
      closeDetail: "إخفاء التفاصيل",
      discussBtn: "ناقش هذه الركيزة",
      items: [
        {
          summary:
            "أنظمة مبنية بفهم حقيقي للإدارة المالية، وحساب التكاليف من 3 ركائز، والضرائب والتدفق النقدي.",
          businessProblem:
            "معظم التطبيقات تسجل إجمالي المبيعات فقط، فيتفاجأ المالك نهاية الشهر بتآكل الأرباح بسبب عمولات التوصيل والخصومات غير المحسوبة.",
          deliverables: [
            "محرك تكلفة دقيق من 3 ركائز (المواد الخام، المصاريف المتغيرة، التغليف)",
            "محاكاة تسعير المحل مقابل تطبيقات التوصيل وصافي العائد بعد الخصم",
            "تقارير أرباح وخسائر تلقائية وفق معايير SAK EMKM و PSAK 118",
            "فصل تلقائي لضريبة 10% وتنبيهات فورية للأصناف الخاسرة",
          ],
          proofLabel: "عرض دراسة حالة MarginLab",
        },
        {
          summary:
            "كاشير فوري، وقائمة رقمية بـ QRIS، ولوحات تشغيل متكاملة تماماً مع الكاشير والمطبخ والإدارة.",
          businessProblem:
            "اشتراكات الكاشير الشهرية تستنزف ميزانية كل فرع سنوياً وتبقى مقيدة بقوالب ثابتة لا تلائم إجراءات عملك.",
          deliverables: [
            "قائمة رقمية بـ QRIS ترسل الطلبات مباشرة إلى شاشة المطبخ",
            "كاشير سريع مع اختصارات لوحة المفاتيح وطباعة حرارية 58mm",
            "تحكم بالمخزون والإضافات وصلاحيات منفصلة (مالك/مدير/كاشير)",
            "تملك لمرة واحدة: 100% من الكود وقاعدة البيانات ملك خاص لشركتك",
          ],
          proofLabel: "عرض دراسة حالة ServeCore POS",
        },
        {
          summary:
            "هندسة بيانات واسعة النطاق ووكلاء ذكاء اصطناعي عمليون لتحويل البيانات اليومية إلى قرارات سريعة.",
          businessProblem:
            "تتراكم بيانات المبيعات في جداول لا يقرؤها أحد، بينما ينهك الفريق في الرد على الأسئلة المتكررة يومياً.",
          deliverables: [
            "ملخص تنفيذي ذكي يومي للأرباح والأكثر مبيعاً واقتراحات الباقات",
            "مساعد قائمة ذكي 24/7 يوجه العملاء ويرفع متوسط قيمة الطلب",
            "لوحات تحليلات فورية متعددة المصادر بتحقق صارم للبيانات",
            "ذكاء اصطناعي مقيد بكتالوجك وإجراءاتك الرسمية فقط",
          ],
          proofLabel: "عرض دراسة حالة EquiLens",
        },
      ],
    },
    beam: {
      input1Eyebrow: "مدخل 01 · العميل",
      input1Title: "قائمة ذكية و QRIS",
      input2Eyebrow: "مدخل 02 · التكاليف",
      input2Title: "حاسبة MarginLab",
      coreEyebrow: "المحرك المركزي · فوري",
      coreSub: "قاعدة خاصة · 0% إيجار شهري",
      output1Eyebrow: "مخرج 01 · المحاسبة",
      output1Title: "أرباح PSAK 118 والضرائب",
      output2Eyebrow: "مخرج 02 · القرارات",
      output2Title: "مساعد الإدارة الذكي",
    },
    ownership: {
      tabStrata: "Strata Labs (1×)",
      tabSaas: "اشتراك SaaS",
      saasPrice: "Rp 249k–999k / فرع / شهرياً إلى الأبد",
      saasSubnote: "(يصل إلى Rp 6–24M للفرع خلال سنتين دون أي ملكية)",
      saasBullets: [
        "إيجار شهري مستمر لكل فرع وكل جهاز إضافي",
        "ميزات مقيدة بقوالب ثابتة من المزود",
        "بياناتك التشغيلية محبوسة داخل منصة خارجية",
        "بدون محرك تكلفة ثلاثي الركائز أو ذكاء اصطناعي مخصص",
      ],
      strataBullets: [
        "ملكية 100% للكود المصدري وقاعدة البيانات الخاصة بك",
        "سير عمل وتقارير مالية مصممة تماماً لإجراءات شركتك",
        "تكامل جاهز لحساب التكاليف و AI Copilot منذ اليوم الأول",
        "بدون أي رسوم ترخيص إضافية عند فتح فروع جديدة",
      ],
    },
    calculator: {
      eyebrow: "حاسبة التوفير · التملك مقابل الاشتراك",
      title: "احسب مقدار الإيجار البرمجي الشهري الذي يمكنك توفيره.",
      sub: "اضبط عدد الفروع ومدة التشغيل لمقارنة إجمالي اشتراكات الكاشير الشهرية مقابل التملك لمرة واحدة مع Strata Labs.",
      tierPro: "باقة Pro",
      tierPrime: "باقة Prime / الشركات",
      outletsLabel: "عدد الفروع",
      outletUnit: "فروع",
      yearsLabel: "مدة التشغيل",
      yearUnit: "سنوات",
      monthUnit: "شهر",
      refSaasLabel: "متوسط اشتراك SaaS المرجعي",
      onetimeBuildLabel: "استثمار توضيحي لمرة واحدة",
      totalSaasLabel: "إجمالي إيجار SaaS",
      breakEvenLabel: "فترة الاسترداد التقريبية",
      netSavingsLabel: "صافي التوفير المتوقع",
      netSavingsSub:
        "بالإضافة إلى ملكية دائمة 100% للكود وقاعدة البيانات الخاصة.",
      footnote: "أرقام توضيحية؛ يحدد العرض النهائي وفق نطاق مشروعك.",
      cta: "احصل على عرض مخصص لعملي",
    },
    formats: [
      {
        title: "لوحة الأرباح والتقارير التلقائية",
        duration: "تقديراً 1–2 أسبوع",
        description:
          "تابع التكاليف ومحاكاة العروض وصافي الهامش وملخصات المبيعات تلقائياً بدون جداول يدوية.",
      },
      {
        title: "نظام كاشير POS وقائمة رقمية مخصصة",
        duration: "تقديراً 2–3 أسابيع",
        description:
          "للمقاهي والمطاعم والتجزئة بنظام كاشير فوري و QRIS ديناميكي وتقارير أرباح بدون اشتراكات شهرية.",
      },
      {
        title: "تطبيق ويب تشغيلي للأعمال",
        duration: "تقديراً 2–4 أسابيع",
        description:
          "إدارة الطلبات والمخزون وبوابات العملاء أو CRM خفيف مصمم خصيصاً لإجراءات شركتك.",
      },
      {
        title: "الأتمتة ووكلاء الذكاء الاصطناعي",
        duration: "نطاق مخصص",
        description:
          "وكلاء مبيعات وخدمة عملاء بالذكاء الاصطناعي 24/7، مصنع محتوى تلقائي (ريلز وكاروسيل)، ومساعد قائمة وملخصات مالية يومية.",
      },
    ],
    process: {
      eyebrow: "آلية العمل",
      title: "خطوات منظمة من الملخص الأولي حتى تسليم الأصل الكامل.",
      hint: "انقر على كل مرحلة لعرض المخرجات",
      stepBadge: "مرحلة",
      prepHeading: "ما تحتاج إلى تجهيزه",
      outputHeading: "المخرجات العملية التي تستلمها",
      activeLabel: "معروض حالياً",
      detailLabel: "تفاصيل المرحلة",
      nextStepLabel: "المرحلة التالية",
      doneNote: "✓ انتقال الملكية الكاملة 100% لشركتك",
      startStep1Btn: "ابدأ من المرحلة 01",
      steps: [
        {
          title: "إرسال الملخص وجلسة نقاش مجانية",
          summary:
            "شارك التحديات التشغيلية أو تسرب الأرباح عبر واتساب أو مكالمة سريعة.",
          duration: "15–30 دقيقة (مجاناً)",
          clientPrep:
            "صف لنا مسار البيع الحالي مع مثال للفاتورة أو القائمة وأكثر المهام استهلاكاً للوقت.",
          outputs: [
            "تشخيص سريع لنقاط تسرب الأرباح والاختناقات التشغيلية",
            "توصية بأنسب صيغة للنظام دون ميزات زائدة",
            "تقدير واضح لتكلفة التملك والجدول الزمني",
          ],
        },
        {
          title: "المخطط التفصيلي وعرض سعر شفاف",
          summary:
            "تستلم مخطط الميزات ومعاينة الشاشات وجدول التنفيذ وسعراً نهائياً واضحاً بلا رسوم مخفية.",
          duration: "1–2 يوم عمل",
          clientPrep:
            "مراجعة وثيقة النطاق واعتماد الميزات الأساسية وسداد دفعة 50% لبدء التنفيذ.",
          outputs: [
            "وثيقة نطاق العمل وضمان الملكية الكاملة 100%",
            "معاينة الشاشات وتوزيع الصلاحيات (مالك، مدير، كاشير)",
            "تواريخ مراحل واضحة وسياسة تعديلات شفافة",
          ],
        },
        {
          title: "التطوير والتجربة الحية",
          summary:
            "يبنى النظام بشكل معياري مع رابط تجريبي حي 24/7 لتجربته على الهاتف والحاسوب.",
          duration: "5–14 يوم عمل",
          clientPrep:
            "جرب الرابط على أجهزة المحل وتحقق من الفاتورة والتقارير وشاركنا ملاحظات التحسين.",
          outputs: [
            "رابط تجريبي مباشر يعمل 24 ساعة طوال فترة التطوير",
            "تخصيص الهوية البصرية والفاتورة الحرارية 58mm وإجراءاتك",
            "اختبار شامل للمعاملات والتكاليف والضرائب وردود الذكاء الاصطناعي",
          ],
        },
        {
          title: "تسليم الأصول وتدريب الفريق",
          summary:
            "نشر النظام على قاعدتك الخاصة وتسليم الكود الكامل مع جلسة تدريب عملية لفريقك.",
          duration: "يوم تدريب + ضمان",
          clientPrep:
            "سداد الدفعة النهائية 50% بعد الموافقة وجلسة تعريفية لمدة 30 دقيقة لموظفيك.",
          outputs: [
            "نشر كامل على حسابك السحابي وقاعدة بياناتك الخاصة",
            "تسليم الكود المصدري وصلاحيات الإدارة ودليل فيديو/PDF",
            "ضمان إصلاح الأعطال التقنية بعد الإطلاق لراحة بالك",
          ],
        },
      ],
    },
    faq: [
      {
        question: "هل النظام فعلاً بدفعة واحدة دون أي اشتراك شهري؟",
        answer:
          "نعم، 0% رسوم ترخيص شهرية لـ Strata Labs. تدفع مرة واحدة للتطوير وتمتلك الكود وقاعدة البيانات بالكامل.",
      },
      {
        question: "ما الفرق بينكم وبين تطبيقات الكاشير بالاشتراك مثل Majoo و Moka؟",
        answer:
          "تطبيقات الاشتراك تفرض رسوماً شهرية دائمة لكل فرع بقوالب ثابتة، بينما نبني لك نظاماً خاصاً وفق إجراءاتك مع حساب التكاليف و AI Copilot بدفعة واحدة.",
      },
      {
        question: "كم يستغرق تنفيذ النظام حتى يصبح جاهزاً للعمل؟",
        answer:
          "بفضل بنيتنا المجربة في 4 أنظمة حية، يستغرق لوح الأرباح 1–2 أسبوع ونظام الكاشير مع القائمة الرقمية 2–3 أسابيع.",
      },
      {
        question: "هل يمكن تخصيص الميزات والتقارير حسب إجراءات عملي؟",
        answer:
          "نعم 100%. نرسم معك مسار الطلبات وصلاحيات الموظفين وشكل الفاتورة وتقرير الأرباح قبل البدء.",
      },
      {
        question: "ما الضمان والدعم المتاح بعد التسليم؟",
        answer:
          "يشمل كل مشروع ضماناً لإصلاح الأخطاء التقنية وتدريباً للفريق، مع إمكانية التوسع وإضافة فروع أو وحدات لاحقاً.",
      },
    ],
    brief: {
      riskBadgeStrong: "جلسة نقاش وتشخيص مجانية دون حد زمني",
      riskBadgeRest:
        "قبل أي دفعة، ولا تستمر إلا إذا كان المخطط مناسباً تماماً لعملك.",
      checkmarks: [
        "رد مباشر من المؤسس خلال 24 ساعة",
        "جلسة نقاش وتشخيص مجانية ومفتوحة",
        "مخطط واضح وعرض سعر نهائي دون أي التزام مسبق",
      ],
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: أحمد كريم",
      bizLabel: "اسم النشاط / المجال",
      bizPlaceholder: "مثال: مقهى الواحة / مطاعم",
      formatLabel: "نوع النظام",
      budgetLabel: "الميزانية التقريبية",
      notesLabel: "اشرح باختصار احتياج عملك",
      notesPlaceholder:
        "مثال: أرغب باستبدال كاشير الاشتراك الشهري بنظام مملوك مع حساب تلقائي للتكاليف والأرباح لفرعين...",
      formatOptions: [
        "لوحة الأرباح والتقارير التلقائية",
        "نظام كاشير POS وقائمة رقمية مخصصة",
        "تطبيق ويب تشغيلي للأعمال",
        "الأتمتة ووكلاء الذكاء الاصطناعي",
        "غير متأكد بعد / استشارة مجانية",
      ],
    },
    ai: {
      closeBtn: "إغلاق AI",
      statusOnline: "● متصل 24/7 · اسأل قبل واتساب",
      bannerTitle: "متردد في اختيار النظام الأنسب؟",
      bannerSub:
        "تحدث مع مستشار Strata AI على مدار الساعة لمعرفة التقديرات وملاءمة النظام قبل مراسلة طارق مباشرة.",
      bannerCta: "اسأل مستشار AI الآن",
      welcome:
        "أهلاً بك! أنا **مستشار Strata AI**. قبل التواصل المباشر مع طارق، اسألني عن النظام الأنسب لنشاطك، المقارنة مع تطبيقات الاشتراك، الميزانية أو مدة التنفيذ.",
      quickHeading: "أسئلة سريعة:",
      quickQuestions: [
        "لدي مقهى أو مطعم، ما النظام الأنسب لي؟",
        "ما الفرق بين التملك وتطبيقات Majoo / Moka؟",
        "ما الميزانية التقديرية ومدة التنفيذ؟",
        "هل تكاليف الخادم والنطاق مجانية؟",
        "هل يمكن عقد اجتماع أونلاين أو حضوري؟",
      ],
      waHandoff: "أكمل هذه المحادثة عبر واتساب مع طارق",
      copyToBrief: "نسخ المحادثة إلى نموذج المشروع",
      chatAttachedBadge: "تم إرفاق ملخص محادثة AI",
      inputPlaceholder: "اسأل عن الكاشير، التكاليف، الميزانية أو SOP...",
    },
    enterpriseTrust: {
      eyebrow: "ضمان الأمان والملكية بمعايير المؤسسات",
      title: "أصل رقمي مملوك لشركتك بالكامل دون تقييد من أي مزود.",
      items: [
        {
          title: "تشفير TLS وقاعدة بيانات خاصة",
          desc: "تعمل جميع المعاملات والتقارير عبر HTTPS/TLS داخل قاعدة بياناتك الخاصة والمعزولة تماماً.",
        },
        {
          title: "ملكية 100% للكود المصدري",
          desc: "يتم تسليم مستودع Git الكامل عند الانتهاء لتظل الملكية الفكرية دائمة لشركتك.",
        },
        {
          title: "بدون تقييد مزودين",
          desc: "لا توجد رسوم شهرية لكل فرع، ويمكن تطوير النظام وتوسيعه مستقبلاً بحرية تامة.",
        },
        {
          title: "ضمان الأعطال وتدريب الفريق",
          desc: "يشمل ضمان إصلاح الأعطال التقنية بعد الإطلاق وجلسة تدريب عملية لموظفيك.",
        },
      ],
    },
    footer: {
      studioTagline:
        "استوديو تطوير أنظمة الأعمال ولوحات الأرباح والذكاء الاصطناعي المخصص بملكية كاملة.",
      colSystems: "الأنظمة الحية",
      colStudio: "الاستوديو والنموذج",
      colConnect: "التواصل",
      openAiLink: "اسأل Strata AI (24/7)",
      legalRight: "0% إيجار شهري · ملكية 100% للكود والبيانات",
    },
    caseStudy: {
      backToWork: "العودة للأعمال الحية",
      openDemo: "افتح العرض الحي",
      problemEyebrow: "01 · تحدي الأعمال",
      problemTitle: "المشكلة الميدانية",
      solutionEyebrow: "02 · الحل الهندسي",
      solutionTitle: "البنية والأثر التجاري",
      featuresEyebrow: "قدرات النظام",
      featuresTitle: "الميزات الأساسية العاملة",
      prodEyebrow: "العرض التجريبي مقابل النسخة الإنتاجية",
      prodTitle: "مواصفات النسخة الإنتاجية للعميل",
      prodSub:
        "الرابط أعلاه يعمل في وضع المحاكاة الآمن للتجربة الحرة. عند التنفيذ لشركتك يُبنى النظام كأصل خاص بالكامل:",
      ctaTitle: "هل تريد نظاماً مماثلاً لعملك؟",
      ctaSub:
        "شاركنا احتياجك باختصار ليتم تحديد هذا النوع تلقائياً في نموذج واتساب.",
      ctaPrimary: "استشر حول هذا النظام",
      ctaSecondary: "جرب العرض الحي",
      exploreMore: "استكشف الأنظمة الحية الأخرى",
    },
  },
};
