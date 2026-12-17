// Voyage checkout pricing (James, 16 Dec 2026: "full payment online"; "show it worked out" for solo travellers).
// Pure and import-free, so the checkout page shows exactly what the server charges: the server recomputes every
// figure from the ship's filed fares and never takes an amount from the browser.

export type SoloRule =
  | { kind: "per-suite" }                    // the fare is for the suite, one guest or two (Four Seasons I)
  | { kind: "fare-pct"; pct: number };       // a solo traveller pays pct × the per person fare (Aliikai: 150%)

export type CabinSheet = {
  type: string;
  /** the filed fare for this sailing: per person (double) or per suite */
  fare: number;
  left: number | null;
  maxAdults: number;
};
/** A port and the house's own stays near it (nights before boarding there, or after landing there). */
export type PortStays = { port: string | null; stays: { name: string; slug: string; km: number }[] };
export type SailingSheet = { date: string; dateTo: string; nights: number | null; itinerary: string; direction: string; cabins: CabinSheet[]; embark: PortStays; disembark: PortStays };
export type ShipSheet = {
  ship: string; name: string; operator: string; currency: "USD";
  basis: "per-person" | "per-suite";
  taxPct: number;          // added on top of the fare where the operator publishes it so (Aliikai 11%)
  taxLabel: string | null;
  solo: SoloRule;
  includes: string[];
  terms: string[];
  addOns: string[];        // only what the operator itself publishes; requested, quoted by the house
  sailings: SailingSheet[];
  /** the operator's deposit rule, when it accepts one; null: paid in full at booking */
  deposit: { pct: number; finalDays: Record<string, number> & { default: number } } | null;
  termsHref: string | null;
};

/** What is paid today and what is due later (James, 17 Dec 2026): the operator's deposit when it accepts one and the
 *  balance date is still ahead (with 3 days' grace), otherwise the full fare. Dates are YYYY-MM-DD. */
export function schedule(sheet: Pick<ShipSheet, "deposit">, cabinType: string, sailingDate: string, total: number, today: string): { payNow: number; balance: number; balanceDue: string | null; kind: "deposit" | "full" } {
  const d = sheet.deposit;
  if (d) {
    const days = d.finalDays[cabinType] ?? d.finalDays.default;
    const due = new Date(Date.parse(`${sailingDate}T12:00:00Z`) - days * 864e5).toISOString().slice(0, 10);
    if (Date.parse(`${due}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`) > 3 * 864e5) {
      const payNow = Math.round(total * d.pct) / 100;
      return { payNow, balance: Math.round((total - payNow) * 100) / 100, balanceDue: due, kind: "deposit" };
    }
  }
  return { payNow: total, balance: 0, balanceDue: null, kind: "full" };
}

export type PriceLine = { label: string; amount: number };
export type Priced = { lines: PriceLine[]; total: number; perGuest: number | null };

const round = (n: number) => Math.round(n * 100) / 100;

/** The full price for one cabin or suite on one sailing, for this many adults. */
export function priceCabin(sheet: Pick<ShipSheet, "basis" | "taxPct" | "taxLabel" | "solo">, cabin: CabinSheet, adults: number): Priced | null {
  if (!(cabin.fare > 0) || adults < 1 || adults > cabin.maxAdults) return null;
  const lines: PriceLine[] = [];
  if (sheet.basis === "per-suite") {
    lines.push({ label: `${cabin.type}, the whole suite`, amount: cabin.fare });
  } else if (adults === 1) {
    const pct = sheet.solo.kind === "fare-pct" ? sheet.solo.pct : 1;
    lines.push({ label: `${cabin.type}, one guest`, amount: cabin.fare });
    if (pct > 1) lines.push({ label: `Single supplement (${Math.round((pct - 1) * 100)}% of the fare)`, amount: round(cabin.fare * (pct - 1)) });
  } else {
    lines.push({ label: `${cabin.type}, ${adults} guests × ${cabin.fare.toLocaleString("en-US")}`, amount: cabin.fare * adults });
  }
  const sub = lines.reduce((a, l) => a + l.amount, 0);
  if (sheet.taxPct > 0) lines.push({ label: sheet.taxLabel ?? `Tax (${sheet.taxPct}%)`, amount: round(sub * sheet.taxPct / 100) });
  const total = round(lines.reduce((a, l) => a + l.amount, 0));
  return { lines, total, perGuest: sheet.basis === "per-suite" ? null : round(total / adults) };
}

/** Minor units (cents) for the payment row. */
export const toMinor = (n: number) => Math.round(n * 100);
