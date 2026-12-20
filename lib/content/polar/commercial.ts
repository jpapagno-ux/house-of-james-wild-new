import { ON_REQUEST, isListable, publicDeparture, voyageFare, type LedgerDeparture, type LedgerVoyage, type VoyageFare } from "../../commercial/rules.ts";

// The shared commercial rules (lib/commercial/rules.ts) applied to the polar voyages this site files.
//
// James, 30 Nov 2026: the James Wild & Co site shows a few cruises, not the whole Voyage Ledger, so the selection
// stays exactly as filed in lib/content/polar/voyages. Nothing here adds a sailing. What changes:
//   - a filed sailing leaves the site 48 hours before it departs;
//   - a fare shows only from the Ledger, and only when that departure is verified (Status Open or Limited, Last
//     Checked inside 30 days). The fares typed into the voyage files are never shown;
//   - month groups and season announcements carry no Ledger row, so they read "Fare on request";
//   - schema.org Offers are built only from verified Ledger fares.
// Pure module: the tests load it with plain Node.

/** Each filed voyage's Ledger number (Airtable Voyages, "Ledger No"). A voyage not listed here never shows a fare. */
export const LEDGER_NO: Record<string, string> = {
  "polar-circle-air-cruise": "PCS-A21-POL",
  "classic-antarctica-air-cruise": "PCS-A21-CLA",
  "antarctica-express-air-cruise": "PCS-A21-EXP",
  "antarctica-south-georgia-air-cruise": "PCS-A21-ASG",
  "magellan-discoverer-inaugural-air-cruise": "PCS-A21-INA",
  "falklands-south-georgia-antarctica": "PCS-A21-FGA",
  "falklands-south-georgia": "PCS-A21-FSG",
  "falkland-islands": "PCS-A21-FAL",
  "patagonia-chilean-fjords": "PCS-A21-PAT",
  // HX's "Antarctic Circle" row in the Ledger (hx-antarctic-circle). Same voyage by name and operator; James to confirm.
  "hx-antarctic-circle-expedition": "PCS-HX-ACR",
};

/** Ship slug to the Ledger's Ship Code (Airtable Ships, read 30 Nov 2026). */
export const SHIP_CODE: Record<string, string> = {
  "magellan-explorer": "ME",
  "magellan-discoverer": "MD",
  "ms-roald-amundsen": "RA",
  "ms-fridtjof-nansen": "FN",
};

/** The Departure Code Airtable builds: ledger number + start date as YYMMDD + ship code (PCS-A21-CLA-270114-ME). */
export const departureCode = (slug: string, date: string, ship: string): string | null => {
  const no = LEDGER_NO[slug], code = SHIP_CODE[ship];
  return no && code && /^\d{4}-\d{2}-\d{2}/.test(date) ? `${no}-${date.slice(2, 10).replace(/-/g, "")}-${code}` : null;
};

/** What the site needs from the Ledger: Departures by Departure Code, Voyages by Ledger No. */
export type Ledger = { departures: Map<string, LedgerDeparture>; voyages: Map<string, LedgerVoyage> };
export const EMPTY_LEDGER: Ledger = { departures: new Map(), voyages: new Map() };

type Sailing = { date: string; dateTo?: string | null; ship: string; prices: Record<string, number>; status: string | null };
type MonthGroup = { prices: Record<string, number>; priceText: string | null };
type Raw = { slug: string; sailings: Sailing[]; departures: MonthGroup[]; fromByShip: Record<string, number> };

/** The filed sailing's own status, kept only where it claims nothing that sells (sold out, waitlist). */
const keepFiled = (s: string | null) => (s && /sold|full|waitlist/i.test(s) ? s : null);

export type Commercial = {
  /** Listable sailings only; prices are verified Ledger fares or empty. */
  sailings: Sailing[];
  /** Per ship, the lowest verified fare among this voyage's listed sailings. */
  fromByShip: Record<string, number>;
  /** The voyage's publishable "From" and its note (rule 3). */
  fare: VoyageFare;
  /** schema.org Offers: one per verified listed sailing, never for an unverified one. */
  offers: { ship: string; date: string; price: number; availability: string | null }[];
};

/**
 * The commercial face of one filed voyage at `now`. With an empty Ledger (no token, or Airtable down) every fare
 * reads "Fare on request": the site fails closed, never back to the filed fares.
 */
export function commercialFor<T extends Raw>(v: T, ledger: Ledger, now: number): Commercial & { departures: T["departures"] } {
  const listed: Sailing[] = [];
  const ledgerRows: LedgerDeparture[] = [];
  const offers: Commercial["offers"] = [];
  const fromByShip: Record<string, number> = {};
  for (const s of v.sailings) {
    const code = departureCode(v.slug, s.date, s.ship);
    const row = code ? ledger.departures.get(code) : undefined;
    // The 48-hour rule runs on the filed date; a Ledger row can also cancel it.
    if (!isListable({ start: s.date, status: row?.status ?? null }, now)) continue;
    if (!row) { listed.push({ ...s, prices: {}, status: keepFiled(s.status) }); continue; }
    ledgerRows.push(row);
    const pub = publicDeparture(row, now);
    const status = pub.label !== ON_REQUEST ? pub.label : keepFiled(s.status);
    if (pub.verified && pub.fare) {
      listed.push({ ...s, prices: { From: pub.fare }, status });
      fromByShip[s.ship] = Math.min(fromByShip[s.ship] ?? Infinity, pub.fare);
      offers.push({ ship: s.ship, date: s.date, price: pub.fare, availability: pub.availability });
    } else listed.push({ ...s, prices: {}, status });
  }
  const no = LEDGER_NO[v.slug];
  const fare = voyageFare(no ? ledger.voyages.get(no) : null, ledgerRows, now);
  // Month groups and season announcements have no Ledger row, so they carry no fare.
  const departures = v.departures.map((g) => ({ ...g, prices: {}, priceText: null })) as T["departures"];
  return { sailings: listed, fromByShip, fare, offers, departures };
}
