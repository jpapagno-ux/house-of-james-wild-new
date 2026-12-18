import { voyageCtx, type VoyageCtx } from "@/lib/journal-style/voyage";
import type { ShipDeparture } from "@/lib/content/ships/types";
import { portsOf } from "./ports";
import { policyForShip, termsHref } from "@/lib/content/operators/policies";
import type { CabinSheet, SailingSheet, ShipSheet, SoloRule } from "./checkout-price";

// Which ships can be paid for in full online, and how (James, 16 Dec 2026: "full payment online"). A ship joins only
// when every figure of the price is filed from the operator's own fares: the fare for each cabin on each sailing,
// any tax on top, and how a solo traveller is priced. Windstar waits for its fare grid by category and its taxes,
// fees and port expenses, which it quotes per suite; until then its sailings keep "Hold", a request to the house.
type Rule = { basis: ShipSheet["basis"]; taxPct: number; taxLabel: string | null; solo: SoloRule; addOns: string[] };
export const CHECKOUT_SHIPS: Record<string, Rule> = {
  // Four Seasons Yachts prices each voyage by the suite; the fare covers taxes and port fees (her filed overview).
  "four-seasons-i": { basis: "per-suite", taxPct: 0, taxLabel: null, solo: { kind: "per-suite" }, addOns: [] },
  // Aliikai: voyage fares per person, double, plus 11% tax; the other cabins by the night, per person; solo pays a 50%
  // supplement on the nightly rate (her filed prices note).
  aliikai: { basis: "per-person", taxPct: 11, taxLabel: "Tax (11%), as Aliikai publishes it", solo: { kind: "fare-pct", pct: 1.5 }, addOns: [] },
};
export const checkoutReady = (ship: string) => !!CHECKOUT_SHIPS[ship];

const WORDS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 };
/** How many adults a cabin takes, read from its filed beds line ("four adults", "sleeps 3"); two when it does not say. */
function maxAdults(beds: string | undefined): number {
  const t = (beds ?? "").toLowerCase();
  const w = /\b(one|two|three|four|five|six|seven|eight)\s+adults?\b/.exec(t)?.[1];
  if (w) return WORDS[w];
  const n = /sleeps\s+(\d+)/.exec(t)?.[1];
  return n ? Number(n) : 2;
}
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso.slice(0, 10)}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

function sailing(ctx: VoyageCtx, d: ShipDeparture, rule: Rule): SailingSheet {
  const nights = d.nights ?? (Number(/(\d+)\s*nights?/i.exec(d.itinerary)?.[1]) || ctx.ship.itineraries.find((i) => i.name === d.itinerary)?.nights || null);
  const cabins: CabinSheet[] = ctx.ship.cabins.map((c) => {
    const filed = d.prices?.[c.type];
    // a cabin with no voyage fare on this sailing is priced by the night where the operator publishes a nightly rate
    const fare = typeof filed === "number" && filed > 0 ? filed : rule.basis === "per-person" && c.night && nights ? c.night * nights : 0;
    const left = d.cabinsLeft?.[c.type];
    return { type: c.type, fare, left: typeof left === "number" ? left : null, maxAdults: maxAdults(c.beds ?? undefined) };
  }).filter((c) => c.fare > 0);
  const it = ctx.itineraries.find((x) => ctx.itinOf(d) === x.slug)?.it;
  const ports = portsOf(it);
  // no day by day filed: the ports come from the sailing's own route line ("From Sorong", "Sorong to Ambon")
  const dir = d.direction.replace(/\s*[\u2013\u2014]\s*/g, " to ");
  const m = /confirm/i.test(dir) ? null : /(?:from\s+)?([A-Z][\w' .]+?)(?:\s+(?:to|round trip)\s*([A-Z][\w' .]+)?|$)/i.exec(dir);
  if (!ports.embark.port && m) ports.embark.port = m[1].replace(/^from\s+/i, "").trim();
  if (!ports.disembark.port && m) ports.disembark.port = (m[2] ?? m[1]).replace(/^from\s+/i, "").trim();
  return { date: d.date.slice(0, 10), dateTo: (d.dateTo ?? (nights ? addDays(d.date, nights) : d.date)).slice(0, 10), nights, itinerary: d.itinerary.replace(/,\s*\d+ nights?$/i, ""), direction: d.direction, cabins, ...ports };
}

/** Everything the checkout needs for one ship, from her filed record only. Null when she cannot be paid for online. */
export function shipSheet(ship: string): ShipSheet | null {
  const rule = CHECKOUT_SHIPS[ship];
  const ctx = rule ? voyageCtx(ship) : null;
  if (!rule || !ctx) return null;
  const s = ctx.ship;
  const policy = policyForShip(ship);
  return {
    deposit: policy?.deposit ?? null, termsHref: policy ? termsHref(policy) : null,
    ship, name: s.name, operator: s.operator, currency: "USD", basis: rule.basis, taxPct: rule.taxPct, taxLabel: rule.taxLabel, solo: rule.solo,
    includes: s.inclusions, terms: s.terms ?? [], addOns: rule.addOns,
    sailings: ctx.departures.filter((d) => !/waitlist|sold out|full/i.test(d.status ?? "")).map((d) => sailing(ctx, d, rule)).filter((x) => x.cabins.length > 0),
  };
}

export const checkoutHref = (ship: string, date?: string, cabin?: string) => `/voyages/checkout?ship=${encodeURIComponent(ship)}${date ? `&sailing=${date.slice(0, 10)}` : ""}${cabin ? `&cabin=${encodeURIComponent(cabin)}` : ""}`;
