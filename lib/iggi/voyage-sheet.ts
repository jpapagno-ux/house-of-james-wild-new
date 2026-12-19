import { SHIPS, shipBySlug, shipPath } from "@/lib/content/ships";
import { publicNote, undash, dayLabel, type ShipItinerary } from "@/lib/content/ships/types";
import { voyageCtx, voyagePairs, voyageGuides, voyageExplore, voyageExpect, cabinFare, lowest, usd, VOYAGE_SOLO, voyageLive, type VoyageCtx } from "@/lib/journal-style/voyage";
import { portsOf } from "@/lib/voyages/ports";
import { checkoutReady } from "@/lib/voyages/checkout";
import { policyForShip, termsHref } from "@/lib/content/operators/policies";
import { stayBySlug } from "@/lib/content/stays";
import { placeGuideForStay } from "@/lib/content/guides";
import { isBuilt } from "@/lib/routes";
import { FIELD_GUIDES, guidesFor, guidesForShip } from "@/lib/content/field-guides";
import { TIMELESS_VOYAGES } from "@/lib/content/timeless-voyages";
import { TIMELESS_BEATS, TIMELESS_FOR_WHOM, TIMELESS_WHY_US } from "@/lib/content/timeless-copy";

// Iggi's voyage sheet (James, 17 Dec 2026: "make sure Iggi is packed with info and helps travelers pre and post and
// destination references as well as pre and post stays in port data"). One sheet per ship and one for Timeless Voyages,
// written from the same filed records the voyage pages print, so the page, the checkout, the structured data and Iggi
// say one thing. Iggi Core reads it from /api/v1/iggi/voyage the way it reads the advisor roster. Past sailings are
// already dropped by the ship records (lib/dates.ts). Plain text, no links out: every address is the house's own.

const CUSTOM = "Custom build itinerary with an advisor";
const CAP = 12000;
const one = (t: string | null | undefined, n = 260) => { const x = undash(String(t ?? "")).replace(/\s+/g, " ").trim(); return x.length > n ? `${x.slice(0, n - 1).replace(/[,;:\s]+\S*$/, "").replace(/[.,;:]+$/, "")}.` : x; };
const noDot = (t: string) => t.replace(/[.\s]+$/, "");
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const STOP = new Set(["what", "which", "where", "when", "with", "from", "that", "this", "have", "does", "about", "would", "could", "should", "there", "their", "them", "they", "your", "ship", "ships", "yacht", "voyage", "voyages", "sailing", "sailings", "cruise", "cruises", "suite", "suites", "cabin", "cabins", "stay", "stays", "before", "after", "board", "night", "nights", "tell", "more", "best", "much", "many", "price", "prices", "fare", "fares", "cost", "like", "want", "need", "trip", "into", "some", "than", "then", "will", "were", "been", "port", "ports"]);
/** The traveller's own words, as search terms for a ship with many voyages (a port, a sea, a month). */
const termsOf = (q: string | undefined) => [...new Set(String(q ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)))].slice(0, 12);
const plain = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const stayLine = (slug: string, km?: number) => { const s = stayBySlug(slug); return s ? `${s.name}${s.ledgerId ? ` [${s.ledgerId}]` : ""}${typeof km === "number" ? `, about ${km} km from the port` : ""} (/stays/${s.slug})` : null; };

export type VoyageSheet = { ok: true; kind: "ship" | "collection"; slug: string; name: string; ledgerId: string | null; path: string; opening: string; text: string; data: Record<string, unknown> };

function portBlock(it: ShipItinerary) {
  const p = portsOf(it);
  const b = p.embark.stays.map((x) => stayLine(x.slug, x.km)).filter(Boolean) as string[];
  const a = p.disembark.stays.map((x) => stayLine(x.slug, x.km)).filter(Boolean) as string[];
  return { embark: p.embark.port, disembark: p.disembark.port, before: b, after: a };
}

