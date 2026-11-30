// The shared commercial rules (lib/commercial/rules.ts), the same as polarcrossings.com (PC-00R, 29 Nov 2026), and
// how they apply to the polar voyages this site files (lib/content/polar/commercial.ts; James, 30 Nov 2026).
// Fixture rows mirror real Voyage Ledger Departures rows read on 30 Nov 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { hideAt, isListable, publicDeparture, publicDepartures, voyageFare, type LedgerDeparture } from "../lib/commercial/rules.ts";
import { EMPTY_LEDGER, LEDGER_NO, commercialFor, departureCode, type Ledger } from "../lib/content/polar/commercial.ts";

const NOW = Date.parse("2026-11-30T17:00:00Z");
const H = 3600 * 1000;
const row = (x: Partial<LedgerDeparture>): LedgerDeparture => ({ code: null, start: null, status: null, fareFrom: null, promoFare: null, lastChecked: null, ...x });

const departed = row({ code: "PCS-A21-CLA-261120-ME", start: "2026-11-20", fareFrom: 15995, status: "To verify", lastChecked: "2026-09-19" });
const toVerify = row({ code: "PCS-A21-CLA-270114-ME", start: "2027-01-14", fareFrom: 18995, status: "To verify", lastChecked: "2026-09-19" });
const blank = row({ code: "PCS-A21-POL-270213-ME", start: "2027-02-13", fareFrom: 24995, status: null, lastChecked: "2026-10-05" });

test("PC2 parity: sailed departures are never listed", () => {
  assert.equal(isListable(departed, NOW), false);
});

test("PC2 parity: a sailing drops off exactly 48 hours before 00:00 UTC on its start date", () => {
  const d = { start: "2026-12-15", status: "Open" };
  const cutoff = Date.parse("2026-12-13T00:00:00Z");
  assert.equal(hideAt(d.start), cutoff);
  assert.equal(isListable(d, cutoff - 1), true);
  assert.equal(isListable(d, cutoff), false);
  assert.equal(isListable(d, cutoff + 47 * H), false);
});

test("PC2 parity: cancelled sailings are never listed", () => {
  assert.equal(isListable({ start: "2027-06-01", status: "Cancelled" }, NOW), false);
});

test("PC2 parity: To verify and blank statuses show no fare and no internal wording", () => {
  for (const d of [toVerify, blank]) {
    const p = publicDeparture(d, NOW);
    assert.equal(p.verified, false);
    assert.equal(p.fare, null);
    assert.equal(p.label, "Fare on request");
    assert.equal(p.availability, null);
  }
});

test("PC2 parity: Open with a fresh check shows the fare; the same row gone stale does not", () => {
  const open = row({ start: "2027-01-19", fareFrom: 18995, status: "Open", lastChecked: "2026-11-25" });
  const p = publicDeparture(open, NOW);
  assert.equal(p.fare, 18995);
  assert.equal(p.label, "Available");
  assert.equal(p.availability, "https://schema.org/InStock");
  const stale = publicDeparture({ ...open, lastChecked: "2026-10-01" }, NOW);
  assert.equal(stale.fare, null);
  assert.equal(stale.label, "Fare on request");
});

test("PC2 parity: a promotional fare wins and the brochure fare is the was-fare", () => {
  const p = publicDeparture(row({ start: "2027-11-16", fareFrom: 37490, promoFare: 35681, status: "Limited", lastChecked: "2026-11-28" }), NOW);
  assert.equal(p.fare, 35681);
  assert.equal(p.wasFare, 37490);
  assert.equal(p.label, "Limited cabins");
});

test("PC2 parity: the voyage From is the lowest verified departure, else a verified voyage row, else on request", () => {
  const a = row({ start: "2027-01-19", fareFrom: 18995, status: "Open", lastChecked: "2026-11-25" });
  const b = row({ start: "2027-02-20", fareFrom: 15995, status: "Limited", lastChecked: "2026-11-25" });
  assert.equal(voyageFare(null, [a, b, toVerify], NOW).fareFrom, 15995);
  const v = { ledgerNo: "PCS-A21-CLA", fareFrom: 13795, fareNote: null, verifiedStatus: "Verified", lastReviewed: "2026-11-20" };
  assert.equal(voyageFare(v, [toVerify], NOW).fareFrom, 13795);
  assert.equal(voyageFare({ ...v, verifiedStatus: "To verify" }, [toVerify], NOW).fareFrom, null);
  assert.equal(voyageFare({ ...v, lastReviewed: "2026-10-05" }, [toVerify], NOW).fareNote, "Fare on request");
  assert.deepEqual(publicDepartures([departed, toVerify], NOW).map((d) => d.code), ["PCS-A21-CLA-270114-ME"]);
});

