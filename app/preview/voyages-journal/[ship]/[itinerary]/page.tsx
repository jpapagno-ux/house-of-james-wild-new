import { notFound } from "next/navigation";
import JournalStayPage from "@/components/journal/JournalStayPage";
import { voyageCtx, voyagePages } from "@/lib/journal-style/voyage";
import { buildMetadata } from "@/lib/seo";

// One voyage of a pilot ship on the locked template: its day by day and chart, its own sailings and every cabin or suite
// fare, and the ship's cabins. Noindex preview (James, 16 Dec 2026).
export const dynamicParams = false;
export function generateStaticParams() { return voyagePages(); }
type P = { params: Promise<{ ship: string; itinerary: string }> };

export async function generateMetadata({ params }: P) {
  const { ship, itinerary } = await params;
  const c = voyageCtx(ship, itinerary);
  if (!c?.itinerary) return {};
  return buildMetadata({ title: `${c.itinerary.name} aboard ${c.ship.name} (new design preview)`, description: `${c.itinerary.name} aboard ${c.ship.name}: the day by day, every sailing and every fare.`, path: c.path, noindex: true });
}

export default async function Page({ params }: P) {
  const { ship, itinerary } = await params;
  const c = voyageCtx(ship, itinerary);
  if (!c) notFound();
  return <JournalStayPage slug={c.slug} sample="d" voyage={c} />;
}
