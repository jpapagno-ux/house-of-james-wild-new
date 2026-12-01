import { test } from "node:test";
import assert from "node:assert/strict";
import { suitedTo } from "../lib/ledger/travel-types.ts";

test("travel types come from the record's words", () => {
  assert.deepEqual(suitedTo("Family chalets, kid-friendly game drives and a pool", []).slice(0, 2), ["Families & generations", "Big Five safari"]);
  assert.deepEqual(suitedTo("", []), []);
  assert.ok(suitedTo("Exclusive-use villa for groups of ten").includes("Private groups (exclusive use)"));
  assert.equal(suitedTo("wine wine wine spa", ["family"])[0], "Families & generations");
});

test("a place's own name never earns a type (Galapagos Safari Camp is not a Big Five safari)", () => {
  const t = suitedTo("Galapagos Safari Camp suits families. Nine Safari Tents and two Family Safari Tents. Day boats from Galapagos Safari Camp.", [], 4, "Galapagos Safari Camp");
  assert.ok(!t.includes("Big Five safari"));
  assert.ok(t.includes("Families & generations"));
});

test("outside Africa a safari is an outing, not the Big Five (Awasi Patagonia's puma safaris)", () => {
  const text = "Glacier expeditions and puma safaris, with a Puma Spotting Safari from the lodge.";
  assert.ok(!suitedTo(text, [], 4, "Awasi Patagonia", "south-america").includes("Big Five safari"));
  assert.ok(suitedTo(text, [], 4, "Awasi Patagonia", "africa").includes("Big Five safari"));
  assert.ok(suitedTo("Game drives for the Big Five", [], 4, undefined, "asia").includes("Big Five safari"));
});
