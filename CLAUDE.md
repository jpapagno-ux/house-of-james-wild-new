# House rules for anyone building this site

## Colour: The House Standard (James approved, 2 Nov 2026)
- Five warm tones, one accent, one gradient: Paper `#FFFFFF`, Stone Mist `#F4F2EF` (the only band), Warm Stone
  `#8C8277` (text `#6B635A`), Graphite `#2E2B28`, Ink `#1A1816`; keylines `#CFC8BF`, borders `#DCD7D0`. Source:
  `lib/palette.ts`. Photography carries the colour.
- House Crimson `#8B2525` is the single accent: seal, logo and rule, Ledger IDs, key dates, "Plan with James".
  One or two crimson touches per screen. `--jw-accent` / `.ledger-crimson` / `text-crimson` are Graphite now; use
  `text-house` / `.ledger-id` for real crimson.
- No colour tints or faded colour washes (James, 9 Dec 2026: "we did away with the faded colors and tints"). The one gradient
  is Ink to Graphite (`#1A1816, #2E2B28`), neutral: hero photo fades, volume entrances, the ticker, the opening. Garnet is
  retired; `npm run check:palette` fails if it comes back.
- Volumes (the Heritage set) come only from `lib/volumes.ts`: a 5px tab, map pins and an occasional volume-mist
  panel, never sections, buttons or chips; volume words use the deep (`volumeInk`). Never write a volume hex anywhere
  else: `volumeCss()` feeds the CSS variables and `npm run check:palette` (before every build) fails on drift.
- The button family (James, 2 Nov 2026): the Ledger column for the main action (`.ledger-btn--house` / `--solid` /
  any `.ledger-btn` to `/plan`: 56px, Ink border, crimson arrow cell), the editorial line for quiet links (`.ledger-btn`,
  `.ledger-btn-ghost`: Cormorant italic, crimson arrow and rule), the seal once on the homepage (`.jw-seal-cta`).
  Chips, filters, tabs and search stay squared graphite (`.house-chip`), never pills. Never style a button per page.
