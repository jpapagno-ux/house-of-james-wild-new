// Ledger status → which mark a record may wear.
//
// A stamp is a claim James signs, so it is read ONLY from the record's
// `house_status` (+ `house_status_date`), which a person sets in the Base44
// Ledger after the visit or review happened. The site never infers a status,
// never upgrades one, and prints nothing for "unclassified".
//
//   founder_returned  → "Founder favorite"      (★ founder favourite ★)       round, oxblood
//   founder_visited   → prints "Founder vetted" (★ in person ★)     round, oxblood
//   founder_vetted    → prints "Founder vetted" (★ & approved ★)    round, oxblood
// Stayed is simply vetted (James, 1 Dec 2026: "removed the stayed mark and keep as vetted site wide"): no mark, stamp,
// seal or status line says "stayed". The stamp kinds keep their internal names; only the printed words changed.
//   house_approved    → no stamp; a quiet line in the Ledger strip: "House approved"
//   partner_verified  → no stamp; a quiet line: "Partner verified"
//   unclassified      → no stamp; the stay page prints "House vetted"
//
// Separate, independent marks (each from its own Ledger fact, never from status):
//   host met in person          → HostMark on the host's portrait
//   a verified stay-longer offer → OfferStamp ("Time Rewarded")
//   a place on James's list, not yet vetted → HorizonStamp (never on a Ledger record)
//   an Overland route           → OverlandStamp (field tested + year, or designed by)

// Founder vetted without a stay (James, 2 Nov 2026): NIHI Rote opened in 2026 and he has not been
// yet, but he vetted it for the Ledger ("both are a surfer's dream spot"). The record keeps
// house_status founder_vetted; the site never prints an in-person claim for these slugs.
export const VETTED_UNVISITED = new Set<string>(["nihi-rote",
  // Thailand (James, 2 Nov 2026): "they are all vetted and I'm visiting soon". Vetted only, no visit or stay
  // claim, until he has been; then the record's house_status changes and the slug comes off this list.
  "six-senses-yao-noi", "six-senses-samui", "rayavadee", "kamalaya-koh-samui", "banyan-tree-krabi",
  "anantara-hua-hin", "anantara-golden-triangle-chiang-rai", "anantara-chiang-mai-resort", "anantara-bophut-koh-samui-resort",
  "amanpuri", "rosewood-phuket", "four-seasons-tented-camp-golden-triangle", "keemala", "the-sarojin",
  // French Polynesia (James, 2 Nov 2026): every Pearl Resorts property, The Brando and Hanakee are founder vetted;
  // he has not said he stayed at any of them, so no in-person claim. (Vahine was inspected in 2025 and keeps the
  // ordinary vetted wording; Le Taha'a is a founder favourite, below.)
  "pearl-resort-le-bora-bora", "pearl-resort-le-tikehau", "pearl-resort-le-tahiti", "pearl-resort-le-nuku-hiva",
  "the-brando-tetiaroa", "hanakee-lodge-hiva-oa"]);

// Founder favourite without a stay claim (James, 2 Nov 2026): Le Taha'a is his favourite in French Polynesia and
// founder vetted, but he has not said he stayed there. The record keeps house_status founder_vetted; the site prints
// the favourite stamp and "Founder favourite, vetted", never "stayed".
// Nay Palad Hideaway (James, 2 Nov 2026): his favourite in the Philippines and founder vetted, the only founder
// mark there; not stayed, so no stay line and no verdict.
// Le Toiny (James, 24 Dec 2026): his favourite on St Barths; no stay claim.
export const FAVOURITE_VETTED = new Set<string>(["le-tahaa", "nay-palad-hideaway", "le-toiny"]);

export type HouseStatus =
  | "unclassified"
  | "founder_visited"
  | "founder_returned"
  | "founder_vetted"
  | "house_approved"
  | "partner_verified";

export type LedgerStampKind =
  | "Founder favorite"
  | "Field verified"
  | "Founder inspected"
  | "Host met"
  | "Under observation"
  | "Gathering verified";

export function stampForStatus(status?: HouseStatus | null, slug?: string): LedgerStampKind | null {
  if (slug && FAVOURITE_VETTED.has(slug) && status === "founder_vetted") return "Founder favorite";
  if (slug && VETTED_UNVISITED.has(slug)) return null;
  switch (status) {
    case "founder_returned":
      return "Founder favorite";
    case "founder_visited":
      return "Field verified";
    case "founder_vetted":
      return "Founder inspected";
    default:
      return null;
  }
}

