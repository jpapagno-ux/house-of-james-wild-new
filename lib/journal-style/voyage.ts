import { shipBySlug, shipPath, waterFor } from "@/lib/content/ships";
import type { ShipCabin, ShipDeparture, ShipItinerary, ShipRecord } from "@/lib/content/ships/types";
import type { StayData } from "@/lib/content/stays";
import { timelessVoyageFor, type TimelessVoyage } from "@/lib/content/timeless-voyages";
import { endOf, today } from "@/lib/dates";

// Voyages on the locked stay template (James, 16 Dec 2026: "Voyages and timeless voyages refresh ... before and after
// example ... cruise itinerary pages and cabins and dates and prices on the new design"). A ship's own record is read
// into the stay template's shape, so a voyage page and a stay page are one design: the hero, Why I Added It with the
// at-a-glance facts, photo chapters, cabins as swipe cards, then the voyage's own sections (the day by day, every dated
// sailing with its fares), what is included, How to Reserve and the questions. Preview only until James approves.

/** The pilot ships: Aliikai (Voyages), Wind Star (Voyages) and Four Seasons I (Timeless Voyages). */
export const VOYAGE_PILOTS = ["aliikai", "wind-star", "four-seasons-i"] as const;

/** Where the preview pages live. */
export const VOYAGE_PREVIEW = "/preview/voyages-journal";

const slugify = (x: string) => x.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** An itinerary's own address, from its name ("Dreams of Tahiti, 7 nights" → dreams-of-tahiti-7-nights). */
export const itinSlug = (i: Pick<ShipItinerary, "name" | "nights">) => slugify(`${i.name.replace(/,\s*\d+ nights?$/i, "")} ${i.nights ? `${i.nights} nights` : ""}`);

/** The site goes live 31 Dec 2026, so no 2026 sailing or fare is shown (James, 27 Nov 2026); past sailings never show. */
const FIRST_DAY = "2027-01-01";
const showable = (d: ShipDeparture, on = today()) => { const end = endOf(d.date); return !!end && end >= on && end >= FIRST_DAY; };

/** The lowest published fare on a sailing, and which suite or cabin it is for. */
export function lowest(d: ShipDeparture): { amount: number; cabin: string } | null {
  const rows = Object.entries(d.prices ?? {}).filter((e): e is [string, number] => typeof e[1] === "number" && e[1] > 0);
  if (!rows.length) return null;
  const [cabin, amount] = rows.sort((a, b) => a[1] - b[1])[0];
  return { amount, cabin };
}

/** A sailing belongs to an itinerary by its name, or by the itinerary page it links to (Aliikai's route names differ). */
export const sameItin = (d: ShipDeparture, i: ShipItinerary, only: boolean) => d.itinerary === i.name || d.itinerary.replace(/,\s*\d+ nights?$/i, "") === i.name.replace(/,\s*\d+ nights?$/i, "")
  || (!!d.voyage && d.voyage.includes(slugify(i.name.replace(/,\s*\d+ nights?$/i, ""))))
  || (only && !d.voyage);

export type VoyageCtx = {
  slug: string; ship: ShipRecord; waters: string; watersName: string | null; timeless: TimelessVoyage | null;
  /** an itinerary page: the one itinerary, its days and its sailings */
  itinerary: ShipItinerary | null;
  /** every itinerary with a day by day, each with its own page */
  itineraries: { it: ShipItinerary; slug: string; sailings: number; from: number | null; next: string | null }[];
  departures: ShipDeparture[];
  path: string; shipHref: string; liveHref: string;
  /** which itinerary page a sailing belongs to */
  itinOf: (d: ShipDeparture) => string | null;
  /** the per person or per suite basis the operator publishes, in a few words */
  basis: string;
  from: number | null;
};

export function voyageCtx(slug: string, itin?: string): VoyageCtx | null {
  const e = shipBySlug(slug);
  if (!e) return null;
  const ship = e.data;
  const dayed = ship.itineraries.filter((i) => i.days.length);
  // one itinerary with a day by day takes every sailing, unless the sailings say which voyage they are (Aliikai's Komodo weeks)
  const only = dayed.length === 1 && !(ship.departures ?? []).some((d) => d.voyage);
  const all = (ship.departures ?? []).filter((d) => showable(d)).sort((a, b) => a.date.localeCompare(b.date));
  const itineraries = dayed.map((it) => {
    const mine = all.filter((d) => sameItin(d, it, only));
    const froms = mine.map(lowest).filter((x): x is NonNullable<ReturnType<typeof lowest>> => !!x).map((x) => x.amount);
    return { it, slug: itinSlug(it), sailings: mine.length, from: froms.length ? Math.min(...froms) : null, next: mine[0]?.date ?? null };
  });
  const one = itin ? itineraries.find((x) => x.slug === itin) ?? null : null;
  if (itin && !one) return null;
  const departures = one ? all.filter((d) => sameItin(d, one.it, only)) : all;
  const froms = departures.map(lowest).filter(Boolean).map((x) => (x as { amount: number }).amount);
  const shipHref = `${VOYAGE_PREVIEW}/${slug}`;
  const basis = ship.fareUnit === "suite" || /per suite/i.test(ship.fareBasis ?? "") ? "per suite, for the voyage" : ship.rateBasis === "per-night" ? "per person, for the voyage" : "per person, double occupancy";
  return {
    slug, ship, waters: e.waters, watersName: waterFor(e)?.name ?? null, timeless: timelessVoyageFor(slug),
    itinerary: one?.it ?? null, itineraries, departures,
    path: one ? `${shipHref}/${one.slug}` : shipHref, shipHref, liveHref: shipPath(slug),
    basis, from: froms.length ? Math.min(...froms) : null,
    itinOf: (d) => itineraries.find((x) => sameItin(d, x.it, only))?.slug ?? null,
  };
}

