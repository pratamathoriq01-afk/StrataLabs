import type { LocaleCode } from "@/lib/i18n";
import type { FullContentCopy } from "./content-types";
import { CONTENT_PART_1 } from "./locales-part1";
import { CONTENT_PART_2 } from "./locales-part2";

export type { FullContentCopy } from "./content-types";

export const CONTENT_DICTIONARY: Record<LocaleCode, FullContentCopy> = {
  ...CONTENT_PART_1,
  ...CONTENT_PART_2,
};
