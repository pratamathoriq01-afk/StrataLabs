"use client";

import type { ProjectSlug } from "@/data/projects";
import { MarginLabPreview } from "./MarginLabPreview";
import { EquiLensPreview } from "./EquiLensPreview";
import { MenuDigitalPreview } from "./MenuDigitalPreview";
import { KasirPosPreview } from "./KasirPosPreview";

export function ProjectPreview({
  slug,
  expanded = false,
}: {
  slug: ProjectSlug;
  expanded?: boolean;
}) {
  switch (slug) {
    case "marginlab":
      return <MarginLabPreview expanded={expanded} />;
    case "equilens":
      return <EquiLensPreview expanded={expanded} />;
    case "menu-digital":
      return <MenuDigitalPreview expanded={expanded} />;
    case "kasir-pos":
      return <KasirPosPreview expanded={expanded} />;
  }
}
