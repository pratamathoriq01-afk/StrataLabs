import { CASE_STUDIES_PART_1 } from "./case-studies-part1";
import { CASE_STUDIES_PART_2 } from "./case-studies-part2";
import type { CaseStudyLocaleMap } from "./case-studies-types";

export const CASE_STUDY_LOCALES: CaseStudyLocaleMap = {
  ...CASE_STUDIES_PART_1,
  ...CASE_STUDIES_PART_2,
};
