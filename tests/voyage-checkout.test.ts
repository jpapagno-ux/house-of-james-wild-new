import { test } from "node:test";
import assert from "node:assert/strict";
import { priceCabin, toMinor } from "../lib/voyages/checkout-price.ts";

// Voyage checkout pricing (James, 16 Dec 2026): the server charges exactly these figures.
const aliikai = { basis: "per-person" as const, taxPct: 11, taxLabel: "Tax (11%)", solo: { kind: "fare-pct" as const, pct: 1.5 } };
const fsy = { basis: "per-suite" as const, taxPct: 0, taxLabel: null, solo: { kind: "per-suite" as const } };

test("per person, two guests, tax on top", () => {
  const p = priceCabin(aliikai, { type: "Ocean View", fare: 7650, left: null, maxAdults: 2 }, 2)!;
  assert.equal(p.total, 16983);
  assert.equal(toMinor(p.total), 1698300);
});
test("solo pays the operator's single rate, then tax", () => {
  const p = priceCabin(aliikai, { type: "Ocean View", fare: 7650, left: null, maxAdults: 2 }, 1)!;
  assert.deepEqual(p.lines.map((l) => l.amount), [7650, 3825, 1262.25]);
  assert.equal(p.total, 12737.25);
});
test("per suite: one or two guests pay the suite fare", () => {
  const c = { type: "Seaview Suite", fare: 21100, left: 5, maxAdults: 2 };
  assert.equal(priceCabin(fsy, c, 1)!.total, 21100);
  assert.equal(priceCabin(fsy, c, 2)!.total, 21100);
});
test("no price beyond the cabin's adults, or with no fare", () => {
  assert.equal(priceCabin(fsy, { type: "Seaview Suite", fare: 21100, left: 5, maxAdults: 2 }, 3), null);
  assert.equal(priceCabin(aliikai, { type: "X", fare: 0, left: null, maxAdults: 2 }, 2), null);
});