/** The sheet for one ship, or null when the house has no record of her. */
export function shipSheet(slug: string, itin?: string, q?: string): VoyageSheet | null {
  const ctx: VoyageCtx | null = voyageCtx(slug);
  if (!ctx) return null;
  const s = ctx.ship;
  const L: string[] = [];
  const policy = policyForShip(slug);
  const solo = VOYAGE_SOLO[slug] ?? null;
  const pairs = voyagePairs(ctx);
  const expect = voyageLive(slug) ? voyageExpect(ctx) : null;
  const guides = voyageGuides(ctx);
  const explore = voyageExplore(ctx);

  L.push(`VESSEL: ${s.name}${s.ledgerId ? ` [${s.ledgerId}]` : ""}, ${s.brandLine}. Operated by ${s.operator} (always name the operator with the ship). Type: ${s.type}. Waters: ${ctx.watersName ?? s.waters}. Status: ${s.status}.${ctx.timeless ? ` In the house's Timeless Voyages collection, No. ${String(ctx.timeless.collectionNumber).padStart(3, "0")}${ctx.timeless.stamp ? ` (${ctx.timeless.stamp})` : ""}.` : ""}`);
  L.push(`HER PAGE: ${ctx.shipHref}`);
  if (s.proofLine) L.push(`HOUSE STATUS: ${one(s.proofLine)}`);
  L.push(`IN SHORT: ${one(s.answer, 420)}`);
  if (s.facts.length) L.push(`FACTS: ${s.facts.map(([k, v]) => `${k}: ${one(v, 120)}`).join("; ")}`);
  if (s.why.length) L.push(`WHY THE HOUSE CHOSE HER: ${s.why.slice(0, 4).map((w) => one(w, 220)).join(" ")}`);

  // cabins and fares
  const unit = ctx.basis;
  if (s.cabins.length) {
    L.push(`CABINS AND SUITES (${s.cabins.length} types; fares ${unit}, as ${s.operator} publishes them):`);
    for (const c of s.cabins) {
      const f = cabinFare(c, ctx);
      L.push(`- ${c.type}${c.count ? `, ${c.count} aboard` : ""}${c.size ? `, ${c.size}` : ""}${c.beds ? `, ${one(c.beds, 90)}` : ""}${c.deck ? `, ${c.deck}` : ""}${f ? `, from ${usd(f.amount)} ${f.basis}` : ", fare on request"}${c.features.length ? `. ${c.features.slice(0, s.cabins.length > 8 ? 1 : 2).map((x) => one(x, 70)).join("; ")}` : ""}`);
    }
  }
  L.push(`FARES: ${ctx.from ? `from ${usd(ctx.from)} ${unit}${ctx.fromNote ? ` (${ctx.fromNote})` : ""}` : "no published fare to show; the house confirms it"}. ${s.pricesNote ? one(publicNote(s.pricesNote), 320) : ""} Every fare is confirmed for the traveller's dates before anything is held.`);
  if (solo) L.push(`TRAVELLING SOLO: ${solo.line}${solo.pct && ctx.from ? ` Worked out on the lowest fare: ${usd(Math.round(ctx.from * solo.pct))} for one.` : ""}`);
  if (s.inclusions.length) L.push(`THE FARE COVERS: ${s.inclusions.slice(0, 12).map((x) => one(x, 90)).join("; ")}`);
  if (s.exclusions?.length) L.push(`NOT COVERED: ${s.exclusions.slice(0, 8).map((x) => one(x, 90)).join("; ")}`);
  if (s.children) L.push(`CHILDREN: ${one(s.children, 240)}`);

  // booking and terms
  if (policy) {
    L.push(`BOOKING AND TERMS (${policy.name}): ${policy.deposit ? `a ${policy.deposit.pct}% deposit holds the booking; the balance is due ${[...new Set(Object.values(policy.deposit.finalDays))].sort((a, b) => a - b).join(" or ")} days before sailing, by suite, and the house sends reminder emails before it is due` : "paid in full at booking"}. ${policy.notes.join(" ")} Full terms: ${termsHref(policy)}`);
  } else if (s.terms?.length) L.push(`BOOKING AND TERMS: ${s.terms.slice(0, 4).map((x) => one(x, 200)).join(" ")}`);
  L.push(checkoutReady(slug) ? `HOW TO RESERVE: this ship can be reserved online from her page (choose a sailing, then Book), or through James at /plan.` : `HOW TO RESERVE: choose a sailing on her page and Hold it, a request to the house, or plan it with James at /plan. No online payment for this ship yet.`);

  // voyages, ports and the stays either side. A ship with many voyages shows the one on the page, then the ones the
  // traveller's words name (a port, a sea, a month), then the soonest; every embarkation port is indexed below them.
  const terms = termsOf(q);
  const monthsAsked = terms.map((t) => MONTHS.findIndex((m) => m === t || (t.length === 3 && m.startsWith(t)))).filter((i) => i >= 0);
  const hay = (it: ShipItinerary) => plain(`${it.name} ${it.direction} ${it.days.map((d) => d.place).join(" ")}`);
  // each sailing's voyage and each voyage's score are worked out once (a ship can have a hundred voyages and sailings)
  const itinOfDep = new Map(ctx.departures.map((d) => [d, ctx.itinOf(d)] as const));
  const monthHit = new Set(monthsAsked.length ? ctx.departures.filter((d) => monthsAsked.includes(Number(d.date.slice(5, 7)) - 1)).map((d) => itinOfDep.get(d)) : []);
  const scoreOf = new Map(ctx.itineraries.map((x) => { const h = terms.length ? hay(x.it) : ""; return [x.slug, (itin && x.slug === itin ? 100 : 0) + terms.filter((t) => h.includes(t)).length * 5 + (monthHit.has(x.slug) ? 3 : 0) + (x.sailings ? 1 : 0)] as const; }));
  const its = [...ctx.itineraries].sort((a, b) => scoreOf.get(b.slug)! - scoreOf.get(a.slug)! || (a.next ?? "9999").localeCompare(b.next ?? "9999"));
  const voyages: Record<string, unknown>[] = [];
  const nearSlugs = new Set<string>();
  if (its.length) {
    const shown = its.slice(0, its.length > 12 ? 6 : 12);
    L.push(`HER VOYAGES (${its.length}${its.length > shown.length ? `; the ${shown.length} that best fit this page and question are set out, the rest are indexed by port below and listed on her page` : ""}), with the port each begins and ends in and the house's own stays near that port. BEFORE the ship: stays near the EMBARKATION port only. AFTER: stays near the DISEMBARKATION port only. Where none is listed say "${CUSTOM}".`);
    for (const x of shown) {
      const p = portBlock(x.it);
      const stops = [...new Set(x.it.days.map((d) => d.place.split(/[,(]/)[0].trim()))].slice(0, 10);
      L.push(`- ${x.it.name.replace(/,\s*\d+ nights?$/i, "")}${x.it.nights ? `, ${x.it.nights} nights` : ""}. Embarks ${p.embark ?? "port to be confirmed by the house"}; disembarks ${p.disembark ?? "port to be confirmed by the house"}. Calls: ${stops.join(", ")}. ${x.sailings ? `${x.sailings} sailing${x.sailings === 1 ? "" : "s"} ahead${x.next ? `, next ${dayLabel(x.next)}` : ""}${x.from ? `, from ${usd(x.from)} ${unit}` : ""}` : "no dated sailing filed; ask the house"}. Page: ${ctx.itinHref(x.slug)}. BEFORE (${p.embark ?? "embarkation"}): ${p.before.length ? p.before.join("; ") : CUSTOM}. AFTER (${p.disembark ?? "disembarkation"}): ${p.after.length ? p.after.join("; ") : CUSTOM}.`);
      voyages.push({ name: x.it.name, slug: x.slug, nights: x.it.nights, path: ctx.itinHref(x.slug), embark: p.embark, disembark: p.disembark, before: p.before, after: p.after, sailings: x.sailings, next: x.next, from: x.from });
    }
    if (its.length > shown.length) {
      // every port she begins or ends a voyage in, with the house's stays near it, so a pre or post question is answerable for any voyage
      const idx = new Map<string, { n: number; stays: string[] }>();
      for (const x of its) { const p = portBlock(x.it); for (const [port, st] of [[p.embark, p.before], [p.disembark, p.after]] as [string | null, string[]][]) { if (!port) continue; const e = idx.get(port) ?? { n: 0, stays: st }; e.n++; idx.set(port, e); } }
      const rows = [...idx.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 60);
      const withStay = rows.filter(([, e]) => e.stays.length), without = rows.filter(([, e]) => !e.stays.length);
      L.push(`PORT INDEX (every port a voyage of hers begins or ends in). House stays near the port: ${withStay.length ? withStay.map(([port, e]) => `${port}: ${e.stays.map((t) => t.replace(/ \(\/stays\/[^)]+\)/, "")).join(", ")}`).join(" | ") : "none filed yet"}.${without.length ? ` No house stay near these yet, so say "${CUSTOM}": ${without.map(([port]) => port).join(", ")}.` : ""}`);
      for (const [, e] of withStay) for (const t of e.stays) { const m = /\(\/stays\/([^)]+)\)/.exec(t); if (m) nearSlugs.add(m[1]); }
    }
    for (const v of voyages) for (const t of [...(v.before as string[]), ...(v.after as string[])]) { const m = /\(\/stays\/([^)]+)\)/.exec(t); if (m) nearSlugs.add(m[1]); }
  } else if (s.routesNote) L.push(`ROUTES: ${one(s.routesNote, 300)}`);

  // the house's filed pairings and things to do
  if (pairs && (pairs.before.length || pairs.after.length)) {
    // a ship with many voyages: the port lists above decide before and after; these are the house's picks for her waters
    const many = ctx.itineraries.length > 1;
    const names = (xs: typeof pairs.before) => xs.map((x) => stayLine(x.slug)).filter(Boolean).join("; ");
    L.push(many
      ? `THE HOUSE ALSO PAIRS HER WITH (its own picks for her waters, for a voyage that begins or ends near them; the port lists above decide which is before and which is after)${pairs.note ? ` (${one(pairs.note, 220)})` : ""}: ${names([...pairs.before, ...pairs.after])}.`
      : `THE HOUSE PAIRS HER WITH${pairs.note ? ` (${one(pairs.note, 220)})` : ""}: before, ${pairs.before.length ? names(pairs.before) : CUSTOM}; after, ${pairs.after.length ? names(pairs.after) : CUSTOM}.`);
    if (pairs.experiences.length) L.push(`THINGS TO DO ASHORE, BEFORE AND AFTER (from those stays' own filed experiences): ${pairs.experiences.map((e) => `${e.title} at ${e.stay}${e.line ? ` (${one(e.line, 110)})` : ""}`).join("; ")}`);
  }
  if (expect) {
    if (expect.experiences.length) L.push(`ASHORE (from her filed record): ${expect.experiences.map((c) => `${c.title}${c.line ? `: ${one(c.line, 110)}` : ""}`).join("; ")}`);
    if (expect.features.length) L.push(`ABOARD: ${expect.features.map((c) => `${c.title}${c.line ? `: ${one(c.line, 110)}` : ""}`).join("; ")}`);
  }
  // destination references: the house guides for her waters, then the place guide and country page of every stay the
  // house has near her ports or pairs with her, so "what is there to do in X before we board" has a page to point to
  for (const x of [...(pairs?.before ?? []), ...(pairs?.after ?? [])]) nearSlugs.add(x.slug);
  const places: string[] = [];
  for (const k of nearSlugs) {
    const st = stayBySlug(k); if (!st) continue;
    const g = placeGuideForStay(k);
    if (g && isBuilt(g.path)) places.push(`${g.name} guide (${g.path})`);
    const country = st.regionSlug && st.countrySlug ? `/destinations/${st.regionSlug}/${st.countrySlug}` : null;
    if (country && st.country && isBuilt(country)) places.push(`${st.country} (${country})`);
  }
  const refs = [...guides.map((g) => `${g.name} guide (${g.path})`), ...places, ...explore.map((l) => `${l.label} (${l.href})`)].filter((v, i, a) => a.indexOf(v) === i).slice(0, 12);
  if (refs.length) L.push(`DESTINATION REFERENCES (the house's own pages; point the traveller to them by name): ${refs.join("; ")}`);

  // the free field guide for her waters, so Iggi can offer it (the sign-up is on the house's own page)
  const fg = guidesForShip(slug, shipBySlug(slug)?.reg.waters ?? []);
  if (fg.length) L.push(`FREE FIELD GUIDE: ${fg.map((g) => `"${g.title}" (${g.blurb.replace(/\.$/, "")}), free for an email address at /field-guides#${g.key}`).join("; ")}. Offer it once, when they are still deciding or ask about the place, the seasons or how to get there.`);

  // sailings still ahead: the page's own voyage, then the months and places the traveller named, then the soonest
  const all = ctx.departures;
  const fitOf = new Map(all.map((d) => [d, (itin && itinOfDep.get(d) === itin ? 4 : 0) + (monthsAsked.includes(Number(d.date.slice(5, 7)) - 1) ? 2 : 0) + (terms.length && terms.some((t) => plain(`${d.itinerary} ${d.direction}`).includes(t)) ? 2 : 0)] as const));
  const deps = [...all].sort((a, b) => fitOf.get(b)! - fitOf.get(a)! || a.date.localeCompare(b.date));
  if (deps.length) {
    const shown = deps.slice(0, 14).sort((a, b) => a.date.localeCompare(b.date));
    L.push(`SAILINGS AHEAD (${deps.length} in all${deps.length > shown.length ? `, from ${dayLabel(all[0].date)} to ${dayLabel(all[all.length - 1].date)}; the ${shown.length} that best fit are shown, the rest are on her page` : ""}; fares ${unit}):`);
    for (const d of shown) { const lo = lowest(d); L.push(`- ${dayLabel(d.date)}: ${d.itinerary}${d.nights ? `, ${d.nights} nights` : ""}, ${one(d.direction, 80)}${lo ? `, from ${usd(lo.amount)} (${lo.cabin})` : ""}${d.status ? `, ${/sold|full/i.test(d.status) ? "Sold" : d.status}` : ""}`); }
  } else L.push(`SAILINGS: ${s.datesPublished === false ? "the operator publishes no dates; ask the house" : "no dated sailing filed right now; the house has the next season's dates"}.`);

  if (s.faqs.length) L.push(`APPROVED QUESTIONS AND THE HOUSE'S ANSWERS:\n${s.faqs.slice(0, 5).map(([q, a]) => `Q: ${q} A: ${one(a, 240)}`).join("\n")}`);

  let text = L.join("\n");
  // over the cap: the approved questions go first (they are on her page), then the long tail
  if (text.length > CAP) text = L.filter((l) => !l.startsWith("APPROVED QUESTIONS")).join("\n");
  if (text.length > CAP) text = `${text.slice(0, CAP).replace(/\n[^\n]*$/, "")}\n(More on her page: ${ctx.shipHref})`;
  const opening = `You are looking at ${s.name}, ${s.brandLine}${plain(s.brandLine).includes(plain(s.operator)) ? "" : `, sailed by ${s.operator}`}. Ask me about her ${/suite/i.test(unit) ? "suites" : "cabins"}, her sailings and fares, or where to stay before you board and after you land.`;
  return {
    ok: true, kind: "ship", slug, name: s.name, ledgerId: s.ledgerId ?? null, path: ctx.shipHref, opening, text,
    data: { operator: s.operator, waters: ctx.watersName ?? s.waters, country: s.country, timeless: !!ctx.timeless, fareBasis: unit, from: ctx.from, solo: solo?.line ?? null, bookOnline: checkoutReady(slug), termsPath: policy ? termsHref(policy) : null, deposit: policy?.deposit ?? null, cabins: s.cabins.map((c) => ({ type: c.type, size: c.size, from: cabinFare(c, ctx)?.amount ?? null })), voyages, sailingsAhead: deps.length, guides: guides.map((g) => ({ name: g.name, path: g.path })) },
  };
}

