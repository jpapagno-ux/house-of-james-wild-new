import { notFound } from "next/navigation";
import JournalStayPage from "@/components/journal/JournalStayPage";
import { VOYAGE_PILOTS, voyageCtx } from "@/lib/journal-style/voyage";
import { buildMetadata } from "@/lib/seo";

// Voyages on the locked stay template, the pilot (James, 16 Dec 2026): Aliikai and Wind Star for Voyages, Four Seasons I
// for Timeless Voyages. Noindex preview beside the live /voyages/ships/<ship> page, which is unchanged until James approves.
export const dynamicParams = false;
export function generateStaticParams() { return VOYAGE_PILOTS.map((ship) => ({ ship })); }
type P = { params: Promise<{ ship: string }> };

export async function generateMetadata({ params }: P) {
  const c = voyageCtx((await params).ship);
  if (!c) return {};
  return buildMetadata({ title: `${c.ship.name} (new design preview)`, description: c.ship.seo.description, path: c.path, noindex: true });
}

export default async function Page({ params }: P) {
  const c = voyageCtx((await params).ship);
  if (!c) notFound();
  return <JournalStayPage slug={c.slug} sample="d" voyage={c} />;
}
