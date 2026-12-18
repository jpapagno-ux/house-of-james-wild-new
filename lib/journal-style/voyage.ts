import { SHIPS, shipBySlug, shipPath, waterFor } from "@/lib/content/ships";
import { shipCard, type ShipCardData } from "@/lib/content/ships/cards";
import { WATERS_HUBS, registryShip } from "@/lib/content/ships/registry";
import { GUIDES, type Guide } from "@/lib/content/guides";
import { pairingFor } from "@/lib/content/indonesia-pairings";
import { stayBySlug } from "@/lib/content/stays";
import { portsOf } from "@/lib/voyages/ports";
import { journalStay } from "@/lib/journal-style/stay";
import { TIMELESS_VOYAGES } from "@/lib/content/timeless-voyages";
import { isBuilt } from "@/lib/routes";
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
export const VOYAGE_PILOTS = ["aliikai", "wind-star", "four-seasons-i", "amangati", "sirius-yacht-galapagos", "alya-catamaran-galapagos", "ecoventura-evolve-yacht", "ecoventura-origin-yacht", "ecoventura-theory-yacht", "beyond-amazon-explorer"] as const;

/** Where the preview pages lived; they now send the traveller to the live pages (James approved, 16 Dec 2026). */
export const VOYAGE_PREVIEW = "/preview/voyages-journal";

/** Live on the new design (James, 16 Dec 2026: "approved ... go live with all sample cruises first"). */
export const VOYAGE_LIVE: readonly string[] = VOYAGE_PILOTS;
export const voyageLive = (slug: string) => VOYAGE_LIVE.includes(slug);

/** A voyage that already had its own well-linked address keeps it: Aliikai's 10 Day Raja Ampat North. */
export const ITIN_PATH: Record<string, string> = { "aliikai/10-day-raja-ampat-north-9-nights": "/voyages/raja-ampat/aliikai-10-day-raja-ampat-north" };
export const itinPath = (ship: string, itin: string) => ITIN_PATH[`${ship}/${itin}`] ?? `${shipPath(ship)}/${itin}`;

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
  /** the address of one of her voyages */
  itinHref: (itin: string) => string;
  /** which itinerary page a sailing belongs to */
  itinOf: (d: ShipDeparture) => string | null;
  /** the per person or per suite basis the operator publishes, in a few words */
  basis: string;
  from: number | null;
  /** the sailing that gives the from fare, in a few words ("3 nights, Komodo National Park") */
  fromNote: string | null;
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
  const low = departures.filter((d) => lowest(d)).sort((a, b) => lowest(a)!.amount - lowest(b)!.amount)[0];
  const lowNights = low ? (low.nights ?? (Number(/(\d+)\s*nights?/i.exec(low.itinerary)?.[1]) || ship.itineraries.find((i) => sameItin(low, i, only))?.nights || null)) : null;
  const fromNote = low ? [lowNights ? `${lowNights} nights` : null, one ? null : low.itinerary.replace(/,\s*\d+ nights?$/i, "")].filter(Boolean).join(", ") || null : null;
  const shipHref = shipPath(slug);
  const basis = ship.fareUnit === "suite" || /per suite/i.test(ship.fareBasis ?? "") ? "per suite, for the voyage" : ship.rateBasis === "per-night" ? "per person, for the voyage" : "per person, double occupancy";
  return {
    slug, ship, waters: e.waters, watersName: waterFor(e)?.name ?? null, timeless: timelessVoyageFor(slug),
    itinerary: one?.it ?? null, itineraries, departures,
    path: one ? itinPath(slug, one.slug) : shipHref, shipHref, liveHref: shipPath(slug), itinHref: (x) => itinPath(slug, x),
    basis, from: froms.length ? Math.min(...froms) : null, fromNote,
    itinOf: (d) => itineraries.find((x) => sameItin(d, x.it, only))?.slug ?? null,
  };
}

/** Every pilot voyage page (ship and itinerary slugs), for generateStaticParams. */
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
    facts: {}, faqs: [...s.faqs.map(([q, a]) => ({ q: undash(q), a: undash(a) })), ...voyageGuides(ctx).flatMap((g) => (g.faqs ?? []).slice(0, 4)).map((f) => ({ q: undash(f.q), a: undash(f.a) }))].filter((f, i, all) => all.findIndex((x) => x.q === f.q) === i), reviewed: true, reserveChild: false, parentSlug: null, engine: null,
    pathway: null, volumes: ["voyages"], placeSlug: null,
  };
}

