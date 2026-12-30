import type { LocaleCode } from "@/lib/i18n";

export interface V8LocalePack {
  heroProofs: Array<{ value: string; label: string }>;
  industry: {
    all: string;
    fnb: string;
    retail: string;
    b2b: string;
    bestFit: string;
  };
  showcaseSuffixes: {
    stocks: string;
    activeItems: string;
  };
  previews: {
    marginlab: {
      header: string;
      safePromo: string;
      p1: string;
      p2: string;
      p3: string;
      totalLabel: string;
      storePrice: string;
      onlinePrice: string;
      netPayout: string;
    };
    equilens: {
      headerShort: string;
      headerFull: string;
      stocksBadge: string;
      secBank: string;
      secEnergy: string;
      secConsumer: string;
      liveChartChip: string;
    };
    menuDigital: {
      channels: string;
      qrisBadge: string;
      aiPrefix: string;
      aiRecBefore: string;
      aiRecAfter: string;
      flowSteps: string;
      demoStatusLabel: string;
      demoStatusVal: string;
      optionsLabel: string;
    };
    kasirPos: {
      header: string;
      netRev: string;
      estProfit: string;
      aiTip: string;
      footerLeft: string;
      footerRight: string;
    };
  };
  architecture: {
    autoCycling: string;
    paused: string;
    pausedHover: string;
    layers: Array<{
      eyebrow: string;
      title: string;
      flowNote: string;
      desc: string;
      bullets: [string, string, string];
      stackTag: string;
      stackTitle: string;
    }>;
  };
  security: {
    inspectBtn: string;
    modalTitle: string;
    modalSub: string;
    closeBtn: string;
    vaultCaption: string;
    analyticsCaption: string;
    ownershipTags: [string, string];
    impactMetrics: Array<{ value: string; label: string }>;
    specs: Array<{ label: string; value: string; detail: string }>;
  };
  calculatorRates: {
    pro: string;
    prime: string;
  };
  briefExtra: {
    copyBtn: string;
    copiedBtn: string;
    budgetOptions: [string, string, string, string];
    buildSimSummary: (
      outlets: number,
      years: number,
      tierLabel: string,
      formattedSavings: string,
      breakEvenMonths: number
    ) => string;
    buildSimBadge: (
      outlets: number,
      years: number,
      formattedSavings: string
    ) => string;
  };
  backToTop: string;
  mobileSlotBadge: string;
}

export type V8LocaleMap = Record<LocaleCode, V8LocalePack>;