/** Every pilot page, for generateStaticParams. */
export const voyagePages = () => VOYAGE_PILOTS.flatMap((s) => { const c = voyageCtx(s); return c ? c.itineraries.filter((x) => x.sailings > 0 || c.itineraries.length === 1).map((x) => ({ ship: s, itinerary: x.slug })) : []; });

export const usd = (n: number) => `US$${n.toLocaleString("en-US")}`;
const undash = (x: string) => x.replace(/\s*[\u2013\u2014]\s*/g, ", ").replace(/\s+,/g, ",");

/** A cabin's lowest fare on the sailings shown, else its nightly rate where the operator prices it by the night. */
export function cabinFare(c: ShipCabin, ctx: VoyageCtx): { amount: number; basis: string } | null {
  const f = ctx.departures.map((d) => d.prices?.[c.type]).filter((x): x is number => typeof x === "number" && x > 0);
  if (f.length) return { amount: Math.min(...f), basis: ctx.basis };
  if (c.night) return { amount: c.night, basis: "per cabin, per night" };
  return null;
}

/** The ship read into the stay template's record shape. Only what the ship's record files; nothing invented. */
export function voyageRecord(ctx: VoyageCtx): StayData {
  const s = ctx.ship;
  const it = ctx.itinerary;
  const name = it ? `${it.name.replace(/,\s*\d+ nights?$/i, "")}` : s.name;
  const embark = it?.days[0]?.place ?? s.itineraries.find((i) => i.days.length)?.days[0]?.place ?? null;
  return {
    slug: `voyage-${s.slug}${it ? `-${itinSlug(it)}` : ""}`, name, ledgerId: s.ledgerId ?? null, country: s.country || null, countrySlug: null, regionSlug: null, misfiled: null,
    category: "voyage", tagline: it ? `${it.nights ? `${it.nights} nights aboard ${s.name}` : `Aboard ${s.name}`}, ${undash(it.direction)}` : undash(s.tagline), quote: s.quote ?? null,
    hero: s.hero.url, gallery: [...s.gallery.map((g) => g.url), ...s.cabins.map((c) => c.image?.url).filter((u): u is string => !!u).slice(0, 2)],
    bestMonths: null, bestMonthsNote: null, bestFor: [], status: /founder vetted/i.test(s.proofLine ?? "") ? "founder_vetted" : null, statusDate: null,
    coords: null, airport: null, airportDirections: embark, founderNote: null,
    rooms: { paras: [], items: [] },
    experiences: { paras: [], items: [] },
    features: { paras: [], items: [] },
    onlyHere: s.overview.slice(0, 2).map(undash),
    why: [],
    facts: {}, faqs: s.faqs.map(([q, a]) => ({ q: undash(q), a: undash(a) })), reviewed: true, reserveChild: false, parentSlug: null, engine: null,
    pathway: null, volumes: ["voyages"], placeSlug: null,
  };
}

/** Why I Added It, in James's voice, from the ship's own filed facts and what James has stated (16 Dec 2026). */
export const VOYAGE_INTROS: Record<string, string> = {
  aliikai: "I love Aliikai because she is a hand-built phinisi for just fourteen guests, and Raja Ampat is best seen from a wooden deck like hers. I sailed her through these islands with my son Anthony in November 2024. The only traffic jam in Raja Ampat is mantas; I waited in it happily, twice. JW",
  "wind-star": "I love Wind Star because she is a real sailing yacht, four masts and six sails, for no more than 148 guests, and from March 2027 she sails French Polynesia every week. Her week calls at Raiatea, which shares its lagoon with Taha'a, my favourite island in French Polynesia. Seven nights from Papeete on a Monday fit neatly between nights on land. JW",
  "four-seasons-i": "I love Four Seasons I because every one of her ninety-five suites has its own terrace, with one member of staff for every guest and never more than 222 aboard. A marina at the waterline opens on both sides of the yacht for swimming and the water toys. Many of her voyages run four, five or seven nights, and they join end to end, so the length is yours to choose. JW",
};

