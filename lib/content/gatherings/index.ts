import DATA from "./residences.json";
import { stayBySlug, type StayData } from "@/lib/content/stays";

// Volume III, Gatherings (James, 9 Dec 2026: "build all for best display using the same style of current design for
// gathering layout ... differentiate the offer ... same flow style as stays ... keep pathways here as well").
// Each residence is a house for a family or a group of friends, inside a resort or reserve the Ledger already files.
// Its page is the locked stay template (components/journal/JournalStayPage.tsx, gathering mode), with the offer told for
// a group: where everyone sleeps, the team that looks after you, the six-part Gathering Formula, experiences by age, and
// the price for the whole house where the brand prints one. Words are James's approved Gatherings lines
// (scripts/gatherings/import-residences.py); the Wild Pathway, map pin and Ledger ID come from the parent stay.

export type GatheringRoom = { name: string; count?: string; bedrooms?: string; sleeps?: string; inside: string; fit?: string; whole?: boolean };
export type GatheringExperience = { name: string; category: string | null; ages: string[]; seasons: string[]; description: string | null; image: { url: string; alt: string; ai?: boolean } | null };
export type Gathering = {
  slug: string; entry: string; name: string; place: string | null; country: string | null; countrySlug: string | null; regionSlug: string | null;
  parent: string | null; ledgerId: string | null; status: string | null; setting: string | null;
  sleeps: number | null; bedrooms: string | null; units: number | null;
  line: string | null; verdict: string[]; bestFor: string | null; notFor: string | null;
  kids: { program: string | null; ages: string | null }; water: string | null; seasons: string[]; bestSeason: string | null; airport: string | null;
  coords: { lat: number; lng: number } | null; partner: string | null; vip: string | null;
  formula: { test: string; note: string; pass: boolean }[]; fieldNotes: string[];
  rooms: GatheringRoom[]; experiences: GatheringExperience[]; faqs: { q: string; a: string }[]; images: { url: string; alt: string }[];
  booking: { plan?: string; wholeHouse?: string; minStay?: string; checkIn?: string; checkOut?: string; children?: string; rateBasis?: string; included?: string[]; excluded?: string[]; checked?: string } | null;
  rateFrom: number | null; rateUnit: string | null;
  film: { provider: string; id: string; title: string | null; credit: string | null } | null;
  credit: string | null; seoTitle: string | null; metaDescription: string | null;
};

export const GATHERINGS: Gathering[] = (DATA as unknown as { residences: Gathering[] }).residences;
export const gatheringBySlug = (slug: string) => GATHERINGS.find((g) => g.slug === slug);
export const gatheringPath = (g: Pick<Gathering, "slug">) => `/gatherings/${g.slug}`;
/** The stay a residence belongs to, for its Wild Pathway (a residence page's own slug is not a stay's). */
export const pathwaySlugOf = (slug: string) => gatheringBySlug(slug)?.parent ?? slug;

/** How many a house sleeps, in one line for cards and the at-a-glance grid. */
export function sleepsLine(g: Gathering): string | null {
  const whole = g.rooms.find((r) => r.whole);
  if (whole?.sleeps) return `Sleeps ${whole.sleeps}`;
  if (g.sleeps) return `Sleeps ${g.sleeps}`;
  return null;
}

/** Who looks after the house, read from what is included: chef, butler, nanny, guide and vehicle. Only what is filed. */
export function teamOf(g: Gathering): string[] {
  const text = [...(g.booking?.included ?? []), ...g.formula.map((f) => f.note), g.kids.program ?? "", g.line ?? ""].join(" · ").toLowerCase();
  const team: [RegExp, string][] = [[/\bchefs?\b/, "Private chef"], [/\bbutler/, "Butler"], [/\bnann(y|ies)\b|babysit/, "Nanny or babysitting"], [/\b(private |own )?guide\b|\branger\b/, "Private guide"], [/\b(4x4|vehicle|land cruiser)\b/, "Private vehicle"], [/\bpersonal assistant\b|\bhost\b/, "Personal host"], [/\bhousekeeping\b/, "Housekeeping"]];
  return team.filter(([re]) => re.test(text)).map(([, label]) => label);
}

/** A residence as a Stay record for the locked template: the parent stay's place, pathway, airport, months and Ledger ID,
 *  with the residence's own words and photographs. Nothing is invented; an empty field stays empty. */
export function gatheringRecord(g: Gathering): StayData {
  const p = g.parent ? stayBySlug(g.parent) : undefined;
  const photos = g.images.length ? g.images.map((i) => i.url) : [p?.hero, ...(p?.gallery ?? [])].filter((x): x is string => !!x);
  const why = g.formula.filter((f) => f.pass && f.note).map((f) => ({ title: f.test, body: f.note }));
  return {
    slug: g.slug, name: g.name, ledgerId: g.ledgerId, country: g.country, countrySlug: g.countrySlug, regionSlug: g.regionSlug, misfiled: null,
    category: "private_house", tagline: g.line, quote: g.verdict.join(" ") || null, hero: photos[0] ?? null, gallery: photos.slice(1),
    bestMonths: g.bestSeason ?? (g.seasons.length ? g.seasons.join(", ") : p?.bestMonths ?? null), bestMonthsNote: null,
    bestFor: p?.bestFor ?? [], status: g.status ?? p?.status ?? null, statusDate: null,
    coords: g.coords ?? p?.coords ?? null, airport: g.airport ?? p?.airport ?? null, airportDirections: null, founderNote: null,
    rooms: { paras: g.bedrooms ? [g.bedrooms] : [], items: [] },
    experiences: { paras: [], items: g.experiences.map((e) => e.name) },
    features: { paras: [], items: [...teamOf(g), ...(g.water ? [g.water] : [])] },
    onlyHere: g.fieldNotes.slice(0, 2), why,
    facts: { ...(g.bestFor ? { who_its_for: g.bestFor } : {}) },
    faqs: g.faqs, reviewed: true, reserveChild: false, parentSlug: g.parent, engine: null,
    pathway: p?.pathway, volumes: ["gatherings"], placeSlug: null,
  };
}