/** Why I Added It, in James's voice, from the ship's own filed facts and what James has stated (16 Dec 2026). */
export const VOYAGE_INTROS: Record<string, string> = {
  aliikai: "I love Aliikai because she is a hand-built phinisi for just fourteen guests, and Raja Ampat is best seen from a wooden deck like hers. I sailed her through these islands with my son Anthony in November 2024. The only traffic jam in Raja Ampat is mantas; I waited in it happily, twice. JW",
  "wind-star": "I love Wind Star because she is a real sailing yacht, four masts and six sails, for no more than 148 guests, and from March 2027 she sails French Polynesia every week. Her week calls at Raiatea, which shares its lagoon with Taha'a, my favourite island in French Polynesia. Seven nights from Papeete on a Monday fit neatly between nights on land. JW",
  amangati: "I love Amangati because she is Aman's first yacht, with just 47 suites, every one with its own terrace, and many that connect into two and three bedrooms for a family. The Aman Spa takes most of a deck, with eight treatment suites on the sea, a hammam and a banya, and at her stern the marina opens on two floating platforms. Her first season sails the Mediterranean from May 2027, then crosses to the Caribbean for the winter. JW",
  "sirius-yacht-galapagos": "I love Galaxy Sirius because she is a new catamaran, built in 2024, for just 16 guests with two naturalist guides aboard, so every landing stays small. Her three routes link by the day of the week into a full fortnight, and the Northern Route reaches Genovesa. The VIP lounge at Baltra and San Cristobal airports is included, which is a kind start after a long flight. JW",
  "four-seasons-i": "I love Four Seasons I because every one of her ninety-five suites has its own terrace, with one member of staff for every guest and never more than 222 aboard. A marina at the waterline opens on both sides of the yacht for swimming and the water toys. Many of her voyages run four, five or seven nights, and they join end to end, so the length is yours to choose. JW",
  "alya-catamaran-galapagos": "I love Alya because she is a steady catamaran for just 16 guests in nine cabins, with a naturalist guide aboard, so every landing stays small. Her three short routes from Baltra, four and five nights, suit travellers who want the Galapagos without a full week at sea. Children over six sail. JW",
  "ecoventura-evolve-yacht": "I love Evolve because she takes only 20 guests in ten staterooms, with two naturalist guides and thirteen crew, so the islands never feel crowded. She is the newest of Ecoventura's three sister yachts, launched in 2023, and sails a seven night loop from San Cristobal every Sunday. Take Beaches and Bays or Volcanic Wonders, or sail the two back to back. JW",
  "ecoventura-origin-yacht": "I love Origin because she was the first of Ecoventura's three sister yachts, launched in 2016, and she still does it properly: 20 guests, ten staterooms on one deck, two naturalist guides and an open bar. She sails seven nights from San Cristobal every Sunday, on Beaches and Bays or Volcanic Wonders. She suits a couple, a family or a first visit to the islands. JW",
  "ecoventura-theory-yacht": "I love Theory because she carries only 20 guests in ten staterooms, with two naturalist guides, and her technology cuts fuel use by more than 30 percent against conventional yachts in the Galapagos. Launched in 2019, she sails seven nights from San Cristobal every Sunday. Small, quiet and responsible is how these islands should be seen. JW",
  "beyond-amazon-explorer": "I love the Amazon Explorer because she is andBeyond's first river yacht, with just 15 suites for up to 32 guests, sailing the Marañón, Ucayali and Amazon rivers through the Pacaya-Samiria National Reserve. She starts sailing in December 2026, for three, four or seven nights from Nauta, near Iquitos. High water takes the skiffs into flooded forest; low water opens the trails. JW",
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

// Copied from Aliikai's own media to the house Cloudinary library before launch (16 Dec 2026).
const CDN = "https://res.cloudinary.com/jhlnq5h5/image/upload/f_auto,q_auto,c_limit,w_1600/jwco/voyages/ships/aliikai/expect";
type Card = { title: string; line: string | null; photo: { url: string; alt: string; ai: boolean } | null };
/** What You Can Expect as picture cards, where the ship's own photographs are filed (Aliikai's Experience and Feature records). */
export const VOYAGE_EXPECT: Record<string, { experiences: Card[]; features: Card[]; also: string | null }> = {
  aliikai: {
    experiences: [
      { title: "Diving", line: "Expert-guided small-group dives with full gear and Nitrox, from Raja Ampat's reefs to manta stations, at your level.", photo: { url: `${CDN}/card-diving`, alt: "Diving a Raja Ampat reef from Aliikai", ai: false } },
      { title: "Snorkelling", line: "Glide over coral reefs, swim with manta rays, or meet the gentle whale shark in warm, clear water.", photo: { url: `${CDN}/card-snorkelling`, alt: "Snorkelling over coral from Aliikai", ai: false } },
      { title: "Kayak and stand-up paddle", line: "Hidden lagoons, mangrove forests and clear bays, at your own pace.", photo: { url: `${CDN}/card-paddle`, alt: "Stand-up paddle boarding in a Raja Ampat lagoon", ai: false } },
      { title: "Trekking", line: "Hike to the summits for the sunset view, or into Papua's forest for the bird of paradise.", photo: { url: `${CDN}/card-trekking`, alt: "Trekking to a viewpoint over Raja Ampat", ai: false } },
    ],
    features: [
      { title: "Diverse marine life", line: "Manta rays, whale sharks and rare reef species in the most biodiverse waters on the planet.", photo: { url: `${CDN}/card-marine-life`, alt: "Reef life in Raja Ampat", ai: false } },
      { title: "Whale sharks", line: "Dive or snorkel with whale sharks in remote waters, safely and respectfully.", photo: { url: `${CDN}/card-whale-sharks`, alt: "Swimming with a whale shark", ai: false } },
      { title: "Remote islands", line: "Hidden beaches, bright reefs and remote jungle, each island its own chapter.", photo: { url: `${CDN}/card-remote-islands`, alt: "Limestone islands of Raja Ampat", ai: false } },
      { title: "An unhurried day", line: "A flexible day shaped around discovery and rest, from sunrise dives to sunset beach walks.", photo: { url: `${CDN}/card-unhurried-day`, alt: "Sunset on Aliikai's deck", ai: false } },
    ],
    also: null,
  },
};


// ---- Round two (James, 16 Dec 2026: "activities and under on the bottom other suggested cruises and link to destination
// or countries and information about cruising the area"): Ashore & Aboard, Cruising the waters, Before & After, More
// Voyages, Explore further. Every line comes from a filed record: the ship, the house guides, the house pairings.

/** Ashore & Aboard: the filed picture cards, or for Four Seasons I her own photographs and her own filed words. */
export function voyageExpect(ctx: VoyageCtx): { experiences: Card[]; features: Card[]; also: string | null } | null {
  if (VOYAGE_EXPECT[ctx.slug]) return VOYAGE_EXPECT[ctx.slug];
  const gal = (k: string) => { const x = ctx.ship.gallery.find((p) => p.url.endsWith(`/${k}`)); return x ? { url: x.url, alt: x.alt, ai: false } : null; };
  const ai = (pid: string, alt: string) => ({ url: `${CLD}${pid}`, alt, ai: true });
  if (ctx.slug === "amangati") return {
    experiences: [],
    features: [
      { title: "The Aman Spa", line: "Most of a deck: eight treatment suites on the sea, a hammam, a banya and a two-storey Japanese garden.", photo: gal("spa") },
      { title: "The infinity pool", line: "A heated 16-metre infinity pool high above the water.", photo: gal("pool") },
      { title: "The marina", line: "Two floating platforms at the stern, with a sport tender for waterskiing.", photo: gal("marina") },
      { title: "Alira", line: "All-day Mediterranean cooking in the open air.", photo: gal("alira") },
      { title: "The Aman Grill", line: "An arc of tables around the open fire.", photo: gal("aman-grill") },
      { title: "Hiori", line: "Teppanyaki at the counter; Akari serves washoku and an omakase.", photo: gal("hiori") },
    ],
    also: "All onboard gratuities, non-alcoholic drinks and beer are included. The days ashore are planned with the house, port by port.",
  };
  // Ashore & Aboard from each ship's own filed photographs (17 Dec 2026); a card with no photograph prints "Image coming soon".
  const c = (title: string, k: string): Card => ({ title, line: null, photo: gal(k) });
  if (ctx.slug === "alya-catamaran-galapagos") return {
    experiences: [c("Sea lions on the beach", "g12"), c("Galapagos penguins", "g13")],
    features: [c("The sun deck jacuzzi", "g7"), c("Sun loungers on deck", "g8"), c("The lounge", "g6"), c("Dining with panoramic windows", "g4")],
    also: null,
  };
  if (ctx.slug === "ecoventura-evolve-yacht") return {
    experiences: [c("Kayaking", "g9"), c("Snorkelling", "g10"), c("Blue-footed boobies", "g11"), c("Galapagos penguins", "g12")],
    features: [c("Dining aboard", "g3"), c("The guest spaces", "g4"), c("The staterooms", "g6")],
    also: null,
  };
  if (ctx.slug === "ecoventura-origin-yacht") return {
    experiences: [c("Kayaking", "g9"), c("Snorkelling", "g10"), c("Blue-footed boobies", "g11"), c("Giant tortoises in the Santa Cruz highlands", "g12")],
    features: [c("Dining aboard", "g3"), c("The guest spaces", "g4"), c("The staterooms", "g6")],
    also: null,
  };
  if (ctx.slug === "ecoventura-theory-yacht") return {
    experiences: [c("Snorkelling", "g9"), c("Galapagos penguins", "g10"), c("Sea turtles", "g11"), c("Island landings", "g12")],
    features: [c("The guest spaces", "g3"), c("Dining aboard", "g4"), c("The staterooms", "g6")],
    also: null,
  };
  if (ctx.slug === "beyond-amazon-explorer") return {
    experiences: [c("Macaws", "g13"), c("Red howler monkeys", "g14"), c("Naturalist talks in the Explorer Centre", "g9")],
    features: [c("The River Retreat deck", "g5"), c("The pool", "g6"), c("The lounge", "g7"), c("The wellness centre", "g11")],
    also: null,
  };
  if (ctx.slug === "sirius-yacht-galapagos") return {
    experiences: [
      { title: "Giant tortoises", line: "Two bilingual naturalist guides lead every landing, for no more than 16 guests.", photo: gal("g13") },
      { title: "Marine iguanas", line: "The 5-night Western Route covers Isabela and Fernandina.", photo: ai("jwco/voyages/ships/sirius-yacht-galapagos/ai/marine-iguanas", "Marine iguanas on black lava rock in the Galapagos") },
      { title: "Sea lions", line: "The 4-night Southern Route calls at Espanola, Floreana, Santa Fe and South Plaza.", photo: ai("jwco/voyages/ships/sirius-yacht-galapagos/ai/sea-lions-beach", "Galapagos sea lions resting on a white sand beach") },
    ],
    features: [
      { title: "The bow solarium", line: "Loungers at the bow, between landings.", photo: gal("g9") },
      { title: "The rooftop jacuzzi", line: "A jacuzzi on the sun deck.", photo: gal("g8") },
      { title: "Two lounges and a bar", line: "A bar, a dining room, two lounges and a boutique for 16 guests.", photo: gal("g6") },
    ],
    also: "The VIP lounge at Baltra and San Cristobal airports is included.",
  };
  if (ctx.slug === "four-seasons-i") {
    const g = (k: string) => { const x = ctx.ship.gallery.find((p) => p.url.endsWith(`/${k}`)); return x ? { url: x.url, alt: x.alt, ai: false } : null; };
    return {
      experiences: [],
      features: [
        { title: "The marina", line: "At the waterline, a marina that opens on both sides of the yacht for swimming and watersports, which the fare includes.", photo: g("marina") },
        { title: "The pool deck", line: "An outdoor pool on deck, with loungers either side.", photo: g("pool") },
        { title: "A terrace on every suite", line: "Every one of the 95 suites has its own terrace, from the 44 square metre Seaview Suite up.", photo: g("suite-loft-terrace") },
        { title: "Suites that connect", line: "More than 100 combinations of suites connect, so a family or a party of friends can take a run of rooms together.", photo: null },
        { title: "Evenings at anchor", line: "Never more than 222 guests, with one member of staff for every guest.", photo: g("night") },
      ],
      also: "The days ashore are planned with the house, port by port, once you have chosen your sailing.",
    };
  }
  return null;
}

/** The house place guides for the waters a ship (or one voyage) sails. */
const SHIP_GUIDES: Record<string, string[]> = { aliikai: ["raja-ampat", "komodo"], "wind-star": ["tahaa", "bora-bora"], "sirius-yacht-galapagos": ["galapagos"] };
export function voyageGuides(ctx: VoyageCtx): Guide[] {
  const keys = SHIP_GUIDES[ctx.slug] ?? [];
  const all = keys.map((k) => GUIDES[k]).filter((g): g is Guide => !!g);
  if (!ctx.itinerary) return all;
  const words = `${ctx.itinerary.name} ${ctx.itinerary.direction} ${ctx.itinerary.days.map((d) => d.place).join(" ")}`.toLowerCase();
  const mine = all.filter((g) => words.includes(g.name.toLowerCase().split(" ")[0].replace(/'/g, "")) || words.includes(g.name.toLowerCase().split(" ")[0]));
  return mine.length ? mine : all.slice(0, 1);
}

/** Where she sails, month by month, from her dated sailings: for a ship with no house guide for her waters yet. */
export function voyageSeasons(ctx: VoyageCtx): { month: string; voyages: string[]; count: number }[] {
  const by = new Map<string, Set<string>>();
  const n = new Map<string, number>();
  for (const d of ctx.departures) {
    const k = d.date.slice(0, 7);
    if (!by.has(k)) by.set(k, new Set());
    by.get(k)!.add(d.itinerary.replace(/,\s*\d+ nights?$/i, "").replace(/\s*[\u2013\u2014]\s*/g, ", "));
    n.set(k, (n.get(k) ?? 0) + 1);
  }
  return [...by.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => ({ month: k, voyages: [...v], count: n.get(k) ?? 0 }));
}

/** Before & After (Timeless Voyages: Before · Aboard · Beyond): the house's own stays either side of the voyage, the ones
 *  near the port where this voyage begins or ends first (James, 17 Dec 2026), then the filed pairings; and things to do
 *  there, from those stays' own picture cards (expect-cards.json), photographed ones only. */
type PairStay = NonNullable<ReturnType<typeof stayBySlug>>;
export type PairExperience = { title: string; line: string | null; photo: { url: string; alt: string; ai: boolean }; stay: string };
export function voyagePairs(ctx: VoyageCtx): { note: string | null; before: PairStay[]; after: PairStay[]; experiences: PairExperience[]; ports: { embark: string | null; disembark: string | null } } | null {
  const st = (xs: string[]) => xs.map((x) => stayBySlug(x.replace(/^stay:/, ""))).filter((x): x is PairStay => !!x && !!x.hero);
  let note: string | null = null, before: PairStay[] = [], after: PairStay[] = [];
  const p = pairingFor(ctx.slug);
  if (p) { note = p.note; before = st(p.before); after = st(p.after); }
  else if (ctx.timeless && (ctx.timeless.before.length || ctx.timeless.beyond.length)) { before = st(ctx.timeless.before); after = st(ctx.timeless.beyond); }
  else if (ctx.slug === "wind-star") {
    note = "Wind Star sails from Papeete, so a night on Tahiti before you board breaks the long flight, and the lagoon she shares with Raiatea is Taha'a's.";
    before = st(["intercontinental-tahiti-resort-spa", "pearl-resort-le-tahiti"]); after = st(GUIDES.tahaa?.stays ?? []);
  }
  const ports = ctx.itinerary ? portsOf(ctx.itinerary) : null;
  // a voyage page shows only the stays near its own ports: the ship's general pairings may sit in other waters
  if (ports && ctx.itineraries.length > 1) {
    note = null;
    before = st(ports.embark.stays.map((x) => x.slug));
    after = st(ports.disembark.stays.map((x) => x.slug));
  }
  if (!before.length && !after.length) return null;
  const experiences: PairExperience[] = [];
  for (const s of [...before, ...after]) {
    const ex = journalStay(s.slug)?.expect?.experiences ?? [];
    for (const c of ex.filter((c) => c.photo).slice(0, 2)) experiences.push({ title: c.title, line: c.line, photo: c.photo!, stay: s.name });
    if (experiences.length >= 8) break;
  }
  return { note, before, after, experiences, ports: { embark: ports?.embark.port ?? null, disembark: ports?.disembark.port ?? null } };
}

/** More Voyages: other ships on the same waters; a Timeless Voyage shows only the Timeless Voyages. */
export function voyageMore(ctx: VoyageCtx): ShipCardData[] {
  const rows = ctx.timeless
    ? TIMELESS_VOYAGES.filter((t) => t.vesselSlug !== ctx.slug).map((t) => registryShip(t.vesselSlug))
    : SHIPS.filter((x) => x.slug !== ctx.slug && x.reg.waters.some((w) => (registryShip(ctx.slug)?.waters ?? []).includes(w))).map((x) => x.reg);
  return rows.filter((r): r is NonNullable<typeof r> => !!r).map(shipCard).filter((c): c is ShipCardData => !!c && !!c.image).sort((a, b) => Number(b.page) - Number(a.page)).slice(0, 3);
}

/** Explore further: the house's own pages for the waters, the places and the countries. Internal links only. */
export function voyageExplore(ctx: VoyageCtx): { label: string; href: string }[] {
  const reg = registryShip(ctx.slug);
  const out: { label: string; href: string }[] = [];
  for (const g of voyageGuides(ctx)) out.push({ label: `${g.name} guide`, href: g.path });
  for (const w of reg?.waters ?? []) { const h = WATERS_HUBS[w]; if (h && !h.path.startsWith("/voyages/ships/")) out.push({ label: h.path.startsWith("/voyages") ? `Voyages in ${h.name.replace(/^The /, "the ")}` : h.name.replace(/\s*\(.*\)/, ""), href: h.path }); }
  const COUNTRY: Record<string, { label: string; href: string }> = { Indonesia: { label: "Indonesia", href: "/destinations/asia/indonesia" }, "French Polynesia": { label: "French Polynesia", href: "/destinations/oceania/tahiti" }, Bahamas: { label: "The Bahamas", href: "/destinations/caribbean/bahamas" } };
  for (const c of reg?.country ?? []) if (COUNTRY[c]) out.push(COUNTRY[c]);
  if (ctx.timeless) out.push({ label: "All Timeless Voyages", href: "/voyages/timeless-voyages" });
  out.push({ label: "Every voyage", href: "/voyages" });
  const seen = new Set<string>();
  return out.filter((l) => { const k = l.href.split("#")[0]; if (seen.has(k) || !isBuilt(l.href)) return false; seen.add(k); return true; });
}

// ---- The photo scroll and the deck plans (James, 16 Dec 2026: "not enough images ... add some more images on a scroll even
// use ai by cloudinary"; "more info and images on the pages and itinerary and deck plans"). Brand photographs first, from
// the house's Cloudinary library; AI pictures only of the setting (never the ship, her rooms, pool or people), marked.
const CLD = "https://res.cloudinary.com/jhlnq5h5/image/upload/f_auto,q_auto,c_limit,w_2400/";
export type GalleryShot = { url: string; alt: string; ai?: boolean };
export const VOYAGE_GALLERY: Record<string, GalleryShot[]> = {
  aliikai: [
    { url: `${CLD}wildco/voyages/vessels/aliikai/DJI_0472-1`, alt: "Aliikai under full sail, from the air" },
    { url: `${CLD}wildco/voyages/home-hero/02-raja-ampat-lagoons`, alt: "The Wayag lagoons and karst islands from above, Raja Ampat" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/28LilyRose`, alt: "Aliikai under sail on open water" },
    { url: `${CLD}wildco/voyages/home-hero/03-over-under-reef`, alt: "A Raja Ampat reef and island, above and below the water" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/30LilyRose`, alt: "Aliikai's sails set, from above" },
    { url: `${CLD}wildco/guides/raja-ampat-indonesia/destination/diver-fusiliers-reef`, alt: "A diver among fusiliers on a Raja Ampat reef" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/7U7A3749-scaled-1`, alt: "On deck under sail" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/komodo/surfboard-lagoon`, alt: "A guest on a board in calm turquoise water, Aliikai at anchor beyond" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/komodo/padar-island-aerial`, alt: "Padar Island's ridges and crescent bays from the air, Komodo National Park" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/komodo/tatawa-diving`, alt: "A diver over a coral reef full of fish at Tatawa, Komodo" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/komodo/pink-beach`, alt: "A small boat in the shallows off the pink sand of a Komodo beach" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/19LilyRose`, alt: "Aliikai at anchor at sunset" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/21LilyRose`, alt: "Dinner on Aliikai's deck by lantern light" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/7U7A4287-scaled-1`, alt: "Aliikai's bow and name at sunset" },
    { url: `${CLD}wildco/voyages/vessels/aliikai/7U7A4261-scaled-1`, alt: "Aliikai at anchor as the light goes" },
  ],
  amangati: [
    { url: `${CLD}jwco/voyages/ships/amangati/aerial`, alt: "Rendering of Amangati from above, her pool and sun decks stepped down to the stern" },
    { url: `${CLD}jwco/voyages/ships/amangati/ai/riviera-cove`, alt: "A cove on the French Riviera at golden hour", ai: true },
    { url: `${CLD}jwco/voyages/ships/amangati/pool`, alt: "Rendering of the heated 16-metre infinity pool high on Amangati" },
    { url: `${CLD}jwco/voyages/ships/amangati/marina`, alt: "Rendering of the marina at Amangati's stern, two floating platforms on the water" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/cyclades-sunset`, alt: "A Cycladic village above the Aegean at sunset", ai: true },
    { url: `${CLD}jwco/voyages/ships/amangati/spa`, alt: "Rendering of a treatment suite in the Aman Spa, open to a private terrace and the sea" },
    { url: `${CLD}jwco/voyages/ships/amangati/alira`, alt: "Rendering of Alira, Amangati's open-air Mediterranean restaurant" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/kotor-bay`, alt: "The Bay of Kotor, Montenegro, at golden hour", ai: true },
    { url: `${CLD}jwco/voyages/ships/amangati/aman-grill`, alt: "Rendering of the Aman Grill, an arc of tables around the open fire" },
    { url: `${CLD}jwco/voyages/ships/amangati/selora`, alt: "Rendering of the Selora lounge beside the marina" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/pitons-saint-lucia`, alt: "The Pitons, Saint Lucia, from the sea", ai: true },
    { url: `${CLD}jwco/voyages/ships/amangati/fitness`, alt: "Rendering of the fitness studio terrace above the sea" },
  ],
  "sirius-yacht-galapagos": [
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g1`, alt: "Galaxy Sirius under way in the Galapagos" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g13`, alt: "A giant tortoise seen on a Galaxy Sirius excursion" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g2`, alt: "Galaxy Sirius sailing near a Galapagos island" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/ai/marine-iguanas`, alt: "Marine iguanas on black lava rock in the Galapagos", ai: true },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g9`, alt: "The bow solarium on Galaxy Sirius" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g8`, alt: "The rooftop jacuzzi on Galaxy Sirius" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/ai/sea-lions-beach`, alt: "Galapagos sea lions resting on a white sand beach", ai: true },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g3`, alt: "Galaxy Sirius cruising in the Galapagos Islands" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g6`, alt: "The lounge on Galaxy Sirius" },
    { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/g4`, alt: "The bar on Galaxy Sirius" },
  ],
  "four-seasons-i": [
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/night`, alt: "Rendering of Four Seasons I lit at night on a calm sea under a full moon" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/exuma-sandbars`, alt: "Sandbars and shallows of the Exuma Cays, the Bahamas", ai: true },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/marina`, alt: "Rendering of the marina on Four Seasons I, cushioned loungers on a teak platform below a staircase" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/suite-funnel`, alt: "Rendering of the Funnel Suite terrace at night, a splash pool and loungers below the glass funnel" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/kotor-bay`, alt: "The Bay of Kotor, Montenegro, at golden hour", ai: true },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/pool`, alt: "Rendering of the pool deck on Four Seasons I, loungers and parasols either side of a long pool" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/suite-aft-terrace`, alt: "Rendering of an aft suite terrace, a splash pool in front of outdoor sofas and a dining table" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/pitons-saint-lucia`, alt: "The Pitons, Saint Lucia, from the sea", ai: true },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/suite-loft-terrace`, alt: "Rendering of the Loft Suite's upper terrace, a curved daybed outside the glass-walled bedroom" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/suite-signature-terrace`, alt: "Rendering of a forward suite terrace with a dining table and steps up to a raised splash pool" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/ai/cyclades-sunset`, alt: "A Cycladic village above the Aegean at sunset", ai: true },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/suite-ocean-terrace`, alt: "Rendering of an Ocean Suite terrace with cushioned loungers and a sofa above the sea" },
    { url: `${CLD}jwco/voyages/ships/four-seasons-i/suite-seaview-terrace`, alt: "Rendering of a Seaview Suite seen from its terrace at dusk" },
  ],
};

/** Deck plans as the operator publishes them (Four Seasons I: the decks shown on her own page, 2 to 6). */
const DECK = "https://res.cloudinary.com/jhlnq5h5/image/upload/f_png,w_2000/";
export const VOYAGE_DECKS: Record<string, { decks: { deck: string; url: string }[]; note: string }> = {
  "four-seasons-i": {
    decks: [2, 3, 4, 5, 6].map((n) => ({ deck: `Deck ${n}`, url: `${DECK}jwco/voyages/ships/four-seasons-i/decks/deck-${n}` })),
    note: "Decks 2 to 6 as Four Seasons Yachts shows them on her own page; the suite decks above follow once the full plan is filed.",
  },
};


/** The page's own key for the shared trip answers (the request form's dates), as voyageRecord names the page. */
export const voyageKey = (ctx: VoyageCtx) => `voyage-${ctx.ship.slug}${ctx.itinerary ? `-${itinSlug(ctx.itinerary)}` : ""}`;

/** Travelling solo, as each operator publishes it (James, 16 Dec 2026: "accommodate for single travelers and show this
 *  price as supplement"). `pct` is the operator's own single rate, applied to a sailing's lowest fare. */
export const VOYAGE_SOLO: Record<string, { pct?: number; line: string }> = {
  aliikai: { line: "Travelling solo: a single supplement of 50% of the nightly rate, as Aliikai publishes it." },
  "wind-star": { pct: 1.75, line: "Travelling solo: from 175% of the per person fare (200% on select sailings and in the larger suites), as Windstar publishes it." },
  "four-seasons-i": { line: "Fares are per suite, not per person, so a solo traveller pays the suite fare and no supplement." },
  amangati: { line: "Fares are per suite, for the whole voyage, so a solo traveller pays the suite fare and no supplement." },
  "sirius-yacht-galapagos": { pct: 1.5, line: "Travelling solo: single occupancy is 1.5 times the sharing rate, as Galaxy Cruises publishes it." },
};

// ---- Choose Your Voyage as picture cards by region (James, 17 Dec 2026: "this section needs redefining and ai photos
// enhanced for missing images where needed"). Each voyage is filed under the waters its name and route name; its picture
// is the ship's own photograph of those waters where the house has one, else an AI picture of the setting (marked).
const AI_REGION = (k: string) => `${CLD}jwco/voyages/regions/ai/${k}`;
const FS_AI = (k: string) => `${CLD}jwco/voyages/ships/four-seasons-i/ai/${k}`;
type Region = { key: string; label: string; test: RegExp; image: GalleryShot };
const REGIONS: Region[] = [
  { key: "raja", label: "Raja Ampat", test: /raja|sorong|wayag|misool|ambon|banda/i, image: { url: `${CLD}wildco/voyages/home-hero/02-raja-ampat-lagoons`, alt: "The Wayag lagoons and karst islands from above, Raja Ampat" } },
  { key: "komodo", label: "Komodo", test: /komodo|labuan|flores|whale shark/i, image: { url: `${CLD}wildco/voyages/vessels/aliikai/komodo/padar-island-aerial`, alt: "Padar Island's ridges and crescent bays from the air, Komodo National Park" } },
  { key: "galapagos", label: "The Galapagos", test: /galap|baltra|san cristobal|isabela|genovesa|southern route|western route|northern route/i, image: { url: `${CLD}jwco/voyages/ships/sirius-yacht-galapagos/ai/marine-iguanas`, alt: "Marine iguanas on black lava rock in the Galapagos", ai: true } },
  { key: "tahiti", label: "French Polynesia", test: /tahiti|papeete|bora|moorea|taha|raiatea|tuamotu|fakarava|polynesia/i, image: { url: `${CLD}jwco/ships/tahiti/raiatea-faaroa-river`, alt: "A conch-shell welcome in the shallows off Raiatea, French Polynesia" } },
  { key: "bahamas", label: "The Bahamas", test: /bahamas|exuma|miami|nassau|harbour island|eleuthera/i, image: { url: FS_AI("exuma-sandbars"), alt: "Sandbars and shallows of the Exuma Cays, the Bahamas", ai: true } },
  { key: "atlantic", label: "Across the Atlantic", test: /atlantic|crossing|las palmas|canar|madeira|azores/i, image: { url: AI_REGION("atlantic-crossing"), alt: "The open Atlantic at sunset", ai: true } },
  { key: "caribbean", label: "The Caribbean", test: /caribbean|antilles|castries|philipsburg|maarten|grenadines|barbuda|nevis|dominica|tobago|lucia|martinique|guadeloupe|barbados|antigua|virgin|aruba|cura[cç]ao|bonaire|abc|dominican|saint john|st\.? john|barths|barts|bridgetown|oranjestad|grenada|cartagena/i, image: { url: FS_AI("pitons-saint-lucia"), alt: "The Pitons, Saint Lucia, from the sea", ai: true } },
  { key: "greece", label: "Greece and Turkey", test: /greek|greece|aegean|athens|piraeus|mykonos|santorini|cyclad|hydra|rhodes|kos|antiparos|crete|corfu|kerkyra|turk|istanbul|bodrum|g[oö]cek|kusadasi|ephesus/i, image: { url: FS_AI("cyclades-sunset"), alt: "A Cycladic village above the Aegean at sunset", ai: true } },
  { key: "adriatic", label: "The Adriatic", test: /adriatic|dubrovnik|croatia|montenegro|kotor|split|trogir|kor[cč]ula|hvar|venice|fusina|slovenia/i, image: { url: FS_AI("kotor-bay"), alt: "The Bay of Kotor, Montenegro, at golden hour", ai: true } },
  { key: "riviera", label: "The Rivieras", test: /riviera|\bnice\b|monte carlo|monaco|cannes|tropez|portofino|corsica|argentario|rousse|genoa|ligur/i, image: { url: `${CLD}jwco/voyages/ships/amangati/ai/riviera-cove`, alt: "A cove on the French Riviera at golden hour", ai: true } },
  { key: "italy", label: "Italy and Malta", test: /amalfi|naples|salerno|capri|sorrento|civitavecchia|rome|sicily|palermo|sardinia|malta|valletta|italian|taormina|messina/i, image: { url: AI_REGION("amalfi-coast"), alt: "The Amalfi Coast from the sea in morning light", ai: true } },
  { key: "iberia", label: "Spain, Portugal and Morocco", test: /spain|mallorca|palma|barcelona|m[aá]laga|ibiza|menorca|balearic|lisbon|portugal|porto|casablanca|marrakesh|morocco|gibraltar|seville|c[aá]diz/i, image: { url: AI_REGION("balearic-cove"), alt: "A cove on Mallorca, the Balearic Islands", ai: true } },
  { key: "egypt", label: "Egypt and the Eastern Mediterranean", test: /egypt|alexandria|cyprus|israel|haifa/i, image: { url: FS_AI("cyclades-sunset"), alt: "A Cycladic village above the Aegean at sunset", ai: true } },
];
export const REGION_IMAGE_EXTRA: Record<string, GalleryShot> = {
  lisbon: { url: AI_REGION("lisbon"), alt: "Lisbon's rooftops and the Tagus at golden hour", ai: true },
  valletta: { url: AI_REGION("valletta"), alt: "Valletta across the Grand Harbour at sunset", ai: true },
  turkey: { url: AI_REGION("turkish-coast"), alt: "A bay on the Turkish Riviera in late afternoon light", ai: true },
};

/** The region a voyage sails, from its own name and route; null when nothing matches (the ship's photograph stands in). */
export function voyageRegion(it: ShipItinerary): { key: string; label: string; image: GalleryShot } | null {
  const words = `${it.name} ${it.direction}`;
  const r = REGIONS.find((x) => x.test.test(words));
  if (!r) return null;
  // a closer picture where the route names the place
  const image = /lisbon|portugal/i.test(words) ? REGION_IMAGE_EXTRA.lisbon : /valletta|malta/i.test(words) ? REGION_IMAGE_EXTRA.valletta : /turk|istanbul|bodrum|g[oö]cek/i.test(words) ? REGION_IMAGE_EXTRA.turkey : r.image;
  return { key: r.key, label: r.label, image };
}