// The plain-words line shown beside every record (and used in alt text and
// schema descriptions), e.g. "Founder vetted · 2026".
export function statusLine(status?: HouseStatus | null, date?: string | null, slug?: string): string | null {
  const year = date ? date.slice(0, 4) : "";
  const withYear = (s: string) => (year ? `${s} · ${year}` : s);
  if (slug && FAVOURITE_VETTED.has(slug) && status === "founder_vetted") return withYear("Founder favourite, vetted");
  if (slug && VETTED_UNVISITED.has(slug) && status === "founder_vetted") return withYear("Founder vetted");
  switch (status) {
    case "founder_returned":
      return withYear("Founder favorite");
    case "founder_visited":
      return withYear("Founder vetted");
    case "founder_vetted":
      return withYear("Founder vetted");
    case "house_approved":
      return "House approved";
    case "partner_verified":
      return "Partner verified";
    default:
      return null;
  }
}

/** The founder's testimony for a record, from house_status only. Null when he hasn't been. */
export function founderProof(name: string, status?: HouseStatus | null, date?: string | null, slug?: string): string | null {
  const year = date ? date.slice(0, 4) : "";
  if (slug && FAVOURITE_VETTED.has(slug) && status === "founder_vetted") return `${name} is a founder favourite: James vetted it for the Ledger${year ? ` in ${year}` : ""}.`;
  if (slug && VETTED_UNVISITED.has(slug) && status === "founder_vetted") return `James vetted ${name} for the Ledger${year ? ` in ${year}` : ""}. He has not stayed there yet, and says so.`;
  switch (status) {
    case "founder_returned":
      return `${name} is a founder favourite: James vetted it in person${year ? ` in ${year}` : ""}.`;
    case "founder_visited":
      return `James vetted ${name} in person${year ? ` in ${year}` : ""} and approved it for the Ledger.`;
    case "founder_vetted":
      return `James vetted ${name} in person${year ? ` in ${year}` : ""} and approved it for the Ledger.`;
    default:
      return null;
  }
}

// The vetting line every stay page prints (James, 1 Dec 2026: "update to founder vetted and update these so travelers
// are in the know"; "use house vetted if I do not classify as founder vetted and founder favorite"). Three plain
// labels: Founder favorite, Founder vetted, House vetted. A founder label still comes only from a status James has
// set or stated; every other filed stay is House vetted, with no need to mark each one.
// Held from any vetting label until James marks it (28 Nov 2026): JOALI BEING.
export const VETTING_HELD = new Set<string>([]); // JOALI BEING released to House vetted (James, 1 Dec 2026: "Yes house vetted")
// A founder status James has stated that the library record does not hold yet (the label only; set the record's
// house_status in the Ledger and take the slug off this list). Londolozi (James, 1 Dec 2026): "I visited all
// Londolozi ... each vetted and approved".
// Singita (James: "Singita properties are founder-vetted"; fourteen years with them, lodges stayed at since 2012): the
// lodges the library still holds as unclassified. Singita Elela is not on the list: it has not opened.
export const STATED_STATUS: Record<string, HouseStatus> = {
  "londolozi-reserve": "founder_vetted",
  // Singita Ebony Lodge is a founder favourite, with Sasakwa and Faru Faru (James, 2 Dec 2026).
  "singita-ebony": "founder_returned",
  ...Object.fromEntries(["singita-castleton", "singita-ebony-villa", "singita-explore", "singita-katanza-house", "singita-kilima", "singita-kwitonda", "singita-lebombo", "singita-lebombo-villa", "singita-malilangwe-house", "singita-mara-river", "singita-milele", "singita-pamushana", "singita-serengeti-house", "singita-sweni"].map((s) => [s, "founder_vetted" as HouseStatus])),
};
export type VettingLabel = "Founder favorite" | "Founder vetted" | "House vetted";
export function vettingLabel(status?: HouseStatus | string | null, slug?: string): VettingLabel | null {
  if (slug && VETTING_HELD.has(slug)) return null;
  const st = (slug && STATED_STATUS[slug]) || status;
  if (st === "founder_returned" || (slug && FAVOURITE_VETTED.has(slug) && st === "founder_vetted")) return "Founder favorite";
  if (st === "founder_visited" || st === "founder_vetted") return "Founder vetted";
  return "House vetted";
}

/** The words a stamp kind prints as plain text (James, 1 Dec 2026: stayed is simply vetted). The kinds keep their internal names. */
export function stampLabel(kind?: LedgerStampKind | null): string | null {
  if (!kind) return null;
  return kind === "Field verified" || kind === "Founder inspected" ? "Founder vetted" : kind;
}
