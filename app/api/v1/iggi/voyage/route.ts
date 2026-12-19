import { NextResponse } from "next/server";
import { fleetRoster, guideShelf, sheetFor, shipsNear } from "@/lib/iggi/voyage-sheet";

// GET /api/v1/iggi/voyage — Iggi's voyage sheets (James, 17 Dec 2026). With ?slug=<ship> (or "timeless-voyages") it
// returns that sheet: the ship, her operator, cabins and fares, the solo rule, booking terms, each voyage's embarkation
// and disembarkation port with the house's own stays near it, the house pairings, destination guides and the sailings
// still ahead. With no slug it returns the fleet roster, so Iggi can recognise a ship by name on any page. Everything
// is read from the same filed records the pages print; nothing here is public copy and nothing links out.
export const dynamic = "force-dynamic"; // reads the query string; cacheable for an hour

const HEADERS = { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400", "X-Robots-Tag": "noindex" };

export function GET(req: Request) {
  const slug = (new URL(req.url).searchParams.get("slug") ?? "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 160);
  // near=<stay slug> or country=<slug>: the ships the house files near that stay or in that country (stay and country pages)
  const clean = (k: string) => (new URL(req.url).searchParams.get(k) ?? "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 120);
  const near = clean("near"), country = clean("country");
  if (!slug && (near || country)) { const r = shipsNear({ stay: near || undefined, country: country || undefined }); return r ? NextResponse.json(r, { headers: HEADERS }) : NextResponse.json({ ok: false, error: "No such stay or country" }, { status: 404, headers: HEADERS }); }
  if (!slug) { const ships = fleetRoster(); return NextResponse.json({ ok: true, count: ships.length, collection: { slug: "timeless-voyages", name: "Timeless Voyages", path: "/voyages/timeless-voyages" }, ships, guides: guideShelf() }, { headers: HEADERS }); }
  // q: the traveller's own words, so a ship with a hundred voyages sets out the ones they named (a port, a sea, a month)
  const q = (new URL(req.url).searchParams.get("q") ?? "").slice(0, 300);
  // page: the path the traveller is on; a voyage page (/voyages/ships/<ship>/<voyage>) puts that voyage first
  const page = new URL(req.url).searchParams.get("page") ?? "";
  const itin = /^\/voyages\/(?:ships\/[a-z0-9-]+|[a-z0-9-]+)\/([a-z0-9-]+)$/.exec(page)?.[1]?.replace(/^aliikai-10-day-raja-ampat-north$/, "10-day-raja-ampat-north-9-nights");
  const sheet = sheetFor(slug, q, itin);
  if (!sheet) return NextResponse.json({ ok: false, error: "No voyage sheet for that slug" }, { status: 404, headers: HEADERS });
  return NextResponse.json(sheet, { headers: HEADERS });
}
