# Site rules

## Nothing past its date shows (James, 1 Nov 2026)

Dated content (offers, departures, sailings, sessions) is hidden automatically once its end date
passes; the site rebuilds daily. Weekly and monthly syncs (to be built) also re-check terms and
pull new dates.

**One helper.** Every date check goes through `lib/dates.ts`:

- `today()` is the date in the house's time zone (`America/New_York`).
- `isPast(end, on)` is true once a date's last day is before `on`. A month (`2027-08`) counts to
  its last day, a year to 31 December, and undated or unreadable dates are never past.
- `activeOnly(items, getEnd, on)` keeps what has not ended. `withActiveDepartures` and
  `activeGroups` apply it to ship departures and voyage sailing groups.

Never write `new Date()` comparisons for content elsewhere; call the helper. Tests:
`tests/dates.test.ts` (each passes a fixed "today").

**Offers (James, 2 Nov 2026).** Every offer stays live until the day it expires (its end date,
inclusive), in every volume. A Final Call stays live until its own end date and never past its
departure, with the departure date printed, never a countdown. Both read `offerLastDay` in
`lib/dates.ts`. The 30-day rule is a curation rule only: an offer that ends within 30 days of being
filed is not filed. It never takes a live offer down early.

**What it covers**

| Content | Where | Ends on |
|---|---|---|
| Offers (Offer Ledger, Cayuga cards, On the Horizon) | `lib/content/offers/offers.ts` `liveOffers()` | the day the travel or booking window ends (inclusive); a Final Call its own end date, never past its departure (`offerLastDay`) |
| Nile ship departures and season bands | `lib/content/ships/nile/index.ts` | `dateTo`, else `date` (a band under way stays) |
| Aliikai sailings and voyage-page sailings | `lib/content/ships/aliikai.ts`, `lib/content/trips.ts` | the sailing date |
| House Sessions | `lib/content/workshops.ts` | the session's day; then only its recording shows |
| What's Coming | `lib/content/whats-coming.ts` | the opening/reopening date ("reopened" entries stay) |
| MORE rate-card years and offers | `components/booking/RateCardSection.tsx` | `validTo` |
| Polar voyage sailings (Polar Voyages, `/voyages/polar`) | `lib/content/polar/commercial.ts` | 48 hours before the start date (see below) |

"From" prices, counts and the Nile compare table read only what remains, because past departures
are removed where the data is loaded. A ship or voyage with nothing left keeps its page and shows
"New dates to be announced, ask James" (`components/ships/NoDates.tsx`).

**Deliberately not filtered:** historical dates (founder trips, Ledger stamps, published and
modified dates, `checked` dates, film upload dates) and fixed prose that names a year or month
(guides, FAQs); those are reviewed with the content.

**Daily rebuild.** The site is static, so "today" is the build date. The nightly Library sync
(`.github/workflows/library-sync.yml`, 06:17 UTC) deploys when it commits; when it has nothing
to commit, or fails, its "Daily rebuild" step calls the Vercel Deploy Hook in the repository
secret `VERCEL_DEPLOY_HOOK`. Without the secret the step prints a notice and the site only
rebuilds when something changes. To set it up: Vercel, Project, Settings, Git, Deploy Hooks,
create a hook for `main`, then add its URL in GitHub as the repository secret
`VERCEL_DEPLOY_HOOK`.

## Polar sailings and fares: the Voyage Ledger rules (James, 30 Nov 2026)

The polar voyages read the same Airtable base as polarcrossings.com, "Polar Crossings: Voyage Ledger", and a published
fare is the same wherever it appears (James, 30 Nov 2026). So they follow the same rules, carried over from PC-00R on
polarcrossings.com (approved 29 Nov 2026), in `lib/commercial/rules.ts`:

1. A sailing leaves the site 48 hours before 00:00 UTC on its start date. Nothing is deleted from Airtable: sailed
   departures stay in the Ledger as history. A Ledger row marked Cancelled hides its sailing at once.
2. A fare shows only from the Ledger, and only when that departure is verified: Status Open or Limited and Last
   Checked within 30 days. Everything else shows the date with "Fare on request". The fares typed into the voyage
   files (`lib/content/polar/voyages/*.json`) are never shown, and neither are season announcements or month groups.
3. A voyage's "From" is the lowest verified departure fare; failing that, the Ledger voyage row's From Fare USD, only
   when the row is Verified with a Last Reviewed date inside 30 days.
4. Internal Ledger states (To verify, Held for client, Booked) are never printed.
5. schema.org Offers come only from verified fares, with availability only where the Ledger confirms it.

**The selection stays the house's.** The site shows the few voyages and sailings filed in
`lib/content/polar/voyages`; the Ledger never adds a sailing, it only prices, labels or cancels one the house filed.
Each voyage maps to its Ledger number in `LEDGER_NO` (`lib/content/polar/commercial.ts`), and each sailing to the
Departure Code Airtable builds (`PCS-A21-CLA-270114-ME`). A filed sailing with no Ledger row shows its date with
"Fare on request".

**Refreshing a date.** After checking with the operator, set the Departure's Status and Last Checked in Airtable. The
fare appears on the polar pages within the hour (they revalidate hourly), on both sites.

**Where it applies.** `/voyages/polar` and `/voyages/polar/<voyage>` read the Ledger hourly. Pages built once a day
(voyage cards elsewhere, the Antarctica21 partner page, ship pages, search, the atlas) read no Ledger, so they show
no polar fare, and they look a day ahead so no sailing is listed inside its last 48 hours between rebuilds.

**Never change the Ledger schema from this site.** Both sites read it: renaming or deleting a field breaks both.

**Environment.** `VOYAGE_LEDGER_TOKEN` in Vercel: James Wild & Co's own read-only Ledger token ("JWC: James Wild &
Co Website (read)", created 22 Nov 2026 as "polar Crossings Website"). Never the PC2 token, never regenerated, never
committed. Without it, every polar fare reads "Fare on request". Tests: `tests/commercial.test.ts`.
