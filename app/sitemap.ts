import { GATHERINGS, gatheringPath, gatheringRecord } from "@/lib/content/gatherings";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { LIVE_ROUTES } from "@/lib/site";
import { STAY_PAGES } from "@/lib/content/stays";
import { REGION_DATA } from "@/lib/content/regions";
import { COUNTRIES } from "@/lib/content/countries";
import { RESERVES, campReady } from "@/lib/content/reserves";
import { SPECIES_PAGES } from "@/lib/field-notes/notes";
import { itinPath, voyagePages } from "@/lib/journal-style/voyage";

// Every page that renders indexable: the signed-off pages in LIVE_ROUTES, plus
// the Ledger pages that are indexable by rule (stay pages, ready regions,
// country pages). Pages kept noindex (hubs awaiting sign-off, previews,
// regions not ready) never appear. Keep this in step with each page's
// buildMetadata noindex rule.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const out = new Map<string, MetadataRoute.Sitemap[number]>();
  const add = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly") => {
    if (!out.has(path)) out.set(path, { url: absoluteUrl(path), lastModified: now, changeFrequency, priority });
  };
  LIVE_ROUTES.forEach((r) => add(r.path, r.priority, r.changeFrequency));
  // Hubs and house pages approved by James, 28 Oct 2026.
  ["/about", "/the-exceptional-few", "/how-the-house-works", "/about/founder", "/about/team", "/advisors", "/advisors/match", "/stays", "/safaris", "/voyages", "/gatherings", "/overland", "/destinations", "/journal", "/plan", "/plan/iggi", "/compass", "/the-ledger", "/partners", "/for-advisors", "/travel-notes"].forEach((p) => add(p, 0.8, "weekly"));
  // The voyage pages of the ships live on the new design (James, 16 Dec 2026).
  voyagePages().forEach((x) => add(itinPath(x.ship, x.itinerary), 0.6, "weekly"));
  // Species pages (Field Notes; James, 23 Nov 2026).
  add("/wildlife", 0.7, "weekly");
  Object.keys(SPECIES_PAGES).forEach((slug) => add(`/wildlife/${slug}`, 0.6, "monthly"));
  RESERVES.forEach((r) => { add(`/safaris/${r.slug}`, 0.7, "monthly"); r.camps.filter(campReady).forEach((c) => add(`/safaris/${r.slug}/${c.slug}`, 0.6, "monthly")); });
  REGION_DATA.filter((r) => r.ready || r.slug === "polar-antarctica").forEach((r) => add(`/destinations/${r.slug}`, 0.7, "monthly"));
  COUNTRIES.forEach((c) => add(`/destinations/${c.region}/${c.slug}`, 0.7, "monthly"));
  add("/stays/white-desert", 0.7, "monthly");
  // Gatherings residences (Volume III, 9 Dec 2026).
  GATHERINGS.filter((g) => gatheringRecord(g).hero).forEach((g) => add(gatheringPath(g), 0.6, "monthly"));
  STAY_PAGES.forEach((s) => { if (!RESERVES.some((r) => r.slug === s.slug)) add(`/stays/${s.slug}`, 0.6, "monthly"); }); // a reserve lives at /safaris/<slug>
  return [...out.values()];
}
