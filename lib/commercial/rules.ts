/**
 * Commercial display rules: the one place that decides whether a sailing or a fare may appear on the site.
 *
 * These are the Polar Crossings 2.0 rules (PC-00R, approved by James, 29 Nov 2026), carried over word for word
 * because both sites read the same Airtable base, "Polar Crossings: Voyage Ledger" (James, 30 Nov 2026: "rates are
 * published the same no matter where we present them"). The source of truth is jpapagno-ux/polarcrossings,
 * lib/commercial.js. Change a rule there and here in the same week, or the two sites will quote differently.
 *
 *  1. A sailing drops off the site 48 hours before it departs (00:00 UTC on its start date). Nothing is deleted
 *     from Airtable: the row stays in the Ledger as history. Cancelled sailings are never listed.
 *  2. A fare is shown only when the departure has been checked with the partner: Status is Open or Limited AND
 *     Last Checked is within FARE_FRESH_DAYS. Everything else shows the date with "Fare on request".
 *  3. A voyage's "From" is the lowest verified departure fare. Failing that, the Ledger voyage row's own From Fare,
 *     only if the row is marked Verified with a Last Reviewed date inside the same window. No fallback to code.
 *  4. Internal Ledger states ("To verify", "Held for client", "Booked") are never shown to the public.
 *  5. schema.org availability is claimed only from a verified status. An unverified sailing carries no Offer.
 *
 * Pure module with no imports, so the tests load it with plain Node.
 */

export const HIDE_HOURS_BEFORE_DEPARTURE = 48;
export const FARE_FRESH_DAYS = 30;
export const ON_REQUEST = "Fare on request";

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

/** Statuses that mean James or the operator has confirmed the sailing is on sale. Only these carry a fare. */
const CONFIRMED = new Set(["Open", "Limited"]);

/** Public words for each Ledger status. Anything not listed reads "Fare on request". */
const PUBLIC_LABEL: Record<string, string> = { Open: "Available", Limited: "Limited cabins", Waitlist: "Waitlist", "Sold out": "Sold out" };

const SCHEMA_AVAILABILITY: Record<string, string> = { Open: "https://schema.org/InStock", Limited: "https://schema.org/LimitedAvailability" };

/** One Departures row, as the Ledger holds it. */
export type LedgerDeparture = {
  code: string | null;
  start: string | null;
  status: string | null;
  fareFrom: number | null;
  promoFare: number | null;
  lastChecked: string | null;
};

/** One Voyages row: the voyage's own published starting fare and how recently it was reviewed. */
export type LedgerVoyage = { ledgerNo: string; fareFrom: number | null; fareNote: string | null; verifiedStatus: string | null; lastReviewed: string | null };

export type PublicDeparture = LedgerDeparture & {
  hideAt: number;
  verified: boolean;
  fare: number | null;
  wasFare: number | null;
  label: string;
  availability: string | null;
  checked: string | null;
};

export type VoyageFare = { fareFrom: number | null; fareChecked: string | null; fareAvailability: string | null; fareNote: string };

/** Parse an Airtable date (YYYY-MM-DD) as midnight UTC; NaN when absent. */
const dayStart = (iso: string | null | undefined) => (iso ? Date.parse(`${String(iso).slice(0, 10)}T00:00:00Z`) : NaN);

/**
 * The moment a departure stops being listed: 48 hours before 00:00 UTC on its start date. The Ledger holds a date
 * with no time, and 00:00 UTC is at or before local midnight at every South American gateway, so this hides early
 * rather than late.
 */
export function hideAt(start: string | null | undefined): number {
  const t = dayStart(start);
  return Number.isFinite(t) ? t - HIDE_HOURS_BEFORE_DEPARTURE * HOUR : NaN;
}

/** Should a sailing with this start date (and status) appear on the public site at all? */
export function isListable(d: { start: string | null; status?: string | null } | null | undefined, now: number = Date.now()): boolean {
  if (!d || !d.start) return false;
  if (/cancel/i.test(d.status || "")) return false;
  const cutoff = hideAt(d.start);
  return Number.isFinite(cutoff) && now < cutoff;
}

/** Was the last partner check recent enough to publish a fare? */
export function isFresh(checked: string | null | undefined, now: number = Date.now()): boolean {
  const t = dayStart(checked);
  return Number.isFinite(t) && now - t <= FARE_FRESH_DAYS * DAY && t <= now + DAY;
}

/** The public face of one departure: whether a fare may show, which fare, and which words go with it. */
export function publicDeparture(d: LedgerDeparture, now: number = Date.now()): PublicDeparture {
  const status = d.status || "";
  const fare = d.promoFare || d.fareFrom || null;
  const verified = CONFIRMED.has(status) && isFresh(d.lastChecked, now) && Boolean(fare);
  return {
    ...d,
    hideAt: hideAt(d.start),
    verified,
    fare: verified ? fare : null,
    wasFare: verified && d.promoFare && d.fareFrom && d.fareFrom > d.promoFare ? d.fareFrom : null,
    // Waitlist and Sold out show as they are (they carry no price, so cannot overclaim); a stale Open row does not.
    label: verified || !CONFIRMED.has(status) ? (PUBLIC_LABEL[status] || ON_REQUEST) : ON_REQUEST,
    availability: verified ? SCHEMA_AVAILABILITY[status] ?? null : null,
    checked: verified ? d.lastChecked : null,
  };
}

/** Listable departures only, in date order, each with its public face. */
export function publicDepartures(rows: LedgerDeparture[] = [], now: number = Date.now()): PublicDeparture[] {
  return rows
    .filter((d) => isListable(d, now))
    .map((d) => publicDeparture(d, now))
    .sort((a, b) => ((a.start ?? "") < (b.start ?? "") ? -1 : 1));
}

/** A voyage's publishable "From" fare, or null for "Fare on request". */
export function voyageFare(voyage: LedgerVoyage | null | undefined, departures: LedgerDeparture[] = [], now: number = Date.now()): VoyageFare {
  const verified = publicDepartures(departures, now).filter((d) => d.verified);
  if (verified.length) {
    const best = verified.reduce((a, b) => ((b.fare ?? Infinity) < (a.fare ?? Infinity) ? b : a));
    return { fareFrom: best.fare, fareChecked: best.checked, fareAvailability: best.availability, fareNote: "Lowest confirmed departure fare, per person" };
  }
  if (voyage && voyage.verifiedStatus === "Verified" && isFresh(voyage.lastReviewed, now) && voyage.fareFrom) {
    return { fareFrom: voyage.fareFrom, fareChecked: voyage.lastReviewed, fareAvailability: null, fareNote: voyage.fareNote || "Published starting fare, per person" };
  }
  return { fareFrom: null, fareChecked: null, fareAvailability: null, fareNote: ON_REQUEST };
}
