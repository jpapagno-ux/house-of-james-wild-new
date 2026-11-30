import "server-only";
import type { LedgerDeparture, LedgerVoyage } from "@/lib/commercial/rules";
import { EMPTY_LEDGER, type Ledger } from "./commercial";

// Reads the shared Voyage Ledger (Airtable base "Polar Crossings: Voyage Ledger") for the polar pages: Departures
// and Voyages only, read-only. The schema is shared with polarcrossings.com, so fields are read by name and nothing
// here writes, renames or adds a field.
//
// Environment (Vercel, house-of-james-wild-new):
//   VOYAGE_LEDGER_TOKEN    James Wild & Co's own read-only token for the Ledger ("JWC: James Wild & Co Website (read)",
//                          created 22 Nov 2026 as "polar Crossings Website"). Never the PC2 token. Never commit it.
//   VOYAGE_LEDGER_BASE_ID  optional; defaults to the Ledger base.
// With no token, or when Airtable is down, the Ledger reads empty and every polar fare shows "Fare on request".

const BASE = process.env.VOYAGE_LEDGER_BASE_ID || "appJw4szEBFc9Uyf2";
const API = "https://api.airtable.com/v0";
/** The polar pages and this read refresh hourly, as polarcrossings.com does. */
export const LEDGER_REVALIDATE = 3600;

type Row = Record<string, unknown>;
const text = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null);
/** A single select arrives as its name; a lookup or anything else is refused rather than guessed. */
const select = (v: unknown): string | null => text(v);

async function table(name: string, fields: string[]): Promise<Row[] | null> {
  const token = process.env.VOYAGE_LEDGER_TOKEN;
  if (!token) return null;
  const out: Row[] = [];
  let offset: string | undefined;
  try {
    do {
      const url = new URL(`${API}/${BASE}/${encodeURIComponent(name)}`);
      url.searchParams.set("pageSize", "100");
      for (const f of fields) url.searchParams.append("fields[]", f);
      if (offset) url.searchParams.set("offset", offset);
      const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: LEDGER_REVALIDATE, tags: [`ledger:${name}`] } });
      if (!res.ok) throw new Error(`${name}: ${res.status}`);
      const json = (await res.json()) as { records: { fields: Row }[]; offset?: string };
      out.push(...json.records.map((r) => r.fields));
      offset = json.offset;
    } while (offset);
    return out;
  } catch (err) {
    console.warn("[voyage-ledger] unavailable, every polar fare reads Fare on request:", (err as Error).message);
    return null;
  }
}

/** The Ledger as the polar pages read it, or an empty Ledger (all fares on request) when it cannot be read. */
export async function readLedger(): Promise<Ledger> {
  const [deps, voys] = await Promise.all([
    table("Departures", ["Departure Code", "Start Date", "Status", "Fare From USD", "Promo Fare USD", "Last Checked"]),
    table("Voyages", ["Ledger No", "From Fare USD", "Fare Note", "Verified Status", "Last Reviewed"]),
  ]);
  if (!deps && !voys) return EMPTY_LEDGER;
  const departures = new Map<string, LedgerDeparture>();
  for (const r of deps ?? []) {
    const code = text(r["Departure Code"]);
    if (!code) continue;
    departures.set(code, { code, start: text(r["Start Date"]), status: select(r.Status), fareFrom: num(r["Fare From USD"]), promoFare: num(r["Promo Fare USD"]), lastChecked: text(r["Last Checked"]) });
  }
  const voyages = new Map<string, LedgerVoyage>();
  for (const r of voys ?? []) {
    const ledgerNo = text(r["Ledger No"]);
    if (!ledgerNo) continue;
    voyages.set(ledgerNo, { ledgerNo, fareFrom: num(r["From Fare USD"]), fareNote: text(r["Fare Note"]), verifiedStatus: select(r["Verified Status"]), lastReviewed: text(r["Last Reviewed"]) });
  }
  return { departures, voyages };
}
