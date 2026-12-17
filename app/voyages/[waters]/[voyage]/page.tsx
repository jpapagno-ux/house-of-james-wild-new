import { notFound } from "next/navigation";
import TripPage from "@/components/journey/TripPage";
import { FILMS } from "@/lib/content/films";
import { byPath, mapHtml, paramsFor, tripMetadata, TRIP_IMAGES, TRIP_SLIDES } from "@/lib/content/trip-pages";
import JournalStayPage from "@/components/journal/JournalStayPage";
import { buildMetadata } from "@/lib/seo";
import { ITIN_PATH, voyageCtx, voyageLive } from "@/lib/journal-style/voyage";

// A voyage of an approved ship that kept its address (Aliikai's 10 Day Raja Ampat North) renders the new voyage design
// there (James, 16 Dec 2026), so every link to it keeps working.
const journalAt = (path: string) => { const k = Object.keys(ITIN_PATH).find((x) => ITIN_PATH[x] === path); if (!k) return null; const [ship, itin] = k.split("/"); return voyageLive(ship) ? voyageCtx(ship, itin) : null; };

// /voyages/<waters>/<voyage> — a voyage by ship, with the vessel on the same page.
export const dynamicParams = false;
// Polar voyages have their own route (/voyages/polar/<voyage>, app/voyages/polar), so they are not generated here.
export function generateStaticParams() { return paramsFor("voyage").filter(([waters]) => waters !== "polar").map(([waters, voyage]) => ({ waters, voyage })); }
type P = { params: Promise<{ waters: string; voyage: string }> };
export async function generateMetadata({ params }: P) {
  const { waters, voyage } = await params;
  const t = byPath(`/voyages/${waters}/${voyage}`);
  const c = journalAt(`/voyages/${waters}/${voyage}`);
  if (c && t) { const m = tripMetadata(t); return { ...m, ...buildMetadata({ title: String(m.title ?? c.ship.name).replace(/\s*\|\s*James Wild & Co$/, ""), description: String(m.description ?? ""), path: c.path, image: { url: c.ship.hero.url, alt: c.ship.hero.alt } }) }; }
  return t ? tripMetadata(t) : {};
}

export default async function VoyageRoute({ params }: P) {
  const { waters, voyage } = await params;
  const c = journalAt(`/voyages/${waters}/${voyage}`);
  if (c) return <JournalStayPage slug={c.slug} sample="d" voyage={c} />;
  const t = byPath(`/voyages/${waters}/${voyage}`);
  if (!t) notFound();
  const m = TRIP_IMAGES[t.id] ?? { images: {} };
  // Aliikai's crew card and film belong on Aliikai's voyages only.
  const aliikai = /\/aliikai-/.test(t.seo.path);
  return <TripPage trip={t} mapHtml={mapHtml(t)} images={{ ...m.images, ...(t.images ?? {}) }} hero={m.hero} slides={TRIP_SLIDES[t.id] ?? []} host={aliikai ? { key: "voyage:aliikai", name: "Aliikai", kind: "vessel" } : { key: `trip:${t.id}`, name: t.crumbs.at(-1) ?? "this voyage", kind: "vessel" }} film={aliikai ? FILMS.aliikai : undefined} />;
}
