import { test } from "node:test";
import assert from "node:assert/strict";
import { fleetRoster, sheetFor } from "../../lib/iggi/voyage-sheet";

// Run: npx tsx --tsconfig tsconfig.json --test scripts/audit/iggi-voyage-sheets.ts (needs the path aliases, so it lives outside npm test).
// Iggi's voyage sheets (James, 17 Dec 2026): every ship the house files has one, it names her operator, it never
// links out, it carries no dashes, and a port with no house stay says the approved line.
test("every ship in the fleet has a voyage sheet that names her operator", () => {
  const fleet = fleetRoster();
  assert.ok(fleet.length > 50);
  for (const r of fleet) {
    const s = sheetFor(r.slug);
    assert.ok(s, `no sheet for ${r.slug}`);
    assert.ok(s.text.includes(r.operator), `${r.slug}: operator missing`);
    assert.ok(s.text.length <= 12100, `${r.slug}: sheet too long`);
    assert.ok(!/https?:\/\//.test(s.text), `${r.slug}: a link out`);
    assert.ok(!/[\u2013\u2014]/.test(s.text), `${r.slug}: a dash`);
  }
});

test("the page slug the site sends Iggi resolves to the ship, and Timeless Voyages has its own sheet", () => {
  assert.equal(sheetFor("voyage-amangati")?.slug, "amangati");
  assert.equal(sheetFor("voyage-four-seasons-i-anything-else")?.slug, "four-seasons-i");
  const t = sheetFor("timeless-voyages");
  assert.equal(t?.kind, "collection");
  assert.match(t!.text, /Amangati/);
  assert.match(t!.text, /Four Seasons I/);
  assert.equal(sheetFor("no-such-ship"), null);
});

test("Amangati's sheet carries suites, the solo rule, ports and the stays either side", () => {
  const t = sheetFor("amangati", "sailing from Nice in May")!.text;
  for (const re of [/Aman at Sea/, /Deluxe Suite/, /TRAVELLING SOLO/, /Embarks Nice/, /BEFORE \(Nice\): Terre Bianche/, /Custom build itinerary with an advisor/, /SAILINGS AHEAD/, /DESTINATION REFERENCES/]) assert.match(t, re);
});
