// Operator policies (James, 17 Dec 2026: "upload operators' terms and booking process by brand"; "link to the policies
// once stored, View Terms link, and if deposits are accepted travelers pay that and get reminder emails about balances
// due"). One place, in the site's code so every change is reviewed, read by the terms page (/voyages/terms/<operator>),
// the checkout and the payment server alike. The terms text itself stays on each ship's record (`terms`), filed from the
// operator's own site with its source and read date kept as data, never printed as a link (outbound-link freeze).

export type DepositRule = {
  /** share of the fare paid at booking */
  pct: number;
  /** days before sailing the balance is due, by cabin type; `default` for any cabin not listed */
  finalDays: { default: number } & Record<string, number>;
};
export type OperatorPolicy = {
  slug: string;
  name: string;
  /** null: the voyage is paid in full at booking */
  deposit: DepositRule | null;
  /** the ship whose record carries the operator's filed terms */
  termsShip: string;
  read: string | null;
  /** what the operator itself says about booking with it, in the house's words; filed facts only */
  notes: string[];
};

export const OPERATOR_POLICIES: Record<string, OperatorPolicy> = {
  "four-seasons-yachts": {
    slug: "four-seasons-yachts", name: "Four Seasons Yachts", termsShip: "four-seasons-i", read: "13 November 2026",
    // 25% deposit; final payment 150 days before departure for standard suites, 180 for Signature Suites.
    // Standard suites are the Seaview, Ocean and Grand Ocean families; the named suites are treated as Signature.
    deposit: { pct: 25, finalDays: { default: 180, "Seaview Suite": 150, "Seaview Suite with Studio": 150, "Seaview Mid Suite": 150, "Superior Seaview Suite": 150, "Ocean Suite": 150, "Ocean Suite with Studio": 150, "Grand Ocean Mid Suite": 150 } },
    notes: ["Fares are per suite and include taxes and port fees.", "Inside the final payment window the full fare is due at booking."],
  },
  "aliikai-voyage": {
    slug: "aliikai-voyage", name: "Aliikai Voyage", termsShip: "aliikai", read: null,
    deposit: null,
    notes: ["Voyage fares are per person, two sharing, plus 11% tax.", "A solo traveller pays a single supplement of 50% of the nightly rate."],
  },
};

const OPERATOR_OF_SHIP: Record<string, string> = { "four-seasons-i": "four-seasons-yachts", aliikai: "aliikai-voyage" };
export const policyForShip = (ship: string): OperatorPolicy | null => OPERATOR_POLICIES[OPERATOR_OF_SHIP[ship] ?? ""] ?? null;
export const termsHref = (p: OperatorPolicy) => `/voyages/terms/${p.slug}`;
