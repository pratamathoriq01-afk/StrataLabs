import type { V8LocalePack } from "./v8-types";

export const V8_PART_2: Record<"zh" | "ja" | "ko" | "ar", V8LocalePack> = {
  zh: {
    heroProofs: [
      { value: "4 套系统", label: "在线沙盒即刻体验" },
      { value: "0%", label: "月度软件订阅费" },
      { value: "841+ IDX", label: "实时数据分析规模" },
      { value: "100%", label: "源码与私有库归属" },
    ],
    industry: {
      all: "全部行业",
      fnb: "餐饮与咖啡",
      retail: "零售与批发",
      b2b: "数据分析与 B2B",
      bestFit: "最匹配",
    },
    showcaseSuffixes: {
      stocks: "+ 只股票",
      activeItems: " 道演示菜品",
    },
    previews: {
      marginlab: {
        header: "三支柱成本核算 · SAK EMKM",
        safePromo: "促销安全 +Rp 24,450",
        p1: "主要原料",
        p2: "变动能耗",
        p3: "包装耗材",
        totalLabel: "单份纯成本示例",
        storePrice: "堂食售价",
        onlinePrice: "外卖售价",
        netPayout: "实际到手",
      },
      equilens: {
        headerShort: "30 项指标 · IDX",
        headerFull: "30 项基本面指标 · IDX",
        stocksBadge: "841+ 上市股",
        secBank: "四大银行",
        secEnergy: "能源",
        secConsumer: "消费",
        liveChartChip: "实时图表",
      },
      menuDigital: {
        channels: "堂食、外带与配送 · 24 小时",
        qrisBadge: "动态 QRIS",
        aiPrefix: "AI 点餐助手：",
        aiRecBefore: "热销推荐：",
        aiRecAfter: "+ 椰糖拿铁。下单后实时直连 ServeCore POS。",
        flowSteps: "选菜 → QRIS → POS",
        demoStatusLabel: "演示状态：",
        demoStatusVal: "24 小时开放",
        optionsLabel: "自定义：",
      },
      kasirPos: {
        header: "自动损益报表 · SAK EMKM",
        netRev: "模拟净营业额",
        estProfit: "预估净利润",
        aiTip:
          "建议组合 Ayam Geprek + 椰糖拿铁（毛利 65%），并自动拆分 PB1 税费（Rp 73,500）。",
        footerLeft: "在线订单实时队列 · / 与 F2 快捷键",
        footerRight: "58mm 小票 · 导出 CSV",
      },
    },
    architecture: {
      autoCycling: "自动轮播中",
      paused: "自动轮播已暂停",
      pausedHover: "悬停时已暂停",
      layers: [
        {
          eyebrow: "输入 01 · 顾客端",
          title: "AI 数字菜单与 QRIS",
          flowNote:
            "数据流：顾客通过动态 QRIS 自助下单，订单毫秒级进入后厨与 ServeCore POS 队列。",
          desc: "顾客在 AI 点餐助手引导下通过动态 QRIS 下单，无需人工抄单，自动直推收银台与后厨。",
          bullets: [
            "堂食、自取与配送统一在高速移动端目录完成",
            "24/7 AI 点餐助手自动推荐搭配并提升客单价",
            "实时同步至 ServeCore POS 收银界面",
          ],
          stackTag: "01 · 顾客下单",
          stackTitle: "AI 数字菜单与 QRIS",
        },
        {
          eyebrow: "输入 02 · 配方成本",
          title: "MarginLab 三支柱成本",
          flowNote:
            "数据流：每售出一份餐品，系统自动按三支柱标准匹配真实成本（Rp 10,450/份）。",
          desc: "每份销量实时核算主料、变动能耗与包装三大成本，彻底杜绝平台抽成与满减导致的隐性亏损。",
          bullets: [
            "自动拆分主料、燃气水电与包装耗材成本",
            "上线前精准模拟外卖平台佣金与满减到手净利",
            "即时预警低毛利或亏损菜品",
          ],
          stackTag: "02 · 成本核算",
          stackTitle: "MarginLab 三支柱",
        },
        {
          eyebrow: "核心引擎 · 实时同步",
          title: "ServeCore POS Hub",
          flowNote:
            "数据流：现金、QRIS 收款及 58mm 热敏小票记录全部安全写入贵司独立私有数据库。",
          desc: "部署在贵司私有云端数据库的收银与后厨核心中枢，零月度软件租金，完全自主可控。",
          bullets: [
            "支持 58mm 热敏小票打印与极速键盘快捷键",
            "老板、店长与收银/后厨多角色权限隔离",
            "100% 私有数据库与源码归企业永久所有",
          ],
          stackTag: "03 · 核心引擎",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "输出 · 经营决策",
          title: "损益报表、PB1 与 AI 副驾驶",
          flowNote:
            "数据流：净营收、总成本、10% PB1 税费及 AI 套餐建议每日自动汇总生成。",
          desc: "所有日常交易自动沉淀为损益报表、10% 餐饮税费拆分及 AI 经营副驾驶决策建议。",
          bullets: [
            "净营业额、总成本与净利润全自动实时核算",
            "10% PB1 餐饮税自动分账，财务核对更轻松",
            "AI 经营日报每日推送套餐与备货建议",
          ],
          stackTag: "04 · 经营输出",
          stackTitle: "损益表与 AI 副驾驶",
        },
      ],
    },
    security: {
      inspectBtn: "查看安全技术规格",
      modalTitle: "可验证的企业级安全规格",
      modalSub: "Strata Labs 所有交付系统中实际运行的底层安全防护",
      closeBtn: "已了解并关闭",
      vaultCaption: "TLS 1.3 全程加密 · 独立私有云数据库",
      analyticsCaption: "实时净利润与 AI 经营副驾驶",
      ownershipTags: ["100% 源码所有权", "零供应商锁定"],
      impactMetrics: [
        { value: "4 套系统", label: "真实上线可交互演示的生产级应用" },
        { value: "841+ 股票", label: "EquiLens IDX 实时处理的市场数据规模" },
        { value: "Rp 0 / 月", label: "向 Strata Labs 支付的月度软件租金永久为零" },
      ],
      specs: [
        {
          label: "传输层加密",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2 年)",
          detail: "全部浏览器请求、表单与 API 通信全程强制加密传输。",
        },
        {
          label: "HTTP 安全响应头 (A+ 级)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "有效抵御点击劫持、MIME 嗅探与跨站脚本注入风险。",
        },
        {
          label: "独立私有数据库隔离",
          value: "每位客户 100% 独立云端账户",
          detail: "企业交易记录与配方数据绝不与其他外部商户混存。",
        },
        {
          label: "AI API 限流与密钥保护",
          value: "20 次 / 10 分钟限流 + 服务端 Header 鉴权",
          detail: "API 密钥仅存放于服务端请求头，并强制限制 12 KB 请求体大小。",
        },
        {
          label: "基于角色的访问控制 (RBAC)",
          value: "老板 / 店长 / 收银员 + 员工 PIN 门禁",
          detail: "核心利润报表与敏感系统设置仅限授权负责人访问。",
        },
        {
          label: "公开演示沙盒隔离",
          value: "?demo=true 100% 本地隔离模拟",
          detail: "公开演示环境完全隔离，绝不触碰任何真实客户生产数据库。",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499k / 店 / 月",
      prime: "Rp 999k / 店 / 月",
    },
    briefExtra: {
      copyBtn: "复制需求",
      copiedBtn: "已复制",
      budgetOptions: [
        "< Rp 300万",
        "Rp 300万 – 500万",
        "Rp 500万 – 1500万",
        "> Rp 1500万 / 定制",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `省钱测算：${outlets} 家门店，周期 ${years} 年（${tierLabel}），预计节省 ${savings}（回本约 ${be} 个月）。`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets} 家门店 · ${years} 年 · 省 ${savings}`,
    },
    backToTop: "返回顶部",
    mobileSlotBadge: "2027 Q1 · 开放",
  },

  ja: {
    heroProofs: [
      { value: "4システム", label: "今すぐ試せる稼働デモ" },
      { value: "0%", label: "月額ソフト利用料" },
      { value: "841+ IDX", label: "リアルタイム分析規模" },
      { value: "100%", label: "コード・DB自社所有" },
    ],
    industry: {
      all: "全業種",
      fnb: "カフェ・飲食",
      retail: "小売・店舗",
      b2b: "データ分析・B2B",
      bestFit: "最適プラン",
    },
    showcaseSuffixes: {
      stocks: "+ 銘柄",
      activeItems: " 品目デモ",
    },
    previews: {
      marginlab: {
        header: "3本柱原価計算 · SAK EMKM",
        safePromo: "黒字販促 +Rp 24,450",
        p1: "主食材",
        p2: "変動光熱費",
        p3: "包材",
        totalLabel: "1食あたり純原価（例）",
        storePrice: "店内価格",
        onlinePrice: "デリバリー価格",
        netPayout: "手残り額",
      },
      equilens: {
        headerShort: "30指標 · IDX",
        headerFull: "30財務ファンダメンタル指標 · IDX",
        stocksBadge: "841+ 銘柄",
        secBank: "大手銀行",
        secEnergy: "エネルギー",
        secConsumer: "消費財",
        liveChartChip: "ライブチャート",
      },
      menuDigital: {
        channels: "店内・テイクアウト・配達 · 24時間",
        qrisBadge: "動的 QRIS",
        aiPrefix: "AIメニュー案内：",
        aiRecBefore: "人気おすすめ：",
        aiRecAfter: "＋黒糖ラテ。ServeCore POSへ即時連携されます。",
        flowSteps: "メニュー選択 → QRIS → POS",
        demoStatusLabel: "デモ状態：",
        demoStatusVal: "24時間稼働",
        optionsLabel: "カスタム：",
      },
      kasirPos: {
        header: "損益計算レポート · SAK EMKM",
        netRev: "純売上高（デモ）",
        estProfit: "推計純利益",
        aiTip:
          "Ayam Geprek＋黒糖ラテのセット提案（利益率65%）とPB1税（Rp 73,500）の自動仕分け。",
        footerLeft: "リアルタイム注文キュー · / & F2対応",
        footerRight: "58mmレシート · CSV出力",
      },
    },
    architecture: {
      autoCycling: "自動切替中",
      paused: "自動切替を一時停止中",
      pausedHover: "ホバー中は一時停止",
      layers: [
        {
          eyebrow: "入力 01 · 来店客",
          title: "AIデジタルメニュー & QRIS",
          flowNote:
            "データ連携：お客様のQRIS注文が厨房キューとServeCore POSへ即座に届きます。",
          desc: "AIメニュー案内に沿って動的QRISでセルフ注文でき、手入力なしでPOSと厨房へ自動連携します。",
          bullets: [
            "店内・テイクアウト・配達を1つの高速カタログで対応",
            "24時間対応のAIメニュー案内で注文単価を向上",
            "ServeCore POS画面へリアルタイム同期",
          ],
          stackTag: "01 · 注文入力",
          stackTitle: "AIメニュー & QRIS",
        },
        {
          eyebrow: "入力 02 · レシピ原価",
          title: "MarginLab 3本柱原価",
          flowNote:
            "データ連携：販売された各商品の3本柱原価（Rp 10,450/食）を自動で照合します。",
          desc: "販売ごとに食材・変動費・包材の3本柱原価を算出し、デリバリー手数料や販促による利益漏れを防ぎます。",
          bullets: [
            "食材・光熱費・包材の原価構成を自動分解",
            "販促開始前にデリバリー手数料と手残り純利益を試算",
            "低利益・赤字メニューを即座にアラート表示",
          ],
          stackTag: "02 · 原価計算",
          stackTitle: "MarginLab 3本柱",
        },
        {
          eyebrow: "コアエンジン · リアルタイム",
          title: "ServeCore POS Hub",
          flowNote:
            "データ連携：現金・QRIS決済と58mmレシート履歴が貴社専有データベースへ安全保存されます。",
          desc: "月額利用料0%で貴社専有クラウドDB上で稼働する、レジと厨房の中核オペレーション基盤です。",
          bullets: [
            "58mmサーマルレシート印字と高速キーボード操作対応",
            "オーナー・管理者・スタッフの明確な権限分離",
            "100%専有データベースとソースコードを自社所有",
          ],
          stackTag: "03 · コア基盤",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "出力 · 経営判断",
          title: "損益レポート・PB1・AIコパイロット",
          flowNote:
            "データ連携：純売上・総原価・PB1税10%・AIセット提案が毎日自動で集計されます。",
          desc: "日々の取引データから損益レポート、10%飲食税の仕分け、AI経営提案を自動生成します。",
          bullets: [
            "純売上高・総原価・純利益を自動でリアルタイム集計",
            "10% PB1飲食税を自動分離し経理チェックを効率化",
            "AI経営サマリーが売れ筋セットと在庫施策を提案",
          ],
          stackTag: "04 · 経営出力",
          stackTitle: "損益 & AIコパイロット",
        },
      ],
    },
    security: {
      inspectBtn: "セキュリティ仕様を見る",
      modalTitle: "検証可能なセキュリティ仕様",
      modalSub: "Strata Labsの全システムで実装されている実稼働の保護設計",
      closeBtn: "閉じる",
      vaultCaption: "TLS 1.3 暗号化 · 専有クラウドDB",
      analyticsCaption: "リアルタイム純利益 & AIコパイロット",
      ownershipTags: ["100%ソースコード所有", "ゼロ・ベンダーロックイン"],
      impactMetrics: [
        { value: "4システム", label: "今すぐ操作検証できる稼働中の業務アプリ" },
        { value: "841+ 銘柄", label: "EquiLens IDXがリアルタイム処理する市場規模" },
        { value: "Rp 0 / 月", label: "Strata Labsへの月額ソフトライセンス料は永続ゼロ" },
      ],
      specs: [
        {
          label: "通信経路の暗号化",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2年)",
          detail: "全ブラウザ通信・フォーム・APIを常に暗号化して保護します。",
        },
        {
          label: "HTTPセキュリティヘッダ (A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "クリックジャッキングや不正スクリプト注入を防ぎます。",
        },
        {
          label: "専有プライベートDB分離",
          value: "クライアントごとに100%独立クラウド環境",
          detail: "取引データやレシピが他社データと混在することはありません。",
        },
        {
          label: "AI API保護 & レート制限",
          value: "20回 / 10分制限 + サーバー側Header認証",
          detail: "APIキーをサーバー側ヘッダで管理し12KB上限を適用しています。",
        },
        {
          label: "ロール別アクセス制御 (RBAC)",
          value: "オーナー・管理者・レジ + スタッフPIN認証",
          detail: "利益レポートや重要設定は権限のあるオーナーのみ閲覧可能です。",
        },
        {
          label: "公開サンドボックス分離",
          value: "?demo=true 100%ローカル独立デモ",
          detail: "公開デモは本番データベースに一切アクセスしない安全設計です。",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499k / 店舗 / 月",
      prime: "Rp 999k / 店舗 / 月",
    },
    briefExtra: {
      copyBtn: "内容をコピー",
      copiedBtn: "コピー済",
      budgetOptions: [
        "< Rp 3M",
        "Rp 3 – 5M",
        "Rp 5 – 15M",
        "> Rp 15M / 要相談",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `試算結果：${outlets}店舗・${years}年間（${tierLabel}）、想定削減額 ${savings}（回収目安 約${be}ヶ月）。`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets}店舗 · ${years}年 · 削減 ${savings}`,
    },
    backToTop: "トップへ戻る",
    mobileSlotBadge: "2027 Q1 · 受付中",
  },

  ko: {
    heroProofs: [
      { value: "4개 시스템", label: "지금 체험 가능한 데모" },
      { value: "0%", label: "월 소프트웨어 구독료" },
      { value: "841+ IDX", label: "실시간 데이터 규모" },
      { value: "100%", label: "코드·DB 고객 소유" },
    ],
    industry: {
      all: "전체 업종",
      fnb: "카페 & F&B",
      retail: "리테일 & 매장",
      b2b: "데이터 & B2B",
      bestFit: "최적 추천",
    },
    showcaseSuffixes: {
      stocks: "+ 종목",
      activeItems: "개 메뉴 활성",
    },
    previews: {
      marginlab: {
        header: "3대 원가 계산기 · SAK EMKM",
        safePromo: "안전 프로모션 +Rp 24,450",
        p1: "주원재료",
        p2: "변동 경비",
        p3: "포장재",
        totalLabel: "1인분 순원가 합계 (예시)",
        storePrice: "매장가",
        onlinePrice: "배달앱가",
        netPayout: "실수령액",
      },
      equilens: {
        headerShort: "30 지표 · IDX",
        headerFull: "30개 핵심 재무 지표 · IDX",
        stocksBadge: "841+ 상장사",
        secBank: "대형 은행",
        secEnergy: "에너지",
        secConsumer: "소비재",
        liveChartChip: "실시간 차트",
      },
      menuDigital: {
        channels: "매장·포장·배달 · 24시간",
        qrisBadge: "동적 QRIS",
        aiPrefix: "AI 메뉴 어시스턴트: ",
        aiRecBefore: "인기 추천: ",
        aiRecAfter: "+ 팜슈가 라떼. ServeCore POS로 즉시 동기화됩니다.",
        flowSteps: "메뉴 선택 → QRIS → POS",
        demoStatusLabel: "데모 상태: ",
        demoStatusVal: "24시간 활성",
        optionsLabel: "옵션: ",
      },
      kasirPos: {
        header: "자동 손익계산서 · SAK EMKM",
        netRev: "순매출 (시뮬레이션)",
        estProfit: "추정 순이익",
        aiTip:
          "Ayam Geprek + 라떼 번들(마진 65%) 추천 및 PB1 세금 자동 분리(Rp 73,500).",
        footerLeft: "실시간 온라인 대기열 · / & F2 단축키",
        footerRight: "58mm 영수증 · CSV 내보내기",
      },
    },
    architecture: {
      autoCycling: "자동 전환 중",
      paused: "자동 전환 일시정지",
      pausedHover: "마우스 오버 일시정지",
      layers: [
        {
          eyebrow: "입력 01 · 고객",
          title: "AI 디지털 메뉴 & QRIS",
          flowNote:
            "데이터 흐름: 고객 QRIS 주문이 주방 대기열과 ServeCore POS로 즉시 전달됩니다.",
          desc: "AI 메뉴 어시스턴트 안내에 따라 동적 QRIS로 셀프 주문하며 카운터와 주방에 실시간 연동됩니다.",
          bullets: [
            "매장·포장·배달을 하나의 빠른 카탈로그로 통합",
            "24/7 AI 메뉴 어시스턴트로 자동 추천 및 객단가 상승",
            "ServeCore POS 화면으로 즉시 실시간 동기화",
          ],
          stackTag: "01 · 주문 입력",
          stackTitle: "AI 디지털 메뉴 & QRIS",
        },
        {
          eyebrow: "입력 02 · 레시피 원가",
          title: "MarginLab 3대 원가",
          flowNote:
            "데이터 흐름: 판매된 각 메뉴가 3대 원가(Rp 10,450/인분)와 자동으로 매칭됩니다.",
          desc: "판매되는 모든 메뉴에 원재료·변동 경비·포장재 원가를 반영해 마진 누수를 원천 차단합니다.",
          bullets: [
            "주재료, 공과금, 포장재 원가 구조 자동 분리",
            "배달앱 수수료 및 할인 프로모션 실수령액 사전 시뮬레이션",
            "저마진 또는 적자 메뉴 즉시 감지",
          ],
          stackTag: "02 · 원가 엔진",
          stackTitle: "MarginLab 3대 원가",
        },
        {
          eyebrow: "코어 엔진 · 실시간",
          title: "ServeCore POS Hub",
          flowNote:
            "데이터 흐름: 현금·QRIS 결제와 58mm 영수증 기록이 전용 프라이빗 DB에 안전 저장됩니다.",
          desc: "월 구독료 0%로 귀사 전용 클라우드 데이터베이스에서 구동되는 카운터·주방 핵심 허브입니다.",
          bullets: [
            "58mm 영수증 프린터 및 빠른 키보드 단축키 지원",
            "대표·관리자·캐셔/주방 직급별 접근 권한 분리",
            "100% 전용 데이터베이스와 소스코드 영구 소유",
          ],
          stackTag: "03 · 코어 엔진",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "출력 · 의사결정",
          title: "손익 리포트, PB1 & AI 코파일럿",
          flowNote:
            "데이터 흐름: 순매출, 총원가, PB1 10% 세금 및 AI 번들 추천이 매일 자동 집계됩니다.",
          desc: "모든 거래가 일일 손익 리포트, 10% PB1 세금 정산, AI 경영 인사이트로 자동 요약됩니다.",
          bullets: [
            "순매출, 총원가, 순이익 자동 실시간 산출",
            "10% PB1 세금 자동 분리로 간편한 세무 정산",
            "AI 경영 요약이 일일 번들 및 재고 전략 제안",
          ],
          stackTag: "04 · 경영 출력",
          stackTitle: "손익 & AI 코파일럿",
        },
      ],
    },
    security: {
      inspectBtn: "보안 기술 사양 보기",
      modalTitle: "검증 가능한 보안 기술 사양",
      modalSub: "Strata Labs 모든 시스템에 실제 적용된 보안 아키텍처",
      closeBtn: "확인 및 닫기",
      vaultCaption: "TLS 1.3 암호화 · 전용 클라우드 DB",
      analyticsCaption: "실시간 순이익 & AI 코파일럿",
      ownershipTags: ["100% 소스코드 소유", "제로 벤더 락인"],
      impactMetrics: [
        { value: "4개 시스템", label: "지금 바로 테스트할 수 있는 실전 운영 앱" },
        { value: "841+ 종목", label: "EquiLens IDX가 실시간 처리하는 시장 데이터" },
        { value: "Rp 0 / 월", label: "Strata Labs 월 소프트웨어 구독료 영구 0원" },
      ],
      specs: [
        {
          label: "전송 구간 암호화",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2년)",
          detail: "모든 브라우저, 폼 및 API 통신을 전 구간 암호화합니다.",
        },
        {
          label: "HTTP 보안 헤더 (A+ 등급)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "클릭재킹 및 비인가 스크립트 삽입을 차단합니다.",
        },
        {
          label: "전용 데이터베이스 격리",
          value: "고객사별 100% 독립 클라우드 계정",
          detail: "거래 내역과 레시피 데이터가 타사와 절대 혼합되지 않습니다.",
        },
        {
          label: "AI API 보호 및 호출 제한",
          value: "10분당 20회 제한 + 서버 Header 인증",
          detail: "API 키를 서버 헤더에 격리하고 12KB 요청 제한을 적용합니다.",
        },
        {
          label: "역할 기반 접근 제어 (RBAC)",
          value: "대표·관리자·캐셔 + 직원 PIN 게이트",
          detail: "민감한 손익 리포트와 설정은 인가된 소유자만 접근합니다.",
        },
        {
          label: "공개 샌드박스 격리",
          value: "?demo=true 100% 로컬 시뮬레이션 모드",
          detail: "공개 데모는 실제 고객 프로덕션 DB와 완전히 분리됩니다.",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499k / 매장 / 월",
      prime: "Rp 999k / 매장 / 월",
    },
    briefExtra: {
      copyBtn: "브리프 복사",
      copiedBtn: "복사됨",
      budgetOptions: [
        "< Rp 3M",
        "Rp 3 – 5M",
        "Rp 5 – 15M",
        "> Rp 15M / 맞춤",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `절감 시뮬레이션: ${outlets}개 매장, ${years}년 (${tierLabel}), 예상 절감 ${savings} (손익분기 약 ${be}개월).`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets}개 매장 · ${years}년 · 절감 ${savings}`,
    },
    backToTop: "맨 위로",
    mobileSlotBadge: "2027 Q1 · 예약가능",
  },

  ar: {
    heroProofs: [
      { value: "4 أنظمة", label: "عروض حية جاهزة للتجربة" },
      { value: "0%", label: "إيجار برمجي شهري" },
      { value: "+841 IDX", label: "نطاق البيانات الحية" },
      { value: "100%", label: "ملكية الكود والبيانات" },
    ],
    industry: {
      all: "جميع القطاعات",
      fnb: "المقاهي والمطاعم",
      retail: "التجزئة والمتاجر",
      b2b: "التحليلات و B2B",
      bestFit: "الأنسب لك",
    },
    showcaseSuffixes: {
      stocks: "+ سهم",
      activeItems: " أصناف نشطة",
    },
    previews: {
      marginlab: {
        header: "حاسبة التكلفة ثلاثية الركائز · SAK EMKM",
        safePromo: "عرض آمن +Rp 24,450",
        p1: "المواد الأساسية",
        p2: "المصاريف المتغيرة",
        p3: "التغليف",
        totalLabel: "صافي التكلفة / وجبة (مثال)",
        storePrice: "سعر المحل",
        onlinePrice: "سعر التوصيل",
        netPayout: "صافي العائد",
      },
      equilens: {
        headerShort: "30 مؤشراً · IDX",
        headerFull: "30 مؤشراً مالياً أساسياً · IDX",
        stocksBadge: "+841 سهماً",
        secBank: "البنوك الكبرى",
        secEnergy: "الطاقة",
        secConsumer: "الاستهلاكي",
        liveChartChip: "رسم حي",
      },
      menuDigital: {
        channels: "محلي وسفري وتوصيل · 24/7",
        qrisBadge: "QRIS ديناميكي",
        aiPrefix: "مساعد القائمة الذكي: ",
        aiRecBefore: "الأكثر طلباً: ",
        aiRecAfter: "+ لاتيه سكر النخيل. مزامنة فورية إلى ServeCore POS.",
        flowSteps: "القائمة ← QRIS ← الكاشير",
        demoStatusLabel: "حالة العرض: ",
        demoStatusVal: "متاح 24/7",
        optionsLabel: "التخصيص: ",
      },
      kasirPos: {
        header: "تقرير الأرباح والخسائر · SAK EMKM",
        netRev: "صافي الإيرادات (محاكاة)",
        estProfit: "صافي الربح التقديري",
        aiTip:
          "باقة Ayam Geprek + لاتيه (هامش 65%) وفصل ضريبة PB1 تلقائياً (Rp 73,500).",
        footerLeft: "طلبات أونلاين فورية · اختصارات / و F2",
        footerRight: "فاتورة 58mm · تصدير CSV",
      },
    },
    architecture: {
      autoCycling: "تبديل تلقائي",
      paused: "التبديل متوقف",
      pausedHover: "متوقف عند مرور المؤشر",
      layers: [
        {
          eyebrow: "مدخل 01 · العميل",
          title: "القائمة الذكية و QRIS",
          flowNote:
            "تدفق البيانات: تصل طلبات QRIS من العملاء مباشرة إلى المطبخ ونظام ServeCore POS.",
          desc: "يطلب العملاء ذاتياً عبر QRIS الديناميكي بمساعدة الذكاء الاصطناعي لتصل الطلبات فوراً للكاشير والمطبخ.",
          bullets: [
            "طلب محلي وسفري وتوصيل في كتالوج واحد سريع",
            "زيادة قيمة الطلب تلقائياً عبر مساعد القائمة الذكي 24/7",
            "مزامنة فورية مباشرة إلى شاشة ServeCore POS",
          ],
          stackTag: "01 · طلب العميل",
          stackTitle: "القائمة الذكية و QRIS",
        },
        {
          eyebrow: "مدخل 02 · التكاليف",
          title: "حاسبة MarginLab الثلاثية",
          flowNote:
            "تدفق البيانات: كل صنف مباع يُحتسب تلقائياً وفق تكلفة SAK EMKM ثلاثية الركائز (Rp 10,450).",
          desc: "تُحسب كل وجبة وفق المواد الأساسية والمصاريف المتغيرة والتغليف لحماية هامش الربح من أي تسرب.",
          bullets: [
            "فصل تلقائي للمواد الخام والمرافق وتكاليف التغليف",
            "محاكاة عمولات تطبيقات التوصيل والخصومات قبل الإطلاق",
            "تنبيهات فورية للأصناف ذات الهامش الضعيف أو الخاسرة",
          ],
          stackTag: "02 · محرك التكلفة",
          stackTitle: "حاسبة MarginLab",
        },
        {
          eyebrow: "المحرك المركزي · فوري",
          title: "ServeCore POS Hub",
          flowNote:
            "تدفق البيانات: تُحفظ المبيعات النقدية و QRIS وفواتير 58mm بأمان في قاعدة بياناتك الخاصة.",
          desc: "مركز التشغيل اليومي للكاشير والمطبخ على قاعدة بياناتك السحابية الخاصة دون أي إيجار شهري.",
          bullets: [
            "طباعة فواتير حرارية 58mm واختصارات لوحة مفاتيح سريعة",
            "صلاحيات منفصلة للمالك والمدير والكاشير والمطبخ",
            "ملكية 100% لقاعدة البيانات الخاصة والكود المصدري",
          ],
          stackTag: "03 · المحرك المركزي",
          stackTitle: "ServeCore POS Hub",
        },
        {
          eyebrow: "مخرج · القرارات",
          title: "الأرباح و PB1 و AI Copilot",
          flowNote:
            "تدفق البيانات: تتجمع الإيرادات والتكاليف وضريبة PB1 10% وتوصيات AI يومياً تلقائياً.",
          desc: "تتحول كل المعاملات تلقائياً إلى تقرير أرباح يومي وفصل ضريبي 10% وتوصيات تنفيذية بالذكاء الاصطناعي.",
          bullets: [
            "حساب تلقائي فوري لصافي الإيرادات والتكلفة وصافي الربح",
            "تتبع نظيف لضريبة المطاعم PB1 بنسبة 10% جاهز للمراجعة",
            "ملخص تنفيذي ذكي يقترح الباقات وإجراءات المخزون يومياً",
          ],
          stackTag: "04 · تقارير الإدارة",
          stackTitle: "الأرباح و AI Copilot",
        },
      ],
    },
    security: {
      inspectBtn: "عرض مواصفات الأمان",
      modalTitle: "مواصفات الأمان التقنية القابلة للتحقق",
      modalSub: "حماية حقيقية مفعلة عبر جميع أنظمة Strata Labs",
      closeBtn: "إغلاق",
      vaultCaption: "تشفير TLS 1.3 · قاعدة بيانات سحابية خاصة",
      analyticsCaption: "صافي الهامش و AI Copilot لحظياً",
      ownershipTags: ["ملكية 100% للكود", "بدون تقييد مزودين"],
      impactMetrics: [
        { value: "4 أنظمة", label: "تطبيقات إنتاجية حية جاهزة للتجربة اليوم" },
        { value: "+841 سهماً", label: "تغطية السوق المباشرة عبر EquiLens IDX" },
        { value: "Rp 0 / شهر", label: "رسوم ترخيص شهرية لـ Strata Labs للأبد" },
      ],
      specs: [
        {
          label: "تشفير النقل",
          value: "HTTPS / TLS 1.3 + HSTS Preload",
          detail: "جميع بيانات المتصفح والنماذج وواجهات API مشفرة بالكامل أثناء النقل.",
        },
        {
          label: "ترويسات أمان HTTP (فئة A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff",
          detail: "حماية ضد هجمات النقر المخفي وحقن الشيفرات غير المصرح بها.",
        },
        {
          label: "عزل قاعدة البيانات الخاصة",
          value: "حساب سحابي مستقل 100% لكل عميل",
          detail: "لا تُخلط بيانات معاملاتك أو وصفاتك أبداً مع أي شركة أخرى.",
        },
        {
          label: "حماية واجهة AI ومحدد المعدل",
          value: "20 طلباً / 10 دقائق + مصادقة الخادم",
          detail: "تبقى مفاتيح API في ترويسات الخادم بحد صارم 12 KB للطلب.",
        },
        {
          label: "التحكم بالوصول حسب الدور (RBAC)",
          value: "مالك ومدير وكاشير + رمز PIN للموظفين",
          detail: "تقارير الأرباح والإعدادات الحساسة مقفلة للمالك المخول فقط.",
        },
        {
          label: "عزل العرض التجريبي العام",
          value: "وضع ?demo=true محاكاة محلية 100%",
          detail: "العروض العامة معزولة تماماً ولا تلامس قواعد البيانات الفعلية.",
        },
      ],
    },
    calculatorRates: {
      pro: "Rp 499k / فرع / شهر",
      prime: "Rp 999k / فرع / شهر",
    },
    briefExtra: {
      copyBtn: "نسخ الملخص",
      copiedBtn: "تم النسخ",
      budgetOptions: [
        "< Rp 3M",
        "Rp 3 – 5M",
        "Rp 5 – 15M",
        "> Rp 15M / مخصص",
      ],
      buildSimSummary: (outlets, years, tierLabel, savings, be) =>
        `محاكاة الحاسبة: ${outlets} فرع، مدة ${years} سنوات (${tierLabel})، توفير تقديري ${savings} (استرداد ~${be} شهراً).`,
      buildSimBadge: (outlets, years, savings) =>
        `${outlets} فروع · ${years} سنوات · توفير ${savings}`,
    },
    backToTop: "العودة للأعلى",
    mobileSlotBadge: "2027 Q1 · متاح",
  },
};