/** The Timeless Voyages collection, for its own page and for any question about the collection. */
export function timelessSheet(): VoyageSheet {
  const L: string[] = [];
  const rows = [...TIMELESS_VOYAGES].sort((a, b) => a.collectionNumber - b.collectionNumber);
  L.push(`TIMELESS VOYAGES: the house's numbered collection of premium small ships inside Voyages: ships built by hotel houses and private yachts, chosen one at a time. Page: /voyages/timeless-voyages`);
  L.push(`WHY SAIL THIS WAY (each a fact filed on a ship of the collection): ${TIMELESS_BEATS.map((b) => `${b.title}: ${b.body} (${b.ship})`).join(" | ")}`);
  L.push(`WHO IT IS FOR: ${TIMELESS_FOR_WHOM.map(([k, v]) => `${k}: ${v}`).join(" | ")}`);
  L.push(`WHAT THE HOUSE DOES: ${TIMELESS_WHY_US.map(([k, v]) => `${k}: ${v}`).join(" | ")}`);
  L.push(`BEFORE, ABOARD, BEYOND: every Timeless Voyage is planned as one journey: nights ashore before the ship near the embarkation port, the voyage, then nights after near the disembarkation port, from the house's own Stays. Where the house has no stay near a port say "${CUSTOM}".`);
  L.push(`THE SHIPS OF THE COLLECTION:`);
  const ships: Record<string, unknown>[] = [];
  for (const t of rows) {
    const ctx = voyageCtx(t.vesselSlug);
    if (!ctx) { L.push(`- No. ${String(t.collectionNumber).padStart(3, "0")} ${t.vesselName ?? t.vesselSlug}${t.operator ? `, ${t.operator}` : ""}: ${t.sailingStatus === "launching" ? `launching${t.launchDate ? ` ${t.launchDate}` : ""}` : "being filed"}.`); continue; }
    const s = ctx.ship;
    const solo = VOYAGE_SOLO[t.vesselSlug];
    const ports = ctx.itineraries.slice(0, 40).map((x) => portBlock(x.it));
    const emb = [...new Set(ports.map((p) => p.embark).filter(Boolean))].slice(0, 10);
    const withStays = [...new Set(ports.flatMap((p) => [...p.before, ...p.after]))].slice(0, 8);
    const pairs = voyagePairs(ctx);
    L.push(`- No. ${String(t.collectionNumber).padStart(3, "0")} ${s.name}${s.ledgerId ? ` [${s.ledgerId}]` : ""}, ${s.operator}${t.stamp ? ` (${t.stamp})` : ""}: ${noDot(one(t.heroLine ?? s.tagline, 160))}. ${s.cabins.length} suite or cabin types. ${ctx.from ? `From ${usd(ctx.from)} ${ctx.basis}` : "Fares on request"}. ${ctx.departures.length} sailing${ctx.departures.length === 1 ? "" : "s"} ahead${ctx.departures[0] ? `, next ${dayLabel(ctx.departures[0].date)}` : ""}.${emb.length ? ` Embarkation ports: ${emb.join(", ")}.` : ""}${solo ? ` Solo: ${solo.line}` : ""}${pairs && (pairs.before.length || pairs.after.length) ? ` Pairs with: ${[...pairs.before, ...pairs.after].slice(0, 5).map((x) => stayLine(x.slug)).filter(Boolean).join("; ")}.` : withStays.length ? ` House stays near her ports: ${withStays.join("; ")}.` : ""}${t.whyItBelongs.length ? ` Why she belongs: ${t.whyItBelongs.slice(0, 2).map((w) => one(w, 160)).join(" ")}` : ""} Page: ${shipPath(t.vesselSlug)}`);
    ships.push({ slug: t.vesselSlug, name: s.name, ledgerId: s.ledgerId ?? null, operator: s.operator, number: t.collectionNumber, from: ctx.from, basis: ctx.basis, path: shipPath(t.vesselSlug) });
  }
  L.push(`For any one ship's suites, sailings and ports, the full sheet is on her own page; say so and name the page.`);
  return { ok: true, kind: "collection", slug: "timeless-voyages", name: "Timeless Voyages", ledgerId: null, path: "/voyages/timeless-voyages", opening: "These are the Timeless Voyages, the house's numbered collection of ships built by hotel houses. Ask me which sailing fits you, what to pair before or after it, and how the house gets you to and from the ship.", text: L.join("\n").slice(0, CAP), data: { ships } };
}