// The polar voyages as this site files them.
const dir = new URL("../lib/content/polar/voyages/", import.meta.url);
type Raw = { slug: string; sailings: { date: string; ship: string; prices: Record<string, number>; status: string | null }[]; departures: { prices: Record<string, number>; priceText: string | null }[]; fromByShip: Record<string, number> };
const FILES: Raw[] = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")));
const classic = FILES.find((v) => v.slug === "classic-antarctica-air-cruise")!;

test("every filed polar voyage has a Ledger number, so none can fall outside the rules", () => {
  for (const v of FILES) assert.ok(LEDGER_NO[v.slug], v.slug);
});

test("departure codes match the code Airtable builds", () => {
  assert.equal(departureCode("classic-antarctica-air-cruise", "2027-01-14", "magellan-explorer"), "PCS-A21-CLA-270114-ME");
  assert.equal(departureCode("polar-circle-air-cruise", "2027-02-05", "magellan-discoverer"), "PCS-A21-POL-270205-MD");
  assert.equal(departureCode("classic-antarctica-air-cruise", "2027-01-14", "unknown-ship"), null);
});

test("with no Ledger, no filed fare reaches the page: every price, from and season announcement is empty", () => {
  for (const v of FILES) {
    const c = commercialFor(v, EMPTY_LEDGER, NOW);
    assert.deepEqual(c.fromByShip, {}, v.slug);
    assert.equal(c.fare.fareFrom, null, v.slug);
    assert.equal(c.offers.length, 0, v.slug);
    for (const s of c.sailings) assert.deepEqual(s.prices, {}, `${v.slug} ${s.date}`);
    for (const g of c.departures) { assert.deepEqual(g.prices, {}, v.slug); assert.equal(g.priceText, null, v.slug); }
  }
});

test("the curated selection is kept: no sailing is added, only those inside 48 hours leave", () => {
  for (const v of FILES) {
    const c = commercialFor(v, EMPTY_LEDGER, NOW);
    const expected = v.sailings.filter((s) => NOW < Date.parse(`${s.date}T00:00:00Z`) - 48 * H).map((s) => s.date + s.ship);
    assert.deepEqual(c.sailings.map((s) => s.date + s.ship), expected, v.slug);
  }
  const justBefore = Date.parse("2027-01-12T00:00:00Z") - 1;
  const on = commercialFor(classic, EMPTY_LEDGER, justBefore).sailings.some((s) => s.date === "2027-01-14");
  const off = commercialFor(classic, EMPTY_LEDGER, justBefore + 1).sailings.some((s) => s.date === "2027-01-14");
  assert.equal(on, true);
  assert.equal(off, false);
});

test("a verified Ledger row prices its own sailing, sets the ship's from and builds an Offer; To verify rows do not", () => {
  const ledger: Ledger = {
    departures: new Map([
      ["PCS-A21-CLA-270114-ME", row({ code: "PCS-A21-CLA-270114-ME", start: "2027-01-14", fareFrom: 18995, status: "Open", lastChecked: "2026-11-29" })],
      ["PCS-A21-CLA-270119-ME", row({ code: "PCS-A21-CLA-270119-ME", start: "2027-01-19", fareFrom: 18995, status: "To verify", lastChecked: "2026-09-19" })],
    ]),
    voyages: new Map(),
  };
  const c = commercialFor(classic, ledger, NOW);
  const s14 = c.sailings.find((s) => s.date === "2027-01-14")!;
  const s19 = c.sailings.find((s) => s.date === "2027-01-19")!;
  assert.deepEqual(s14.prices, { From: 18995 });
  assert.equal(s14.status, "Available");
  assert.deepEqual(s19.prices, {});
  assert.equal(s19.status, null, "an internal To verify state is never printed");
  assert.deepEqual(c.fromByShip, { "magellan-explorer": 18995 });
  assert.equal(c.fare.fareFrom, 18995);
  assert.deepEqual(c.offers, [{ ship: "magellan-explorer", date: "2027-01-14", price: 18995, availability: "https://schema.org/InStock" }]);
});

test("a Ledger cancellation hides the filed sailing; a filed Sold out stays (it sells nothing)", () => {
  const ledger: Ledger = { departures: new Map([["PCS-A21-CLA-270114-ME", row({ code: "PCS-A21-CLA-270114-ME", start: "2027-01-14", status: "Cancelled" })]]), voyages: new Map() };
  const c = commercialFor(classic, ledger, NOW);
  assert.equal(c.sailings.some((s) => s.date === "2027-01-14" && s.ship === "magellan-explorer"), false);
  assert.equal(c.sailings.find((s) => s.date === "2027-01-06")?.status, "Sold out");
});