/** At a glance for a voyage: where she sails, who she takes, how long, where you board. Filed facts only. */
export function voyageGlance(ctx: VoyageCtx): { icon: "wave" | "hull" | "signal-flag" | "anchor" | "compass" | "porthole"; label: string; value: string; wide?: boolean }[] {
  const s = ctx.ship, it = ctx.itinerary;
  const fact = (k: string) => s.facts.find(([a]) => a.toLowerCase() === k)?.[1] ?? null;
  const nights = it?.nights ? `${it.nights} nights` : s.glance?.nights ?? (ctx.itineraries.length === 1 && ctx.itineraries[0].it.nights ? `${ctx.itineraries[0].it.nights} nights` : null);
  return [
    ...(it ? [{ icon: "compass" as const, label: "The route", value: undash(it.direction), wide: true }] : s.glance?.route ? [{ icon: "compass" as const, label: "Where she sails", value: s.glance.route, wide: true }] : ctx.watersName ? [{ icon: "compass" as const, label: "Where she sails", value: ctx.watersName, wide: true }] : []),
    ...((s.glance?.guests ?? fact("guests")) ? [{ icon: "hull" as const, label: "Guests", value: (s.glance?.guests ?? fact("guests")) as string }] : []),
    ...(nights ? [{ icon: "signal-flag" as const, label: it ? "Length" : "Voyages", value: nights }] : []),
    ...(ctx.departures.length ? [{ icon: "wave" as const, label: "Sailings", value: `${ctx.departures.length} dated, ${ctx.departures[0].date.slice(0, 4)}${ctx.departures.at(-1)!.date.slice(0, 4) !== ctx.departures[0].date.slice(0, 4) ? ` to ${ctx.departures.at(-1)!.date.slice(0, 4)}` : ""}` }] : []),
  ];
}

const CDN = "https://cdn.prod.website-files.com/679d1c7de0254ea4d176361b";
type Card = { title: string; line: string | null; photo: { url: string; alt: string; ai: boolean } | null };
/** What You Can Expect as picture cards, where the ship's own photographs are filed (Aliikai's Experience and Feature records). */
export const VOYAGE_EXPECT: Record<string, { experiences: Card[]; features: Card[]; also: string | null }> = {
  aliikai: {
    experiences: [
      { title: "Diving", line: "Expert-guided small-group dives with full gear and Nitrox, from Raja Ampat's reefs to manta stations, at your level.", photo: { url: `${CDN}/684792b32ba1312195bf8bbe_Aliikai-Diving.webp`, alt: "Diving a Raja Ampat reef from Aliikai", ai: false } },
      { title: "Snorkelling", line: "Glide over coral reefs, swim with manta rays, or meet the gentle whale shark in warm, clear water.", photo: { url: `${CDN}/684792f157be66f5080ba354_Aliikai-Snorkeling.webp`, alt: "Snorkelling over coral from Aliikai", ai: false } },
      { title: "Kayak and stand-up paddle", line: "Hidden lagoons, mangrove forests and clear bays, at your own pace.", photo: { url: `${CDN}/6847928005301fb963e4a458_Aliikai-Paddleboard.webp`, alt: "Stand-up paddle boarding in a Raja Ampat lagoon", ai: false } },
      { title: "Trekking", line: "Hike to the summits for the sunset view, or into Papua's forest for the bird of paradise.", photo: { url: `${CDN}/68479362f1b8c50f5e581446_Aliikai-Trekking.webp`, alt: "Trekking to a viewpoint over Raja Ampat", ai: false } },
    ],
    features: [
      { title: "Diverse marine life", line: "Manta rays, whale sharks and rare reef species in the most biodiverse waters on the planet.", photo: { url: `${CDN}/6847944508e422dca6ac9dfe_Aliikai-Wildlife%20(1).webp`, alt: "Reef life in Raja Ampat", ai: false } },
      { title: "Whale sharks", line: "Dive or snorkel with whale sharks in remote waters, safely and respectfully.", photo: { url: `${CDN}/68479484dad1c52ab7aa5301_Raja_Ampat-Diving-with-whale-sharks.webp`, alt: "Swimming with a whale shark", ai: false } },
      { title: "Remote islands", line: "Hidden beaches, bright reefs and remote jungle, each island its own chapter.", photo: { url: `${CDN}/6847945c5f59e88767340450_Aliikai-RemoteIslands.webp`, alt: "Limestone islands of Raja Ampat", ai: false } },
      { title: "An unhurried day", line: "A flexible day shaped around discovery and rest, from sunrise dives to sunset beach walks.", photo: { url: `${CDN}/68479470c30afaeff22d4c37_Aliikai-InformalSchedule.webp`, alt: "Sunset on Aliikai's deck", ai: false } },
    ],
    also: null,
  },
};