- No pathway colour over stay photographs, films or page grounds (James, 20 Dec 2026: "remove all the tints from the videos
  and the photos"). On every stay page the hero film or photograph fades to Ink only, the page ground is white and the bottom
  bar is Ink. The pathway shows as the white stamp on the hero, one thin solid rule under the hero, the 3px line on the bottom
  bar, and the graphite chips with their dot. This replaces the 21 Nov 2026 pathway hero, page tint and tinted row. Pathway
  colour still comes only from the pathway scope (`.pathway-0N`, `--jw-path`). The pathway cards under a stay never show an AI
  generated picture.
- Stay pages: Field questions fold (first one open); every answer stays in the page source and the FAQ markup is
  unchanged; no photographs inside the questions (James, 21 Nov 2026).
- Pathway chips are graphite outlines with a 6px pathway dot. River waters and The Exceptional Few are protected.
- No em or en dashes in public copy; no parchment textures. Tans sparingly (James, 2 Nov 2026: "I like tans but not
  everywhere"): an occasional tan panel, tag or accent is fine; never the ground of every section or page.
- Media: one Cloudinary library for every site; rights in structured metadata, one copy per
  image, folders = public_id path (see `docs/brand-colours.md`, "Media").
- No hare in the house watercolours (James, 23 Nov 2026): sign-in trails, Europe plates, the founder's sketchbook,
  guide and voyage plates and the email header show the place only. Do not paint the hare or Iggi into new plates.
- Full rule: `docs/brand-colours.md`.

## Around the Corner (James, 6 Dec 2026, JW-ATC-001 Addendum A)
- Charleston pilot. Charming Inns is an approved partner: Fulton Lane Inn, Kings Courtyard Inn, John Rutledge House Inn
  (STY-2026-000797 to 000799), filed under South Carolina (DST-2026-000116); the Charleston place (DST-2026-000117)
  stays coming soon until its guide is written. Facts, rooms and photographs from each inn's own site only.
- Collection address /stays/around-the-corner. Breadcrumb label stays "USA & Canada"; structured data says United States.
- Parchment `#EDE7DA` as one panel only. Antique Brass and Coastal Mist are decoration only; text in them only on Ironwork.
- Third-party press rankings may be shown, attributed to the publication as the brand's own site prints them.
- Approved Library fields (independent property, walking times to named sights, recommended nights) and Iggi intents
  come later: the intents after the site is built.

## Sources (James, 31 Oct 2026)
- Facts, photos and pins for a property come only from that brand's own website (or its owner's
  media kit). Never use competitors as a source: other agencies, tour operators, booking sites,
  review sites or third-party guides. If the brand site can't supply it, flag the record for
  follow-up in Stay Studio instead of filling the gap.
- Pins from the address (James, 20 Dec 2026): when a brand prints an address or place name but no coordinates, place the
  pin from that address and note it in the record. Work through the missing pins country by country.

## No outbound links, no competitor data (James, 13 Nov 2026: "a hard freeze")
- Never link out to an operator's, hotel's, cruise line's, tour company's, booking site's or OTA's pages, on any
  page: stays, voyages, ships, partners, gatherings, guides. Facts from a partner's own site are fine, filed with
  their source kept in the data (`sources`), never printed as a link. Every enquiry goes to the house (`/plan`).
- Never collect data from competing tour operators, travel companies, booking sites or OTAs.
- Check with `scripts/audit/external-links.mjs` (the External links audit workflow) after any content build.

## River cruises and Other Europe (James, 19 Dec 2026)
- AmaWaterways and INK Hotel Amsterdam (MGallery Collection) are approved partners. Facts from amawaterways.com and
  the hotel's own Accor pages only, never a booking site; no links out.
- The river cross-sell is "Before, Aboard, Beyond": house nights at the embarkation or disembarkation city, the river
  week, then what the house adds. Sample: /preview/europe/rhine-city-escapes (noindex) until James approves it.
- The Netherlands is to be a country destination with its own page and guide, like the other countries.
- Other Europe keeps its own features when the current design is applied: the watercolour plates
  (`lib/content/europe-plates.ts`) and the stance.

## What's coming (James, 31 Oct 2026)
- Lodges that are announced, opening or rebuilding are tagged "WHAT'S COMING SECTION" in their
  Stay Studio review notes (Singita Elela, Dec 2026; andBeyond Xaranna Okavango Delta Lodge,
  Aug 2027). A dedicated site section will be built later as a separate build.

## Verified facts (James, 1 Nov 2026)
- Before writing about any property, check `docs/verified-facts.md`. Facts there override older copy
  anywhere on the site (e.g. Wilderness Ruckomechi: suites not tents, swimming pool not infinity pool,
  closed 20 Nov to 31 Mar).

## Tengile MalaMala (James, 20 Nov 2026: "a site wide rule")
- Kirkman's Kamp and Tengile River Lodge are Tengile MalaMala Collection lodges, with Rattray's Lodge, MalaMala Camp
  and Sable Camp. Never label, credit or group them as &Beyond, anywhere: stays, maps, journeys, Grand Traverse, Atlas,
  Iggi, partners. Source is tengilemalamala.com only, never andbeyond.com. `tests/brand-rules.test.ts` fails on drift.

## The Atlas grows with the site (James, 23 Nov 2026)
- Every public section and record page route is either fed into the Atlas by a named feeder (`lib/atlas/build.ts`) or
  listed outside it with a reason, in `lib/atlas/feeders.json`. `tests/atlas-coverage.test.ts` fails when a new section
  or record route is in neither list: add the feeder, or write the reason, in the same change that adds the volume.
- New records the rules cannot file are listed at `/desk/atlas` for James's ruling (`lib/atlas/category-decisions.json`).

## Dates (James, 1 Nov 2026)
- Dated content (offers, departures, sailings, sessions) is hidden automatically once its end date
  passes; the site rebuilds daily. Weekly and monthly syncs (to be built) also re-check terms and
  pull new dates. One rule, one helper: `lib/dates.ts`. Full rule: `docs/site-rules.md`.

## Rate years (James, 27 Nov 2026)
- James Wild & Co launches 30 Jan 2027 (James, 19 Dec 2026; was 31 Dec 2026), so no 2026 rates are filed. File 2027, and 2028 wherever the partner's own rate sheet
  gives it, for every stay, lodge and cruise. Never estimate a year the sheet does not print.

## Where the house sells (James, 1 Nov 2026)
- No Habitas properties anywhere (Habitas closed Tulum and Namibia; records are excluded in the library).
- No Middle East stays, pages or maps (e.g. UAE, Oman, Jordan, Saudi Arabia, Qatar, Israel). Turkey is open and sold as Europe (James, 5 Dec 2026: keep the three stays and the Turkey country page).
- Egypt and Morocco are Africa, not the Middle East, and can be sold.
- No Malawi (James, 31 Oct 2026). Ethiopia is a future country (Lale's Camp held).

## Stay template, locked (James, 22 Nov 2026: "fix this as the template and lock in the template")
- Stays listed in `lib/journal-style/template-stays.json` render the locked layout, in this order: full-screen hero (film
  where filed) fading to Ink behind the title, with the pathway stamp in white, legible on phone and
  desktop; Why I Added It (italic serif intro, reasons folded, no boxed lines); a photo chapter; rooms
  as swipe cards with filed prices; a photo chapter; What You Can Expect (experiences and features, once); offers; Iggi in
  his card, above the map; map; How to Reserve (no sample quote; one line for the host call); questions; the pathway.
- Film first on the hero (James, 2 Dec 2026: "if we see any videos on the websites for the properties, let's use those for our heroes"): when completing a stay, look on the brand's own site for a film; where one exists, copy it to Cloudinary (`jwco/stays/<stay>/film`), file it in `lib/content/stay-films.ts` with `hero: true` and the credit "Film courtesy of <brand>". The photograph stays as the poster and where film cannot play. Never a film from a booking site or a third party. Quality floor (James, 2 Dec 2026): a film below 720p is filed `phoneOnly: true`, so it plays on phones and the photograph holds the hero on larger screens until the brand sends a better file (Awasi Patagonia and Atacama today). A brand film that carries the brand's own small logo is kept (James, 5 Dec 2026, on the andBeyond films); trim title cards only.
- Say each thing once. One house icon and one heading style per section. The anchor is for Voyages and Timeless Voyages only (James, 1 Dec 2026): on stays, hotels and reserves How to Reserve and the from price carry the key (`/icons/field/key.svg`). The whole cruise set stays on the voyage pages (James, 2 Dec 2026): stay, hotel and reserve pages use the land set only, drawn in the same hand: tree ring (rooms), signpost (map, nearest airport), compass (Wild Pathway), lantern (questions), tag (offers), key (reserve, from price). No advisor line or pathway chips under the hero.
- Round two (James, 23 Nov 2026): the intro is a written traveller introduction of two or three sentences from the
  stay's own filed facts, kept in `lib/journal-style/intros.json` (no Ledger ID or "filed in the Ledger" wording on the
  page; the answer paragraph stays in the structured data). Beside it sits the at-a-glance grid with icons (Best for,
  three at most; best months; rooms; from price; nearest airport; pathway), filed facts only; "Who it is for" is not
  repeated lower down. Photo chapters pin while the words rise; sections arrive softly (none under reduced motion).
  What You Can Expect runs across the page in the intro's italic serif. One short rates line under the rooms.
- Talk to the house: Iggi lives in a panel (right side on desktop, bottom sheet on phones), opened from a slim row
  after offers and from the bottom bar: Iggi first with answers scrolling inside the chat, then Call, Live call (the
  host where one is filed, else James) and The team pinned below. Iggi's own logic is untouched.
- Photographs (James, 23 Nov 2026: "never inside room pictures unless they are looking out to a view, or stairs; best
  images please"): the hero and the photo chapters show the place at its best: landscape, the property in its setting,
  water, wildlife. Never stairs, corridors, bathrooms or kitchens, and never a room interior unless it looks out to a
  view. The chapter picker enforces this from the photo descriptions in `photo-notes.json`; describe new photographs
  there, and choose heroes by the same rule.
- Round three (James, 24 Nov 2026): no gap under the hero; the introduction opens with its first sentence large and a
  drop capital, the rest in the house italic. The whole introduction is Cormorant italic, first sentence included; the drop
  capital stays upright (James, 27 Nov 2026: "use the better font on intro"). What You Can Expect is picture cards where a stay is filed in
  `lib/journal-style/expect-cards.json`: "Things to do" then "At the stay", each card a photograph, a name and one line
  from the stay's own filed text, in a sideways scroll like the rooms. A card with no photograph prints "Image coming
  soon" so the gap is seen; never borrow a photograph that does not show the thing. Where no photograph is filed, an AI
  picture of the activity or the setting may stand in (James, 28 Nov 2026), filed as `ai` in that file: never the
  property, its rooms, pool or people; it prints "Image coming soon · AI generated" on the picture in white lettering,
  no box; a brand photograph replaces it when filed. Order for every card (James, 28 Nov 2026: "always grab images first from cloudinary or use Ai if not available"): the house library and Cloudinary first; an AI picture only where none is filed, on setting-only cards too (road, reserve, forest, wildlife), so the stay can launch and be edited later. Each card's line folds under its name. Stays not filed there keep the folds.
- Why I Added It (James, 28 Nov 2026: "it has to come from the heart"): the opening heading is "Why I Added It", in the house italic. The
  introduction is James's own voice, first person, signed JW: where he has stayed, say so with the year; where he has not,
  say that James and his team have vetted it and know the people who run it. Only what James has stated or the stay has
  filed; never an invented memory. Drafted from his filed founder notes and deployed so no stay has a gap; James reviews them all before launch (James, 28 Nov 2026: "deploy them then I'll review pre launch"). Unvisited stays keep their filed introduction and close with the vetting line; JOALI BEING is held (not marked vetted). Source: `scripts/journal-style/why-voices.mjs`.
  Why we love it (James, 1 Dec 2026: "what you state that I know the people is not important it's why we love it that is";
  "use this rule for all suggestions"): every new or revised introduction says why the house loves the stay, what makes it
  exceptional for the traveller, in James's voice. Leave out who the house knows and the vetting line: the heading line
  already prints "Vetted by the house". This replaces the 28 Nov vetting line for unvisited stays; a stay James has stayed
  at may still say so with the year. All 391 older introductions that carried the vetting line were rewritten to this
  rule on 1 Dec 2026 (James: "correct all 391 stays and going forward apply this rule"), from each stay's own filed facts. An
  introduction signed JW closes with his animated signature (`components/record/Signature.tsx`) in place of the typed
  initials; the words keep the house italic. First stay written this way: Awasi Patagonia.
- Vetting label (James, 1 Dec 2026: "update to founder vetted and update these so travelers are in the know"; "use house
  vetted if I do not classify as founder vetted and founder favorite"): every stay page prints one of three labels beside
  its Ledger ID, from `vettingLabel` in `lib/ledger/status.ts`: Founder favorite, Founder vetted, or House vetted. A founder
  label comes only from a status James has set or stated; every other filed stay is House vetted, with no need to mark
  each one. "Vetted by the house" is retired on stay pages. JOALI BEING is House vetted (released 1 Dec 2026). Lodges on a reserve carry
  their own status (`CAMP_STATUS` in `lib/content/reserves.ts`), never the reserve's: all Lion Sands lodges are founder
  vetted May 2026 (Ivory Lodge stayed), all Londolozi camps founder vetted 2018 (Varty Camp stayed; James, 1 Dec 2026:
  "2018 is correct"). Singita lodges the library holds as unclassified print Founder vetted (`STATED_STATUS`), Elela excepted.
  Singita Ebony Lodge prints Founder favorite (James, 2 Dec 2026).
- "Vetted by the house" (James, 31 Dec 2026: "Yes change it"): copy about the whole Ledger, or about stays in general, says
  "vetted by the house", never "vetted in person". "In person" is only for a named place James has been to.
- Stayed is simply vetted (James, 1 Dec 2026: "removed the stayed mark and keep as vetted site wide"): no mark, stamp,
  seal, card flag or status line says "stayed" or "Field verified". A founder stay and a founder inspection both print
  Founder vetted, with the year where one is filed; favourites print Founder favorite. James's own words in an
  introduction or field note may still say he stayed.
- Rooms (James, 28 Nov 2026: "always do this with every stay or lodge"): use the brand's own room names, from its own site
  or rate sheet, and build the room cards from the brand's own site. Replace any room name carried over from the old site. A key requirement for every stay, villa and lodge site wide (James, 30 Nov 2026): each room card carries the brand's own photographs, copied to Cloudinary (`jwco/stays/<stay>/rooms/`) with the source kept in `room-photo-sources.json`; a room with none prints "Photo coming soon". Check `room-library.json` on main before filing: another chat may already have the names and prices.
- One stay at a time (James, 28 Nov 2026): finish a stay in full, James reviews it, then one email to the partner for what
  is still missing. No piecemeal roll-outs across regions.
- New stays join by adding their slug to that file, to `lib/journal-style/pages.json` (without it the page renders the
  old layout) and an introduction to `intros.json` (`tests/journal-style.test.ts`
  fails without one). Change the template only when James asks.
- No postcard, no colour wash on card photographs (James, 17 Dec 2026: "wasted space"; "get rid of the photo tints and the red photo tints"): the "A card from the house" postcard is removed from every stay page and from the country pages; do not add it back. Record cards (`components/hub/ToneCard.tsx`) show the photograph clean, with only a low ink fade behind the name, on a white body; the pathway shows in the top tab, the dot, the eyebrow and the arrow only.
- No vertical lines (James, 23 Nov 2026: "I do not want any vertical lines on the site anywhere"): no accent bar beside
  text and no column dividers on public pages; separate with space and horizontal hairlines. `app/globals.css` removes
  them site-wide (desks, tables and form steppers excepted); do not add new ones. Scroll effects only where they help.
- Phones: How to Reserve is the request form only; the sticky bar carries the price and Check dates.
- Search opens to the box alone: recent items or three starting points, nothing else before typing.
- Check availability shows only on stays listed in `lib/booking-live/rate-card-stays.json` (a Published rate card in
  Booking Live). Add the slug as the last step of `docs/booking-live/RATE-CARD-PUSH.md`.