/** Every ship the house files, by name, so Iggi can recognise one on any page ("tell me about Amangati"). */
/** The free field guides, by place, so Iggi can offer the one that fits on any page. */
export function guideShelf() {
  return FIELD_GUIDES.map((g) => ({ key: g.key, title: g.title, place: g.place, blurb: g.blurb, path: `/field-guides#${g.key}`, places: g.places }));
}

export function fleetRoster() {
  return SHIPS.map((e) => ({ slug: e.slug, name: e.data.name, operator: e.data.operator, ledgerId: e.data.ledgerId ?? null, waters: e.data.waters, country: e.data.country, timeless: TIMELESS_VOYAGES.some((t) => t.vesselSlug === e.slug), path: shipPath(e.slug) }));
}

// Ships near a stay or in a country (James, 18 Dec 2026: "so Iggi can suggest ships from stay and country pages").
// Near a stay: any ship with a filed call within NEAR_KM of the stay, nearest first; then ships filed for the stay's
// country. For a country page: ships the registry files under that country. Filed facts only, the house's own pages.
const NEAR_KM = 150;
const dist = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const r = Math.PI / 180, h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};
const slugOf = (t: string) => plain(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export function shipsNear(o: { stay?: string; country?: string }): { ok: true; place: string; count: number; text: string; ships: { slug: string; name: string; ledgerId: string | null; path: string }[] } | null {
  const st = o.stay ? stayBySlug(o.stay) : null;
  // a country can be filed under two names ("tahiti" the page, "French Polynesia (Tahiti)" the record): try both
  const ALIAS: Record<string, string> = { tahiti: "french-polynesia", usa: "united-states", "usa-canada": "united-states", uk: "united-kingdom", galapagos: "ecuador" };
  const keys = [...new Set([o.country, st?.countrySlug, st?.country].map((x) => slugOf(x ?? "")).flatMap((k) => (ALIAS[k] ? [ALIAS[k], k] : [k])).filter((k) => k.length >= 4))];
  const countryKey = keys[0] ?? "";
  if (!st && !countryKey) return null;
  type Hit = { e: (typeof SHIPS)[number]; km: number | null; call: string | null };
  const hits: Hit[] = [];
  for (const e of SHIPS) {
    let best: { km: number; call: string } | null = null;
    if (st?.coords) for (const it of e.data.itineraries) for (const d of it.days) {
      if (typeof d.lat !== "number" || typeof d.lng !== "number") continue;
      const km = dist(st.coords, { lat: d.lat, lng: d.lng });
      if (km <= NEAR_KM && (!best || km < best.km)) best = { km, call: d.place.split(/[,(]/)[0].trim() };
    }
    const inCountry = e.reg.country.some((c) => { const k = slugOf(c); return k.length >= 4 && keys.some((q) => k === q || q.includes(k) || k.includes(q)); });
    if (best) hits.push({ e, km: Math.round(best.km), call: best.call });
    else if (inCountry) hits.push({ e, km: null, call: null });
  }
  hits.sort((a, b) => (a.km ?? 9999) - (b.km ?? 9999) || a.e.data.name.localeCompare(b.e.data.name));
  const named = hits.flatMap((h) => h.e.reg.country).find((c) => keys.some((q) => { const k = slugOf(c); return k === q || q.includes(k) || k.includes(q); }));
  const place = st?.name ?? named ?? (o.country ?? "").replace(/-/g, " ");
  const L: string[] = [];
  if (!hits.length) return { ok: true, place, count: 0, ships: [], text: `SHIPS NEAR ${place}: the house files no ship that calls near here or sails this country. Say so plainly, and that every voyage the house files is at /voyages.` };
  L.push(`SHIPS THE HOUSE FILES ${st ? `NEAR ${st.name}${st.country ? ` (${st.country})` : ""}` : `IN ${place}`} (${hits.length}; name the operator with each ship; a stay here pairs before or after the voyage):`);
  for (const h of hits.slice(0, 12)) {
    const s = h.e.data, ctx = voyageCtx(h.e.slug);
    const emb = ctx ? [...new Set(ctx.itineraries.map((x) => portsOf(x.it).embark.port).filter(Boolean))].slice(0, 4) : [];
    L.push(`- ${s.name}${s.ledgerId ? ` [${s.ledgerId}]` : ""}, ${s.operator}: ${s.type}, ${noDot(one(ctx?.watersName ?? s.waters, 90))}. ${h.km !== null ? `Calls at ${h.call}, about ${h.km} km from ${st!.name}. ` : ""}${emb.length ? `Embarks ${emb.join(", ")}. ` : ""}${ctx?.from ? `From ${usd(ctx.from)} ${ctx.basis}. ` : ""}${ctx?.departures.length ? `${ctx.departures.length} sailing${ctx.departures.length === 1 ? "" : "s"} ahead, next ${dayLabel(ctx.departures[0].date)}. ` : "Dates on request through the house. "}Page: ${shipPath(h.e.slug)}`);
  }
  if (hits.length > 12) L.push(`(${hits.length - 12} more at /voyages.)`);
  const near = guidesFor(...keys, ...[...new Set(hits.flatMap((h) => h.e.reg.waters))].map((w) => `waters:${w}`));
  if (near.length) L.push(`FREE FIELD GUIDE: ${near.slice(0, 2).map((g) => `"${g.title}", free for an email address at /field-guides#${g.key}`).join("; ")}. Offer it once.`);
  L.push(`Offer two or three that fit, say how each relates to this place (calls nearby, or sails this country), and offer to tell them more about one: her suites, sailings, fares and the nights either side. Never name a ship that is not on this list.`);
  return { ok: true, place, count: hits.length, text: L.join("\n"), ships: hits.map((h) => ({ slug: h.e.slug, name: h.e.data.name, ledgerId: h.e.data.ledgerId ?? null, path: shipPath(h.e.slug) })) };
}

/** A sheet by the slug the page sends Iggi: a ship slug, "voyage-<ship>…", or "timeless-voyages". */
export function sheetFor(slug: string, q?: string, itin?: string): VoyageSheet | null {
  if (slug === "timeless-voyages") return timelessSheet();
  if (shipBySlug(slug)) return shipSheet(slug, itin, q);
  const bare = slug.replace(/^voyage-/, "");
  const hit = SHIPS.map((e) => e.slug).sort((a, b) => b.length - a.length).find((k) => bare === k || bare.startsWith(`${k}-`));
  return hit ? shipSheet(hit, bare === hit ? itin : bare.slice(hit.length + 1), q) : null;
}
