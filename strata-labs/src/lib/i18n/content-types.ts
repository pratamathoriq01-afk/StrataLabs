import type { ProjectSlug } from "@/data/projects";

export interface FullContentCopy {
  hub: {
    enterStudioBtn: string;
    sendBriefBtn: string;
    openDemoShort: string;
    caseStudyShort: string;
    kpiSystems: string;
    kpiZeroRent: string;
    kpiStandard: string;
    aiStripTitle: string;
    aiStripSub: string;
    aiStripBtn: string;
    trustCaption: string;
  };
  marquee: string[];
  showcase: {
    topBadge: string;
    openDemo: string;
    caseStudy: string;
    autoSlideActive: string;
    autoSlidePaused: string;
    autoSlideHover: string;
    bottomTag: string;
    stats: Record<
      ProjectSlug,
      {
        stat1Label: string;
        stat2Label: string;
        stat2Text: string;
      }
    >;
  };
  projects: Record<
    ProjectSlug,
    {
      tagline: string;
      shortBenefit: string;
      highlightMetric: string;
    }
  >;
  pillars: {
    eyebrow: string;
    title: string;
    hint: string;
    detailPrefix: string;
    problemHeading: string;
    deliverablesHeading: string;
    openDetail: string;
    closeDetail: string;
    discussBtn: string;
    items: Array<{
      summary: string;
      businessProblem: string;
      deliverables: string[];
      proofLabel: string;
    }>;
  };
  beam: {
    input1Eyebrow: string;
    input1Title: string;
    input2Eyebrow: string;
    input2Title: string;
    coreEyebrow: string;
    coreSub: string;
    output1Eyebrow: string;
    output1Title: string;
    output2Eyebrow: string;
    output2Title: string;
  };
  ownership: {
    tabStrata: string;
    tabSaas: string;
    saasPrice: string;
    saasSubnote: string;
    saasBullets: string[];
    strataBullets: string[];
  };
  calculator: {
    eyebrow: string;
    title: string;
    sub: string;
    tierPro: string;
    tierPrime: string;
    outletsLabel: string;
    outletUnit: string;
    yearsLabel: string;
    yearUnit: string;
    monthUnit: string;
    refSaasLabel: string;
    onetimeBuildLabel: string;
    totalSaasLabel: string;
    breakEvenLabel: string;
    netSavingsLabel: string;
    netSavingsSub: string;
    footnote: string;
    cta: string;
  };
  formats: Array<{
    title: string;
    duration: string;
    description: string;
  }>;
  process: {
    eyebrow: string;
    title: string;
    hint: string;
    stepBadge: string;
    prepHeading: string;
    outputHeading: string;
    activeLabel: string;
    detailLabel: string;
    nextStepLabel: string;
    doneNote: string;
    startStep1Btn: string;
    steps: Array<{
      title: string;
      summary: string;
      duration: string;
      clientPrep: string;
      outputs: string[];
    }>;
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  brief: {
    riskBadgeStrong: string;
    riskBadgeRest: string;
    checkmarks: string[];
    nameLabel: string;
    namePlaceholder: string;
    bizLabel: string;
    bizPlaceholder: string;
    formatLabel: string;
    budgetLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    formatOptions: string[];
  };
  ai: {
    closeBtn: string;
    statusOnline: string;
    bannerTitle: string;
    bannerSub: string;
    bannerCta: string;
    welcome: string;
    quickHeading: string;
    quickQuestions: string[];
    waHandoff: string;
    copyToBrief: string;
    chatAttachedBadge: string;
    inputPlaceholder: string;
  };
  enterpriseTrust: {
    eyebrow: string;
    title: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  footer: {
    studioTagline: string;
    colSystems: string;
    colStudio: string;
    colConnect: string;
    openAiLink: string;
    legalRight: string;
  };
  caseStudy: {
    backToWork: string;
    openDemo: string;
    problemEyebrow: string;
    problemTitle: string;
    solutionEyebrow: string;
    solutionTitle: string;
    featuresEyebrow: string;
    featuresTitle: string;
    prodEyebrow: string;
    prodTitle: string;
    prodSub: string;
    ctaTitle: string;
    ctaSub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    exploreMore: string;
  };
}
