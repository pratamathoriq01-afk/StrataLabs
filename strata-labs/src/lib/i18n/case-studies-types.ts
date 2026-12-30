import type { LocaleCode } from "@/lib/i18n";
import type { ProjectSlug } from "@/data/projects";

export interface LocalizedCaseStudyBody {
  metrics: Array<{ label: string; value: string }>;
  demoNote?: string;
  problem: string;
  solution: string;
  features: [string, string, string, string];
  productionSpecs: [string, string, string, string];
}

export type CaseStudyLocaleMap = Record<
  LocaleCode,
  Record<ProjectSlug, LocalizedCaseStudyBody>
>;
