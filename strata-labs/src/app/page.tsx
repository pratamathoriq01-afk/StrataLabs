import { buildGeneralWhatsAppUrl } from "@/lib/utils";
import { LinkHubClient } from "@/components/sections/LinkHubClient";

export default async function LinkHubPage({
  searchParams,
}: {
  searchParams: Promise<{ utm_source?: string }>;
}) {
  const params = await searchParams;
  const waUrl = buildGeneralWhatsAppUrl(params.utm_source || "Link Bio");

  return <LinkHubClient waUrl={waUrl} />;
}
