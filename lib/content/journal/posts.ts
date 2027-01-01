// The Journal: James's own stories, brought over from the Base44 library
// (Story records, "Wild Edit") one at a time and redesigned for the house.
// Each post carries its Ledger ID, the stays it is about (for cross-links
// both ways), its film when there is one, and the FAQs it answers on the
// page (and only those go into FAQPage schema).
//
// Body copy is James's library text, lightly edited for the site: library
// notes to the team are removed, and "James Wild & Co should" reads "we".
import { MONWANA_BODY } from "./monwana-couples-first-safari";
import { AFRICA_BODY } from "./africa-inspired-wild-and-co-safaris";
import { CAYUGA_BODY } from "./cayuga-collection-sustainable-luxury";
import { AKAGERA_BODY } from "./akagera-rewilding-magashi-peninsula";
import { MARSH_PRIDE_BODY } from "./marsh-pride-topi-boys-masai-mara";
import { THREE_ASIA_BODY } from "./three-new-asia-stays";
import { ITALIAN_HERITAGE_BODY } from "./italian-heritage-journey-hidden-hotels";
import { CHARLESTON_BODY } from "./charleston-around-the-corner";
import { VISIONARIES_BODY } from "./hotels-built-by-visionaries";
import { cayugaImg as cy } from "../collections/cayuga";
import { pathwayHref } from "../pathways/flag";

const CLD = "https://res.cloudinary.com/jhlnq5h5/image/upload";
// Full-resolution delivery: AI upscale for anything under ~2400px wide, then
// Cloudinary's best-quality JPEG. next/image takes the widths it needs.
const hi = (id: string, up = true) => `${CLD}/${up ? "e_upscale/" : ""}c_limit,w_3200/q_auto:best/f_jpg/${id}`;
const MON = "wildco/south-africa/monwana-thornybush";
const J = "/journal/monwana"; // James's own photographs and film, May 2026
const MORE = "jwco/journal/monwana-couples-first-safari"; // Monwana's own photographs (more.co.za)
const AFR = "jwco/journal/africa-inspired-wild-and-co-safaris";
const B44 = "https://media.base44.com/images/public/6a7932161e9318dca1f24474";
/** The licensed lion print, kept in Cloudinary's design-effects folder for every platform. */
export const LION_PRINT: JournalImage = { url: `${CLD}/e_upscale/c_limit,w_2400/q_auto:best/f_jpg/design-effects/lion-at-rest-print`, alt: "A male lion asleep with his head on his paws, in black and white", w: 964, h: 1403 };

export type JournalImage = { url: string; alt: string; w: number; h: number; caption?: string; video?: string; credit?: string };
export type JournalFigure = { after: string; layout: "bleed" | "wide" | "pair" | "tall"; images: JournalImage[] };
export type JournalPost = {
  slug: string;
  ledgerId: string;
  shelf: "Captain's Log" | "Field notes";
  title: string;
  seoTitle: string;
  description: string;
  dek: string;
  answer: string;
  place: string;
  trip?: string;
  published: string;
  modified: string;
  readMinutes?: number;
  hero: JournalImage;
  film?: { id: string; title: string; description: string; uploadDate: string; after: string };
  body: string;
  figures: JournalFigure[];
  pull?: { text: string; after: string; image?: JournalImage };
  close: string;
  faqs: { q: string; a: string }[];
  stays: { slug: string; name: string; line: string; note?: string; image: JournalImage }[];
  faqTitle?: string;
  planPlace?: string;
  links: { label: string; href: string; line: string }[];
  keywords: string[];
  about: string[];
  oldUrl?: string;
  approved?: boolean; // James's OK on the Proofs sheet; indexable once true
  youtube?: string;
};

const MAG = (f: string) => `${B44}/${f}`; // Magashi photographs on the live stay record (Wilderness)

const GOV = "jwco/stays"; // Governors' Camp Collection photographs on the live stay records
const GOV_CREDIT = "Photograph: Governors' Camp Collection";

const ITA = "jwco/journal/italian-heritage-journey-hidden-hotels"; // the blog's featured photograph (Shutterstock, James's licence)

export const POSTS: Record<string, JournalPost> = {
  "hotels-built-by-visionaries": {
    slug: "hotels-built-by-visionaries",
    ledgerId: "WED-2026-000030",
    shelf: "Field notes",
    title: "They Could Not Leave the Place Alone: Nine Hotels and the People Who Built Them",
    seoTitle: "Hotels Built by Visionaries: 9 Founder-Led Stays",
    description: "Nine small hotels and the people behind them, from Zita Cobb's Fogo Island Inn to polar explorer Børge Ousland's Manshausen: how each began, who it suits and when to go.",
    dek: "A polar explorer, a man who needed somewhere to work, a seaweed camp in Patagonia and a campsite that got out of hand. The person explains the place better than the room list does.",
    answer: "Nine founder-led hotels in the Ledger: Fogo Island Inn in Newfoundland (Zita Cobb), The Arctic Hideaway (Håvard Lund) and Manshausen (Børge Ousland) in Norway, Bahía Bustamante Lodge in Patagonia (the Soriano family), the Wickaninnish Inn in Tofino (the McDiarmid family), Ocama in the Dominican Republic (Mark Andrus), Voaara in Madagascar (Philippe and Vi Kjellgren), Lodge at Pine Cove in Ontario (Alex, its owner since 1999) and The Other Side on Eleuthera, which began as a family campsite.",
    place: "Nine places, six countries",
    published: "2027-01-01",
    modified: "2027-01-01",
    hero: { url: hi("jwco/stays/norway/manshausen/hero", false), alt: "A glass fronted Sea Cabin over dark water with mountains behind, Manshausen, Norway", w: 6016, h: 4016, credit: "Photograph courtesy of Manshausen" },
    body: VISIONARIES_BODY,
    figures: [
      { after: "zita-cobb-fogo-island-a-hotel-that-belongs-to-its-neighbors", layout: "wide", images: [{ url: hi("jwco/stays/fogo-island-inn/hero", false), alt: "Fogo Island Inn on its stilts above the grass, Newfoundland", w: 2000, h: 1333, caption: "Fogo Island Inn, Joe Batt's Arm.", credit: "Fogo Island Inn" }] },
      { after: "h-vard-lund-fleinv-r-he-only-wanted-somewhere-to-work", layout: "pair", images: [{ url: hi("jwco/stays/norway/the-arctic-hideaway/hero", false), alt: "The tower house on one leg in the snow, The Arctic Hideaway", w: 2400, h: 1418, caption: "The tower house.", credit: "The Arctic Hideaway" }, { url: hi("jwco/stays/norway/the-arctic-hideaway/cabins-on-rocks"), alt: "Small timber houses on the rocks at sunset, The Arctic Hideaway", w: 1600, h: 1200, caption: "One cabin each. The kitchen is shared.", credit: "The Arctic Hideaway" }] },
      { after: "the-sorianos-patagonia-seaweed-first-guests-later", layout: "wide", images: [{ url: hi("jwco/stays/argentina/bahia-bustamante-lodge/settlement-aerial"), alt: "The old seaweed village between the sea and the steppe, Bahía Bustamante", w: 1600, h: 1200, caption: "The village Lorenzo Soriano built.", credit: "Bahía Bustamante Lodge" }] },
      { after: "the-mcdiarmids-tofino-forty-years-of-looking-at-one-point", layout: "bleed", images: [{ url: hi("jwco/stays/wickaninnish-inn/g1", false), alt: "A big wave breaking in front of the Wickaninnish Inn, Tofino", w: 5267, h: 3511, caption: "What they built it for.", credit: "Wickaninnish Inn" }] },
      { after: "mark-andrus-saman-nine-months-with-a-backpack", layout: "pair", images: [{ url: hi("jwco/stays/ocama/hero", false), alt: "A villa and its pool in the forest above Rincón Bay, Ocama", w: 2300, h: 1533, caption: "Eight villas, in the trees.", credit: "Ocama" }, { url: hi("jwco/stays/voaara-madagascar/hero"), alt: "A shaded pool deck facing the sea, Voaara Madagascar", w: 1920, h: 1280, caption: "Voaara, Île Sainte-Marie.", credit: "Voaara" }] },
      { after: "alex-french-river-the-paddler-who-stayed", layout: "wide", images: [{ url: hi("jwco/stays/lodge-at-pine-cove/hero", false), alt: "A wooden walkway beside the French River at dusk, Lodge at Pine Cove", w: 2150, h: 1419, caption: "The French River at dusk.", credit: "Lodge at Pine Cove" }] },
      { after: "the-other-side-eleuthera-a-campsite-that-got-out-of-hand", layout: "bleed", images: [{ url: hi("jwco/stays/bahamas/the-other-side/hero", false), alt: "The beach, palms and ocean pool at The Other Side from above, Eleuthera", w: 4000, h: 2250, caption: "The quiet side of the bay.", credit: "The Other Side" }] },
    ],
    pull: { text: "Most hotels start with a spreadsheet. The ones I remember start with a person who could not leave a place alone.", after: "what-makes-a-hotel-a-visionary-s-hotel" },
    close: "James Wild & Co",
    faqTitle: "Questions About Founder-Led Hotels",
    planPlace: "a founder-led hotel",
    faqs: [
      { q: "What is a founder-led hotel?", a: "A hotel built and shaped by one person or family rather than a chain. Examples in the Ledger are Fogo Island Inn (Zita Cobb), Manshausen (Børge Ousland), The Arctic Hideaway (Håvard Lund) and the Wickaninnish Inn (the McDiarmid family)." },
      { q: "Who built Fogo Island Inn?", a: "Zita Cobb, through Shorefast, the charity she founded with two of her brothers. Todd Saunders designed it, island makers furnished it, and it opened in 2013. Any surplus goes back to the island." },
      { q: "Which hotel was founded by a polar explorer?", a: "Manshausen, in Steigen, Norway. Børge Ousland bought the island in 2010 and built it with the architect Snorre Stinessen." },
      { q: "Which of these hotels is best for whales?", a: "Voaara, on Île Sainte-Marie in Madagascar, where humpback whales pass from June to September. At Ocama, in the Dominican Republic, the season is December to April." },
      { q: "When is the best time to visit the Wickaninnish Inn?", a: "It depends on what you want. Winter is for storm watching, which the inn was built to face. Summer is for Chesterman Beach and the rainforest trails." },
      { q: "Has James stayed at all nine?", a: "No. He has stayed at The Other Side on Eleuthera. The other eight are vetted by the house." },
    ],
    stays: [
      { slug: "fogo-island-inn", name: "Fogo Island Inn", line: "Newfoundland, Canada · 29 rooms on stilts", note: "Built with the island, for the island.", image: { url: hi("jwco/stays/fogo-island-inn/g1"), alt: "Fogo Island Inn above the rocks and the sea", w: 1920, h: 1080 } },
      { slug: "the-arctic-hideaway", name: "The Arctic Hideaway", line: "Fleinvær, Norway · small cabins, shared kitchen", note: "Opened August 2016. No cars, no shops.", image: { url: hi("jwco/stays/norway/the-arctic-hideaway/cabins-on-rocks"), alt: "Timber houses on the rocks, The Arctic Hideaway", w: 1600, h: 1200 } },
      { slug: "manshausen", name: "Manshausen", line: "Steigen, Norway · seven Sea Cabins and two Towers", note: "A polar explorer's island.", image: { url: hi("jwco/stays/norway/manshausen/hero", false), alt: "A Sea Cabin over the water at dusk, Manshausen", w: 6016, h: 4016 } },
      { slug: "bahia-bustamante-lodge", name: "Bahía Bustamante Lodge", line: "Patagonia, Argentina · a former seaweed village", note: "From grandfather to grandson.", image: { url: hi("jwco/stays/argentina/bahia-bustamante-lodge/village-by-the-sea", false), alt: "The village houses at Bahía Bustamante", w: 2287, h: 1200 } },
      { slug: "wickaninnish-inn", name: "Wickaninnish Inn", line: "Tofino, Canada · 75 rooms on a rocky point", note: "Go in winter, for the storms.", image: { url: hi("jwco/stays/wickaninnish-inn/hero", false), alt: "The Wickaninnish Inn on its point from the air", w: 2400, h: 1267 } },
      { slug: "ocama", name: "Ocama", line: "Samaná, Dominican Republic · eight villas", note: "Each with a pool of its own.", image: { url: hi("jwco/stays/ocama/g1", false), alt: "The forest and beach below Ocama", w: 2400, h: 1599 } },
      { slug: "voaara-madagascar", name: "Voaara Madagascar", line: "Île Sainte-Marie · seven bungalows and a villa", note: "Humpback whales, June to September.", image: { url: hi("jwco/stays/voaara-madagascar/g1"), alt: "Tables under the trees by the beach, Voaara", w: 1500, h: 1000 } },
      { slug: "lodge-at-pine-cove", name: "Lodge at Pine Cove", line: "French River, Ontario · 20 cottages", note: "Rebuilt one cottage at a time since 1999.", image: { url: hi("jwco/stays/lodge-at-pine-cove/g1", false), alt: "A cottage in the pines, Lodge at Pine Cove", w: 2150, h: 1419 } },
      { slug: "the-other-side", name: "The Other Side", line: "Eleuthera, Bahamas · twelve tents, huts, sheds and shacks", note: "James has stayed here.", image: { url: hi("jwco/stays/bahamas/the-other-side/g1"), alt: "The ocean pool at The Other Side, Eleuthera", w: 1086, h: 724 } },
    ],
    links: [
      { label: "Canada", href: "/destinations/usa-canada/canada", line: "Fogo, Tofino and the French River." },
      { label: "Norway", href: "/destinations/europe/norway", line: "Two islands above the Arctic Circle." },
      { label: "Plan it with James", href: "/plan", line: "Tell the house which one, and when." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road." },
    ],
    keywords: ["hotels built by visionaries", "founder-led hotels", "owner-run hotels", "Fogo Island Inn Zita Cobb", "Manshausen Børge Ousland", "The Arctic Hideaway Håvard Lund", "Bahía Bustamante Soriano", "Wickaninnish Inn McDiarmid family", "Ocama Mark Andrus", "Voaara Philippe Kjellgren"],
    about: ["Fogo Island Inn", "Zita Cobb", "The Arctic Hideaway", "Håvard Lund", "Manshausen", "Børge Ousland", "Bahía Bustamante Lodge", "Wickaninnish Inn", "Ocama", "Voaara Madagascar", "Lodge at Pine Cove", "The Other Side"],
    approved: false, // James reads it before it is indexed
  },
  "italian-heritage-journey-hidden-hotels": {
    slug: "italian-heritage-journey-hidden-hotels",
    ledgerId: "WED-2026-000008",
    shelf: "Captain's Log",
    title: "Tracing My Italian Roots Through Five Remarkable Stays",
    seoTitle: "Five Hidden Hotels for an Italian Heritage Journey",
    description: "James Papagno traces his Italian roots through five character-rich stays in Matera, Umbria, Tuscany, Salina and South Tyrol, with practical advice on planning an ancestry trip and routing it by region.",
    dek: "Italy feels less like a destination and more like a return. Five stays that hold onto memory, and how to build an ancestry journey without rushing the country.",
    answer: "An Italian heritage journey begins with the ancestral town (for James, Naples), then uses character-rich regional stays to deepen the connection. These five properties span Matera, Umbria, Tuscany, Salina and South Tyrol and should be planned as separate regional chapters: Sextantio Le Grotte della Civita, Locanda del Gallo, Castello di Vicarello, Capofaro Resort and Pension Briol.",
    place: "Italy",
    published: "2026-11-18",
    modified: "2026-11-19",
    hero: { url: hi(`${ITA}/hero`), alt: "A narrow paved lane between tall ochre and terracotta houses with balconies and potted plants in an Italian town", w: 1920, h: 1279 },
    body: ITALIAN_HERITAGE_BODY,
    figures: [],
    pull: { text: "I used to think tracing your roots meant finding the place your family left. Italy taught me it can also mean noticing what they carried with them.", after: "why-does-this-journey-remain-personal" },
    close: "James Papagno",
    faqTitle: "Questions About an Italian Heritage Journey",
    planPlace: "Italy",
    faqs: [
      { q: "What are the best regions for an Italian heritage trip?", a: "Begin with the town or province connected to your family records. Basilicata, Campania, Calabria, Sicily, Puglia and Abruzzo are common origins for many Italian-American families, but ancestry journeys can lead anywhere in Italy." },
      { q: "How many nights should I allow in an ancestral village?", a: "Allow at least two or three nights in the area. Archive hours, local appointments and family conversations rarely fit neatly into a single day." },
      { q: "Do I need an ancestry researcher in Italy?", a: "Not always, but a local genealogist can help when records are incomplete, written in older Italian or Latin, or held in municipal and parish archives with limited access." },
      { q: "Can James Wild & Co book these five Italian hotels?", a: "Castello di Vicarello, Capofaro and Pension Briol are in the Ledger now. Sextantio Le Grotte della Civita and Locanda del Gallo are still being verified. Tell us about your family story and the region you want to explore, and we will tell you where each one stands." },
      { q: "What is the best time for this type of Italy journey?", a: "Spring and early autumn often provide comfortable weather and fewer crowds. Island and mountain properties may operate seasonally, so confirm opening dates, ferries and local access before finalising the route." },
    ],
    stays: [ // Sextantio and Locanda del Gallo join when they pass House Review
      { slug: "castello-di-vicarello", name: "Castello di Vicarello", line: "Maremma, Tuscany · a family-run 12th century castle", note: "New to the Ledger. Ten suites and a villa, restored over 18 years.", image: { url: hi("jwco/stays/italy/castello-di-vicarello/hero"), alt: "The pool below the castle tower at Castello di Vicarello", w: 1920, h: 1282 } },
      { slug: "capofaro", name: "Capofaro", line: "Salina, Aeolian Islands · 23 rooms among the vines", note: "New to the Ledger. A lighthouse, Malvasia vines and Stromboli on the horizon.", image: { url: hi("jwco/stays/italy/capofaro/hero"), alt: "Capofaro among the vines on Salina, from the air", w: 2500, h: 1875 } },
      { slug: "pension-briol", name: "Pension Briol", line: "Dreikirchen, South Tyrol · a car-free 1928 summer house", note: "New to the Ledger. Open May to October; shared bathrooms by design.", image: { url: hi("jwco/stays/italy/pension-briol/hero"), alt: "Pension Briol on the Dreikirchen mountain", w: 1622, h: 1081 } },
    ],
    links: [
      { label: "Italy", href: "/destinations/europe/italy", line: "Every Italy stay in the Ledger." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road." },
    ],
    keywords: ["Italian heritage journey", "Italian ancestry trip", "Naples ancestry", "Neapolitan roots", "heritage travel Italy", "hidden hotels in Italy", "family roots Italy", "Sextantio Le Grotte della Civita", "Locanda del Gallo", "Castello di Vicarello", "Capofaro Resort Salina", "Pension Briol"],
    about: ["Sassi of Matera", "Sextantio Le Grotte della Civita", "Locanda del Gallo", "Castello di Vicarello", "Capofaro Resort", "Salina", "Aeolian Islands", "Pension Briol", "South Tyrol", "Italian genealogy"],
    oldUrl: "/memoir/blog-tracing-my-italian-heritage-through-italys-hidden-stays",
    approved: true, // James, 19 Nov 2026: "Go ahead live"; pull quote approved; Naples confirmed; no blog photos, so the licensed hero stands
  },
  "charleston-historic-inns-around-the-corner": {
    slug: "charleston-historic-inns-around-the-corner",
    ledgerId: "WED-2026-000026",
    shelf: "Field notes",
    title: "Around the Corner: Three Historic Inns in Charleston",
    seoTitle: "Three Historic Inns in Charleston's Historic District",
    description: "Fulton Lane Inn and Kings Courtyard Inn on King Street and John Rutledge House Inn on Broad Street: three family-owned Charleston inns, what makes each different, who each suits and how to plan a walking stay in the historic district.",
    dek: "A garden lane off King Street, three courtyards behind an 1853 front, and the 1763 home of a signer of the Constitution. The first city in a new set of journeys close to home.",
    answer: "Three family-owned Charming Inns in Charleston's historic district joined the Ledger on 6 December 2026. Fulton Lane Inn is 45 rooms on a quiet lane off King Street, with breakfast delivered to the room. Kings Courtyard Inn is 41 rooms in an 1853 King Street landmark built around three courtyards, and welcomes dogs. John Rutledge House Inn is 19 rooms in the 1763 Broad Street home of John Rutledge, a signer of the Constitution and a National Historic Landmark. Fly into Charleston International Airport (CHS) and stay three or four nights.",
    place: "Charleston, South Carolina",
    published: "2026-12-06",
    modified: "2026-12-06",
    hero: { url: hi("jwco/stays/john-rutledge-house-inn/hero"), alt: "The 1763 John Rutledge House with its ironwork balconies on Broad Street, Charleston", w: 2048, h: 1363, credit: "Photograph courtesy of John Rutledge House Inn" },
    body: CHARLESTON_BODY,
    figures: [
      { after: "why-charleston-and-why-inns", layout: "pair", images: [
        { url: hi("jwco/stays/fulton-lane-inn/g2"), alt: "Fulton Lane Inn sign beside the planted brick lane", w: 2048, h: 1362, caption: "The lane off King Street.", credit: "Fulton Lane Inn" },
        { url: hi("jwco/stays/fulton-lane-inn/g6"), alt: "Continental breakfast delivered to the room at Fulton Lane Inn", w: 2048, h: 1513, caption: "Breakfast, delivered.", credit: "Fulton Lane Inn" },
      ] },
      { after: "fulton-lane-inn-king-street-without-the-noise", layout: "wide", images: [{ url: hi("jwco/stays/fulton-lane-inn/rooms/cathedral-suites-1"), alt: "A Cathedral Suite at Fulton Lane Inn, with its canopy bed and tall windows", w: 3000, h: 2033, caption: "A Cathedral Suite.", credit: "Fulton Lane Inn" }] },
      { after: "kings-courtyard-inn-three-courtyards-behind-an-1853-front", layout: "bleed", images: [{ url: hi("jwco/stays/kings-courtyard-inn/g1"), alt: "Ivy walls and arched doors in the courtyard at Kings Courtyard Inn", w: 2200, h: 1467, caption: "One of the three courtyards.", credit: "Kings Courtyard Inn" }] },
      { after: "john-rutledge-house-inn-a-signer-s-house-on-broad-street", layout: "pair", images: [
        { url: hi("jwco/stays/john-rutledge-house-inn/g5"), alt: "The ballroom with marble fireplace at John Rutledge House Inn", w: 2048, h: 1365, caption: "Marble fireplaces from the 1850 renovation.", credit: "John Rutledge House Inn" },
        { url: hi("jwco/stays/john-rutledge-house-inn/g9"), alt: "Afternoon tea set out at John Rutledge House Inn", w: 2048, h: 1365, caption: "Afternoon tea.", credit: "John Rutledge House Inn" },
      ] },
    ],
    pull: { text: "You do not need a car or a tour bus. You need good shoes and a place to come back to.", after: "why-charleston-and-why-inns" },
    close: "James Wild & Co",
    faqTitle: "Questions About Charleston's Historic Inns",
    planPlace: "Charleston",
    faqs: [
      { q: "What are the best historic inns in Charleston's historic district?", a: "The house has selected three family-owned Charming Inns: Fulton Lane Inn on a lane off King Street, Kings Courtyard Inn in an 1853 King Street landmark, and John Rutledge House Inn, the 1763 Broad Street home of John Rutledge." },
      { q: "Which Charleston inn is best for a romantic weekend?", a: "Fulton Lane Inn, for its quiet lane off King Street, breakfast delivered to the room and Cathedral Suites with vaulted ceilings and a two-person whirlpool tub." },
      { q: "Which Charleston inn is dog friendly?", a: "Kings Courtyard Inn welcomes dogs, and select Carriage House Rooms at John Rutledge House Inn are dog friendly. Note it when you book." },
      { q: "Is John Rutledge House Inn historic?", a: "Yes. It was built in 1763 as the home of John Rutledge, a signer of the United States Constitution; George Washington took breakfast there in 1791. It is a National Historic Landmark and has been an inn since 1989." },
      { q: "How many nights do you need in Charleston?", a: "Three or four nights gives you the historic district on foot, afternoons back at the inn and dinner out each evening, without rushing." },
    ],
    stays: [
      { slug: "fulton-lane-inn", name: "Fulton Lane Inn", line: "King Street, Charleston · 45 rooms and suites", note: "New to the Ledger. Breakfast delivered to the room, sherry in the evening.", image: { url: hi("jwco/stays/fulton-lane-inn/hero"), alt: "Fulton Lane Inn on its garden lane off King Street", w: 2048, h: 1367 } },
      { slug: "kings-courtyard-inn", name: "Kings Courtyard Inn", line: "King Street, Charleston · 41 rooms and suites", note: "New to the Ledger. Three courtyards, and the dog is welcome.", image: { url: hi("jwco/stays/kings-courtyard-inn/hero"), alt: "The ivy courtyard at Kings Courtyard Inn", w: 1921, h: 919 } },
      { slug: "john-rutledge-house-inn", name: "John Rutledge House Inn", line: "Broad Street, Charleston · 19 rooms and suites", note: "New to the Ledger. A National Historic Landmark, built in 1763.", image: { url: hi("jwco/stays/john-rutledge-house-inn/hero"), alt: "John Rutledge House Inn on Broad Street", w: 2048, h: 1363 } },
    ],
    links: [
      { label: "The Charleston guide", href: "/destinations/usa-canada/south-carolina/charleston", line: "Where to eat, what to see, and a few secrets." },
      { label: "South Carolina", href: "/destinations/usa-canada/south-carolina", line: "Every South Carolina stay in the Ledger." },
      { label: "Plan Charleston with James", href: "/plan?place=Charleston", line: "Tell the house which inn, and when." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road." },
    ],
    keywords: ["Charleston historic inns", "best inns in Charleston SC", "Charleston historic district hotel", "Fulton Lane Inn", "Kings Courtyard Inn", "John Rutledge House Inn", "dog friendly hotel Charleston", "romantic weekend Charleston", "boutique hotel King Street Charleston"],
    about: ["Charleston, South Carolina", "Fulton Lane Inn", "Kings Courtyard Inn", "John Rutledge House Inn", "Charming Inns", "King Street", "Broad Street", "John Rutledge"],
    approved: false, // James reads it on the Proofs sheet before it is indexed
  },
  "auko-siempang-kaia-new-asia-stays": {
    slug: "auko-siempang-kaia-new-asia-stays",
    ledgerId: "WED-2026-000016",
    shelf: "Field notes",
    title: "Three New Stays in Asia, and Why None of Them Could Be Anywhere Else",
    seoTitle: "Auko, Siempang Forest Lodge and KAIA: New Stays in Asia",
    description: "Why Auko in Vietnam's Phong Nha caves, Siempang Forest Lodge in Cambodia's giant ibis sanctuary and KAIA Koh Phangan in Thailand joined the James Wild & Co Ledger, who each suits and how to fit them into a trip.",
    dek: "A wellness retreat in cave country, a tented lodge that pays for the ibis, and a resort that has not opened yet. What makes each one different, and how I would fit them into a trip.",
    answer: "Auko is 30 lodges on the Son River in Vietnam's Phong Nha-Ke Bang World Heritage Site, with cave meditation, sound healing and clifftop cold plunges, all inclusive. Siempang Forest Lodge is 15 safari tents in Cambodia's Siem Pang Wildlife Sanctuary, home to the giant ibis, giving ten percent of every booking to conservation. KAIA Koh Phangan is a new place-led resort in Thailand, preparing to open.",
    place: "Vietnam · Cambodia · Thailand",
    published: "2026-11-17",
    modified: "2026-11-17",
    hero: { url: hi("jwco/stays/vietnam/auko/hero"), alt: "A Canopy Lodge on stilts among the limestone peaks of Phong Nha at Auko, Vietnam", w: 2500, h: 1667, credit: "Photograph courtesy of Auko" },
    body: THREE_ASIA_BODY,
    figures: [
      { after: "auko-why-stillness-works-in-phong-nha", layout: "pair", images: [
        { url: hi("jwco/stays/vietnam/auko/canopy-lodge"), alt: "Inside a Canopy Lodge at Auko, Phong Nha", w: 2500, h: 1667, caption: "A Canopy Lodge: one of 21 on stilts.", credit: "Auko" },
        { url: hi("jwco/stays/vietnam/auko/sound-healing-cave"), alt: "The Sound Healing Cave at Auko, Phong Nha", w: 2000, h: 2000, caption: "The Sound Healing Cave.", credit: "Auko" },
      ] },
      { after: "siempang-forest-lodge-a-lodge-that-pays-for-the-ibis", layout: "wide", images: [{ url: hi("jwco/stays/cambodia/siempang-forest-lodge/hero"), alt: "Siempang Forest Lodge on its forest ridge in Siem Pang Wildlife Sanctuary, from the air", w: 2048, h: 1536, caption: "Fifteen tents on a ridge, built around the trees.", credit: "Siempang Forest Lodge" }] },
      { after: "kaia-koh-phangan-a-resort-before-its-first-guest", layout: "bleed", images: [{ url: hi("jwco/stays/thailand/kaia-koh-phangan/hero", false), alt: "KAIA Koh Phangan where the jungle meets the coast, from the air", w: 4000, h: 1800, caption: "Koh Phangan, where KAIA's first resort is taking shape.", credit: "KAIA Resorts" }] },
    ],
    pull: { text: "Plenty of resorts have a spa. Very few have a mountain full of caves to put it in.", after: "auko-why-stillness-works-in-phong-nha" },
    close: "James Wild & Co",
    faqTitle: "Questions About Auko, Siempang Forest Lodge and KAIA",
    planPlace: "Southeast Asia",
    faqs: [
      { q: "What is Auko in Vietnam?", a: "Auko is an all inclusive eco-wellness retreat of 30 lodges on the Son River in Phong Nha, inside the Phong Nha-Ke Bang UNESCO World Heritage Site, with a sound healing cave, a silent meditation cave and clifftop cold plunges. It is a one hour transfer from Dong Hoi airport." },
      { q: "How long should you stay at Auko?", a: "The Still Way is four nights with a Wellness Guide; the Wild Way, coming soon, is three nights of adventure; the Open Way lets you arrive any day and stay as long as you like." },
      { q: "Where is Siempang Forest Lodge?", a: "In Western Siem Pang Wildlife Sanctuary, Stung Treng Province, northern Cambodia, about 5.5 to 6 hours by road from Siem Reap. Its packages include the transfer." },
      { q: "Can you see the giant ibis at Siem Pang?", a: "The sanctuary is home to the giant ibis, Cambodia's national bird, one of five critically endangered bird species Rising Phoenix has stabilised there, and the lodge runs guided birding with expert local guides. Sightings are never guaranteed." },
      { q: "When does KAIA Koh Phangan open?", a: "KAIA has not announced an opening date. The house will publish rooms, transfers and dates as soon as KAIA does." },
    ],
    stays: [
      { slug: "auko", name: "Auko", line: "Phong Nha, Vietnam · 30 lodges on the Son River", note: "New to the Ledger. Caves, cold plunges and every meal included.", image: { url: hi("jwco/stays/vietnam/auko/hero"), alt: "Auko among the limestone peaks of Phong Nha", w: 2500, h: 1667 } },
      { slug: "siempang-forest-lodge", name: "Siempang Forest Lodge", line: "Siem Pang, Cambodia · 15 safari tents", note: "New to the Ledger. Ten percent of every booking goes to conservation.", image: { url: hi("jwco/stays/cambodia/siempang-forest-lodge/hero"), alt: "Siempang Forest Lodge from the air", w: 2048, h: 1536 } },
      { slug: "kaia-koh-phangan", name: "KAIA Koh Phangan", line: "Koh Phangan, Thailand · opening", note: "New to the Ledger and not yet open; details as KAIA publishes them.", image: { url: hi("jwco/stays/thailand/kaia-koh-phangan/hero", false), alt: "KAIA Koh Phangan from the air", w: 4000, h: 1800 } },
    ],
    links: [
      { label: "Vietnam", href: "/destinations/asia/vietnam", line: "Every Vietnam stay in the Ledger." },
      { label: "Siem Pang", href: "/destinations/asia/cambodia/siem-pang", line: "The giant ibis, the vultures and when to go." },
      { label: "The Cardamom Mountains", href: "/destinations/asia/cambodia/cardamom-mountains", line: "Shinta Mani Wild, Cardamom Tented Camp and Krabey Island." },
      { label: "Koh Samui and the Gulf", href: "/destinations/asia/thailand/koh-samui-and-the-gulf", line: "Samui, Koh Phangan and Hua Hin." },
      { label: "The Art of Stillness", href: pathwayHref("the-art-of-stillness"), line: "Stays built for rest, Auko among them." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road." },
    ],
    keywords: ["Auko Phong Nha", "Auko Vietnam wellness retreat", "Phong Nha luxury stay", "Siempang Forest Lodge", "Siem Pang giant ibis", "Cambodia birding lodge", "KAIA Koh Phangan", "new resort Koh Phangan", "new luxury stays Asia 2026"],
    about: ["Auko", "Phong Nha-Ke Bang National Park", "Siempang Forest Lodge", "Siem Pang Wildlife Sanctuary", "Giant ibis", "Rising Phoenix", "KAIA Koh Phangan", "Koh Phangan"],
    approved: false, // James reviews on the Proofs sheet before it is indexed
  },
  "marsh-pride-topi-boys-masai-mara": {
    slug: "marsh-pride-topi-boys-masai-mara",
    ledgerId: "WED-2026-000015",
    shelf: "Field notes",
    title: "The Marsh Pride and the Topi Boys: How to See the Masai Mara's Big Cat Diaries Lions",
    seoTitle: "Marsh Pride, Kio and the Topi Boys: Where to See Them",
    description: "Who the Marsh Pride of Big Cat Diaries fame are now, how Kio and the Topi Boys took over, and how to see them in the Masai Mara by staying at Governors' Camp.",
    dek: "Six lionesses, a crop of cubs and seven males who took over in December 2024. Who the Marsh Pride are now, how to follow them, and where to stay beside the marsh.",
    answer: "The Marsh Pride is the Masai Mara lion pride followed by Big Cat Diaries, Big Cat Tales, LION and Dynasties. Governors' Camp reports six adult females with cubs, led since December 2024 by the Topi Boys, seven males including Kio. They live around Musiara Marsh and Bila Shaka. Stay at Governors' Camp or Il Moran, beside the marsh.",
    place: "Masai Mara · Kenya",
    published: "2026-11-01",
    modified: "2026-11-01",
    hero: { url: hi(`${GOV}/governors-camp/g4`), alt: "A lioness and a young cub resting on a fallen log in warm evening light in the Masai Mara", w: 992, h: 695, credit: GOV_CREDIT },
    body: MARSH_PRIDE_BODY,
    figures: [
      { after: "who-are-the-topi-boys", layout: "wide", images: [{ url: hi(`${GOV}/governors-camp/g5`), alt: "A lioness walking through green grass past an open-sided safari vehicle with guests watching from their seats", w: 992, h: 695, caption: "Up to three game drives a day, starting inside the reserve.", credit: GOV_CREDIT }] },
      { after: "where-does-the-pride-live", layout: "bleed", images: [{ url: hi(`${GOV}/governors-il-moran-camp/hero`, false), alt: "Governors' Il Moran Camp among trees above a bend of the Mara River at dusk", w: 1920, h: 555, caption: "Il Moran on the Mara River. Governors' Camp and Il Moran both sit beside Musiara Marsh.", credit: GOV_CREDIT }] },
      { after: "where-should-you-stay-to-see-the-marsh-pride", layout: "pair", images: [
        { url: hi(`${GOV}/governors-camp/g1`), alt: "Canvas tents with lit verandahs under a pink dusk sky at Governors' Camp", w: 992, h: 695, caption: "Governors' Camp: 24 tents, all under canvas, since 1972.", credit: GOV_CREDIT },
        { url: hi(`${GOV}/governors-il-moran-camp/g5`), alt: "A tent at Governors' Il Moran Camp with its canvas doors open onto the riverine forest", w: 992, h: 695, caption: "Il Moran: ten tents under riverine forest on the Mara River.", credit: GOV_CREDIT },
      ] },
      { after: "when-is-the-best-time-to-go", layout: "wide", images: [{ url: hi(`${GOV}/governors-camp/g6`), alt: "A safari vehicle in silhouette against a low orange sun on the Masai Mara plains", w: 992, h: 695, caption: "The Mara at last light.", credit: GOV_CREDIT }] },
    ],
    pull: { text: "I stayed at Governors' Camp in 2012. The pride has changed since then, but the river and the marsh have not, and neither has the feeling of waking up beside them.", after: "where-should-you-stay-to-see-the-marsh-pride" }, // James approved, 19 Nov 2026
    close: "James Wild & Co",
    faqTitle: "Questions About the Marsh Pride and Governors' Camp",
    planPlace: "Kenya",
    faqs: [
      { q: "Who are the Marsh Pride?", a: "A lion pride in the north of Kenya's Masai Mara National Reserve, living around Musiara Marsh and the nearby Bila Shaka area. As Governors' Camp reported in November 2026, it has six adult females (Kito, Lola, Kaleo, Enkerai, Naserian and Nusurika) and several litters of cubs." },
      { q: "Who are the Topi Boys?", a: "A coalition of seven male lions, Ukingo, Otipo, Djodjo, Moja, Vuli, Nzuri and Kio, born into the Topi Pride on Topi Plains. They took over the Marsh Pride in December 2024 and divide their time between the Marsh Pride and the neighbouring Paradise Pride." },
      { q: "Who is Kio the lion?", a: "Kio is one of the seven Topi Boys who have led the Marsh Pride since December 2024. Governors' Camp's lion gallery pictures him with Moja and Nzuri. For recent news of him, follow Governors' own Marsh Pride pages on Facebook and Instagram." },
      { q: "Which TV series featured the Marsh Pride?", a: "Governors' Camp names BBC Earth's LION and Dynasties, and Animal Planet's Big Cat Diaries and Big Cat Tales, as the series that chronicled the pride for decades. It also names Nat Geo's LION among the productions filmed from the camp." },
      { q: "Can you watch the Marsh Pride live?", a: "There is no live feed on Governors' site. Governors' runs dedicated Facebook and Instagram pages for these lions, so follow Kio and the Topi Boys there, then stay at Governors' Camp or Il Moran, beside the marsh where they live." },
      { q: "Where should you stay to see the Marsh Pride?", a: "Governors' Camp or Governors' Il Moran Camp. Both sit beside Musiara Marsh, inside the reserve. Governors' Camp has 24 tents and welcomes children of all ages; Il Moran has 10 tents and takes children aged 8 and up. Sightings are never guaranteed." },
      { q: "When is the best time to see the Marsh Pride?", a: "Governors' month notes describe the pride hunting close to camp from July to October, when the migration is usually in the Mara, and firmly present around the marsh in December. Lionesses often have cubs from February to May. In January the pride spends more time apart." },
      { q: "How do you get to Governors' Camp?", a: "Fly from Wilson Airport in Nairobi to Musiara Airstrip, about 45 minutes with Governors' Aviation on daily scheduled flights, or with other airlines. The camp is a short transfer from the strip. The luggage limit is 15 kg per person in soft bags." },
    ],
    stays: [
      { slug: "governors-camp", name: "Governors' Camp", line: "Masai Mara, Kenya · 24 tents beside Musiara Marsh", note: "Founder favourite, stayed 2012. Africa's first permanent luxury tented camp, by Governors' account, on the Mara River since 1972. All ages welcome.", image: { url: hi(`${GOV}/governors-camp/g1`), alt: "Canvas tents with lit verandahs at dusk at Governors' Camp", w: 992, h: 695 } },
      { slug: "governors-il-moran-camp", name: "Governors' Il Moran Camp", line: "Masai Mara, Kenya · 10 tents on the Mara River", note: "The quieter Marsh Pride base, for couples and solo travellers. Children 8 and up.", image: { url: hi(`${GOV}/governors-il-moran-camp/hero`, false), alt: "Governors' Il Moran Camp above the Mara River at dusk", w: 1920, h: 555 } },
      { slug: "loldia-house", name: "Loldia House", line: "Lake Naivasha, Kenya · a 1943 house on a 6,500-acre conservancy", note: "The Lake Naivasha add-on before the Mara, linked by Governors' Aviation.", image: { url: hi(`${GOV}/loldia-house/hero`, false), alt: "Loldia House on the shore of Lake Naivasha in Kenya's Great Rift Valley", w: 1920, h: 555 } },
      { slug: "angama-mara", name: "Angama Mara", line: "Mara Triangle, Kenya · thirty tented suites", note: "Not Marsh Pride ground: a second Mara base on the Oloololo Escarpment, above the Mara Triangle, for a longer trip.", image: { url: "https://res.cloudinary.com/jhlnq5h5/image/upload/e_upscale/c_limit,w_2560/q_auto:good/f_jpg/wildco/kenya/angama/angama-mara/mara-stay-teaser", alt: "Angama Mara on the Oloololo Escarpment above the Mara Triangle", w: 1908, h: 1073 } },
    ],
    links: [
      { label: "Governors' Camp", href: "/stays/governors-camp", line: "The tents, the marsh and how to book it." },
      { label: "Governors' Il Moran Camp", href: "/stays/governors-il-moran-camp", line: "Ten tents on the Mara River, beside the marsh." },
      { label: "Loldia House", href: "/stays/loldia-house", line: "Lake Naivasha before or after the Mara." },
      { label: "Kenya", href: "/destinations/africa/kenya", line: "Every Kenya stay in the Ledger, the Mara to the lakes." },
      { label: "Wild & Co Safaris", href: "/safaris", line: "Private, advisor-led safaris across Africa." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road, safaris since 2011." },
    ],
    keywords: ["Marsh Pride", "Topi Boys", "Kio lion", "Big Cat Diaries lions", "Musiara Marsh", "Masai Mara lions", "Governors' Camp", "where to see the Marsh Pride", "Masai Mara safari", "Governors' Il Moran Camp", "Bila Shaka"],
    about: ["Marsh Pride", "Topi Boys", "Lion", "Masai Mara National Reserve", "Musiara Marsh", "Governors' Camp", "Big Cat Diaries", "Kenya safari"],
    approved: false, // James reviews on the Proofs sheet before it is indexed
  },
  "akagera-rewilding-magashi-peninsula": {
    slug: "akagera-rewilding-magashi-peninsula",
    ledgerId: "WED-2026-000014",
    shelf: "Field notes",
    title: "Akagera, Rewilded: Rwanda's Savannah and Magashi Peninsula",
    seoTitle: "Akagera National Park: Rewilding and Magashi Peninsula",
    description: "How Akagera National Park in Rwanda was rewilded with lions and rhino, what you can see there now, and why Wilderness Magashi Peninsula is where we stay.",
    dek: "Lions back in 2015, black rhino in 2017, a hundred white rhino since 2021. How Rwanda's savannah park came back, and where we put you to see it.",
    answer: "Since 2010 African Parks and the Rwanda Development Board have run Akagera together: fencing and protection first, then lions in 2015 and 2017, eastern black rhino in 2017 and 2019, and southern white rhino in 2021 and 2025. Lion, leopard, elephant, rhino and buffalo now live there. Stay at Wilderness Magashi Peninsula, the park's only private access area.",
    place: "Akagera National Park · Rwanda",
    published: "2026-11-01",
    modified: "2026-11-01",
    hero: { url: MAG("d71908c90_c10d8e823_6932c4b9144c097f7b4a9f93_wilderness-magashi-peninsula.webp"), alt: "The Magashi peninsula reaching into Lake Rwanyakazinga from the air, with the hills of Akagera National Park beyond", w: 1440, h: 809, credit: "Photograph: Wilderness" },
    film: {
      id: "67roculU9V4",
      title: "Africa's Newest Rewilding Success Story | Akagera National Park & Wilderness' Magashi Peninsula",
      description: "From the house channel, Wild Earth Stays. How Akagera National Park in Rwanda was brought back with lions and rhino under African Parks and the Rwanda Development Board, and a look at Wilderness Magashi Peninsula on Lake Rwanyakazinga, the park's only private access area.",
      uploadDate: "2026-02-28",
      after: "why-does-akagera-matter",
    },
    body: AKAGERA_BODY,
    figures: [
      { after: "how-was-akagera-rewilded", layout: "wide", images: [{ url: MAG("2953095c7_3da0527dc_695b66f2ab89a28052201b25_Star_20Deck_MagashiPeninsula_Rwanda10-25-FELIX-11.jpg"), alt: "A canopied Star Bed made up on the rooftop deck at Wilderness Magashi Peninsula", w: 1275, h: 850, caption: "The rooftop Star Bed. Every suite and the villa has one.", credit: "Photograph: Wilderness" }] },
      { after: "what-is-magashi-peninsula-like", layout: "pair", images: [
        { url: MAG("1cefa6696_e83aa1873_695b86df517bcce3c04eaa50_Villa_MagashiPeninsula_Rwanda10-25-FELIX-110.jpg"), alt: "A bedroom in the villa at Magashi Peninsula with a window seat, green linen and woven textures", w: 1275, h: 850, caption: "The villa: two en-suite rooms and a third that can be a children's room.", credit: "Photograph: Wilderness" },
        { url: MAG("1cc224fc8_d9a382ef5_695b86df81d4d9b71077edc4_Villa_MagashiPeninsula_Rwanda10-25-FELIX-137.jpg"), alt: "A freestanding green bath on a stone floor beside open glass doors in the villa at Magashi Peninsula", w: 1275, h: 850, caption: "Rwandan craft in the details, the lake through the doors.", credit: "Photograph: Wilderness" },
      ] },
      { after: "how-do-you-combine-akagera-with-gorilla-trekking", layout: "wide", images: [{ url: MAG("bb8f82263_723b9c880_695b86df6bf212898cc00766_Villa_MagashiPeninsula_Rwanda10-25-FELIX-142.jpg"), alt: "A stone basin on a wooden vanity against a patterned wall in the villa bathroom at Magashi Peninsula", w: 1275, h: 850, caption: "Three nights here after the gorillas is about right.", credit: "Photograph: Wilderness" }] },
    ],
    pull: { text: "Most people come to Rwanda for the gorillas and leave. I would stay three more nights and see what African Parks has brought back.", after: "how-do-you-combine-akagera-with-gorilla-trekking" }, // James approved, 19 Nov 2026
    close: "James Wild & Co",
    faqTitle: "Questions About Akagera and Magashi Peninsula",
    planPlace: "Rwanda",
    faqs: [
      { q: "How was Akagera National Park rewilded?", a: "African Parks has managed Akagera with the Rwanda Development Board since 2010. Protection came first, and no elephant, rhino or lion has been lost to poaching since. Lions were reintroduced in 2015 and 2017, eastern black rhino in 2017 and 2019, and southern white rhino in 2021 and June 2025." },
      { q: "Can you see the Big Five in Akagera?", a: "Yes. African Parks lists thriving populations of lion, leopard, elephant, rhino and buffalo in the park. Sightings are never guaranteed, but all five are there." },
      { q: "How many rhinos have been brought to Akagera?", a: "African Parks reports 18 eastern black rhino in 2017 and five more from European zoos in June 2019, then 30 southern white rhino in 2021 and 70 more in June 2025 under the Rhino Rewild Initiative." },
      { q: "Where should you stay in Akagera?", a: "We recommend Wilderness Magashi Peninsula: two couple's suites and one exclusive-use villa on a 4,287-hectare private area on Lake Rwanyakazinga, the only private access area in the park. Its sister camp, Magashi Camp, shares the concession." },
      { q: "Is Magashi Peninsula good for families?", a: "Yes, in the villa. It has two en-suite rooms, a third room that can be a children's room, its own kitchen, lounge and plunge pool, a private guide and meals served in the villa. The two suites are designed for couples." },
      { q: "Can you combine Akagera with gorilla trekking?", a: "Yes. Helicopters link Akagera with Volcanoes National Park. A common shape is a night in Kigali, three nights in the Volcanoes for gorillas and three nights at Magashi Peninsula. Gorilla permits are booked separately and early." },
      { q: "When is the best time to visit Akagera?", a: "Wilderness names the dry seasons, June to September and December to February, as the best time for an Akagera safari, when wildlife gathers around water and sightings are easier." },
      { q: "How do you get to Magashi Peninsula from Kigali?", a: "Wilderness recommends a charter helicopter of about 22 minutes from Kigali. By road it is about two and a half hours to Akagera National Park." },
    ],
    stays: [
      { slug: "wilderness-magashi-peninsula", name: "Wilderness Magashi Peninsula", line: "Akagera National Park, Rwanda · two suites and a villa", note: "The park's only private access area, on Lake Rwanyakazinga. Couples in the suites, families in the villa.", image: { url: MAG("d71908c90_c10d8e823_6932c4b9144c097f7b4a9f93_wilderness-magashi-peninsula.webp"), alt: "The Magashi peninsula in Lake Rwanyakazinga from the air", w: 1440, h: 809 } },
      { slug: "wilderness-bisate-reserve", name: "Wilderness Bisate Reserve", line: "Volcanoes National Park, Rwanda", note: "For the gorilla days, from Wilderness on both legs of the trip.", image: { url: `${B44}/7e0255ea5_699c45336_693bbd9d8962cf0586d4d2f9_wilderness-bisate-reserve.jpg`, alt: "Wilderness Bisate Reserve, Volcanoes National Park, Rwanda", w: 1920, h: 1080 } },
      { slug: "wilderness-sabyinyo", name: "Wilderness Sabyinyo", line: "Volcanoes National Park, Rwanda", note: "The other Wilderness choice for gorilla trekking.", image: { url: `${B44}/6c7e8bba3_88fbd3b39_68a503e7f95cc131b411b5c5_Suite_2007.jpg`, alt: "A suite at Wilderness Sabyinyo", w: 1750, h: 1280 } },
      { slug: "singita-kwitonda", name: "Singita Kwitonda Lodge", line: "Volcanoes National Park, Rwanda", note: "Gorilla trekking from Singita, before or after the savannah.", image: { url: `${B44}/89259f1b7_ae7e46fb7_6985adfe2866c8eeb0b1ac01_SVNP_ROOM_Kwitonda_Lodge_Bedroom_Ross_Couper_1.webp`, alt: "A bedroom at Singita Kwitonda Lodge", w: 1995, h: 1330 } },
      { slug: "one-only-gorillas-nest", name: "One&Only Gorilla's Nest", line: "Volcanoes, Rwanda", note: "Treehouses in the eucalyptus, five minutes from the gorillas.", image: { url: `${B44}/34e0bc491_9d2a33296_686c0769972f273ca2734419_OO_GorillasNest_Exterior_Nest_141_MASTER_HR.jpg`, alt: "A treehouse suite among the eucalyptus at One&Only Gorilla's Nest", w: 1900, h: 1267 } },
      { slug: "the-retreat-rwanda", name: "Hemingways Retreat Kigali", line: "Kigali, Rwanda · 20 rooms and suites", note: "The Kigali night, arriving or leaving: solar-powered, in leafy Kiyovu, about 20 minutes from the airport.", image: { url: "https://res.cloudinary.com/jhlnq5h5/image/upload/f_auto,q_auto/jwco/stays/the-retreat-rwanda/hero", alt: "Hemingways Retreat Kigali in the Kiyovu neighbourhood of Kigali, Rwanda", w: 2400, h: 1600 } },
    ],
    links: [
      { label: "Wilderness Magashi Peninsula", href: "/stays/wilderness-magashi-peninsula", line: "The suites, the villa, the film and how to book it." },
      { label: "Rwanda", href: "/destinations/africa/rwanda", line: "Every Rwanda stay in the Ledger, gorillas to savannah." },
      { label: "Off the Map", href: pathwayHref("off-the-map"), line: "Places with no signpost, filed and vetted first." },
      { label: "Wild & Co Safaris", href: "/safaris", line: "Private, advisor-led safaris across Africa." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road, safaris since 2011." },
    ],
    keywords: ["Akagera National Park", "Akagera rewilding", "Magashi Peninsula", "Wilderness Magashi", "Rwanda safari", "Big Five Rwanda", "gorilla trekking and safari Rwanda", "Akagera rhino reintroduction", "Akagera lions", "where to stay in Akagera"],
    about: ["Akagera National Park", "Wilderness Magashi Peninsula", "Rewilding", "African Parks", "Rwanda Development Board", "Eastern black rhinoceros", "Southern white rhinoceros", "Gorilla trekking in Rwanda"],
    approved: false, // James reviews on the Proofs sheet before it is indexed
    youtube: "https://www.youtube.com/watch?v=67roculU9V4",
  },
  "cayuga-collection-sustainable-luxury": {
    slug: "cayuga-collection-sustainable-luxury",
    ledgerId: "WED-2026-000007",
    shelf: "Field notes",
    title: "What the Cayuga Collection Gets Right About Sustainable Luxury",
    seoTitle: "Cayuga Collection: Sustainable Luxury Hotels in Central America",
    description: "James Papagno on the Cayuga Collection's seven sustainable boutique hotels in Costa Rica, Panama, Nicaragua and Guatemala, which suits whom, and how to judge a hotel's green claims.",
    dek: "More than three decades in Central America taught me what a sustainable hotel should actually prove. Here is what Cayuga gets right, which of its seven hotels suits whom, and what to ask before you book.",
    answer: "The Cayuga Collection is seven independently owned boutique hotels in Costa Rica, Panama, Nicaragua and Guatemala, launched in 2003 by Andrea Bonilla and Hans Pfister. What it gets right is people: local teams, year-round jobs, local sourcing and fewer single-use plastics, with each hotel keeping its own sense of place. Pair two or three, three or four nights each.",
    place: "Costa Rica · Panama · Nicaragua · Guatemala",
    published: "2026-09-22",
    modified: "2026-10-27",
    hero: { url: cy("arenas-del-mar/arenas-del-mar-01"), alt: "A rainforest headland meeting a turquoise beach at Manuel Antonio, from the air", w: 1200, h: 899 },
    body: CAYUGA_BODY,
    figures: [
      { after: "lead", layout: "bleed", images: [{ url: cy("aguas-claras/aguas-claras-11"), alt: "The Caribbean coast and reef near Playa Chiquita from the air", w: 1920, h: 1438, caption: "Costa Rica's Caribbean coast, near Aguas Claras.", credit: "Aguas Claras" }] },
      { after: "the-work-behind-the-awards", layout: "wide", images: [{ url: cy("gallery/experiences-04", false), alt: "A team of guides and hotel staff walking together outdoors at Senda Monteverde", w: 2560, h: 1707, caption: "The people are the point: the team at Senda Monteverde.", credit: "Cayuga Collection" }] },
      { after: "what-is-the-cayuga-collection", layout: "pair", images: [
        { url: cy("aguas-claras/aguas-claras-02"), alt: "A wooden Caribbean-style cottage among banana leaves at Aguas Claras", w: 1920, h: 1280, caption: "Aguas Claras feels like the Caribbean coast.", credit: "Aguas Claras" },
        { url: cy("senda-monteverde/senda-monteverde-06", false), alt: "A guest with coffee on a balcony in the cloud forest at Senda Monteverde", w: 2880, h: 1921, caption: "Senda feels rooted in the cloud forest.", credit: "Senda Monteverde" },
      ] },
      { after: "what-does-sustainable-luxury-mean-here", layout: "wide", images: [{ url: cy("isla-palenque/isla-palenque-03"), alt: "A thatched open pavilion in the island forest on Isla Palenque", w: 1500, h: 1000, caption: "Built light, in the forest, on Isla Palenque.", credit: "Isla Palenque" }] },
      { after: "why-cayuga-s-focus-on-people-matters", layout: "pair", images: [
        { url: cy("gallery/people-05"), alt: "Two naturalist guides with a telescope on a forest trail at Senda Monteverde", w: 1200, h: 800, caption: "A guide who knows the forest personally.", credit: "Cayuga Collection" },
        { url: cy("gallery/people-15"), alt: "A boat captain smiling beside the water at Isla Palenque", w: 1200, h: 800, caption: "A career built without leaving home, on Isla Palenque.", credit: "Cayuga Collection" },
      ] },
      { after: "how-should-you-combine-the-properties", layout: "pair", images: [
        { url: cy("gallery/wildlife-04", false), alt: "A resplendent quetzal in flight among cloud-forest trees at Senda Monteverde", w: 2560, h: 1707, caption: "A quetzal in the cloud forest above Senda.", credit: "Cayuga Collection" },
        { url: cy("gallery/beachfront-05", false), alt: "A mother and small child playing in the surf at sunset at Arenas del Mar", w: 1712, h: 2560, caption: "Then the beach at Manuel Antonio.", credit: "Cayuga Collection" },
      ] },
      { after: "which-cayuga-hotel-fits-which-traveler", layout: "bleed", images: [{ url: cy("kura/kura-06"), alt: "Kura's infinity pool deck looking over the Pacific", w: 1024, h: 683, caption: "Kura, above Uvita: adults only, and the Pacific to yourself.", credit: "Kura" }] },
      { after: "why-central-america-still-matters-to-me", layout: "bleed", images: [{ url: cy("aguas-claras/aguas-claras-05", false), alt: "A swimmer in a clear tide pool on the reef at Playa Chiquita", w: 5000, h: 3333, caption: "The reef at Playa Chiquita, at low tide.", credit: "Aguas Claras" }] },
    ],
    pull: { text: "Luxury becomes more meaningful when the people who welcome you and the place that holds you are both better for your having stayed.", after: "planning-a-cayuga-journey" },
    close: "James Papagno",
    faqTitle: "Questions About the Cayuga Collection",
    planPlace: "Central America",
    faqs: [
      { q: "How many hotels are currently in the Cayuga Collection?", a: "Cayuga's current official hotel page presents seven properties across Costa Rica, Panama, Nicaragua and Guatemala. Collection membership can change, so confirm the current roster before booking." },
      { q: "Which Cayuga hotel is best for a honeymoon?", a: "Kura is the clearest adults-only choice for privacy and ocean views. Aguas Claras can suit couples drawn to art and Caribbean culture, while Isla Palenque offers a more remote island experience." },
      { q: "Which Cayuga hotels are best for families?", a: "Arenas del Mar is a strong first choice for an accessible Costa Rica family trip. Senda Monteverde can suit active families, and Isla Palenque works for those wanting nature and island time. Always confirm current age and room-occupancy policies." },
      { q: "Can I combine several Cayuga properties?", a: "Yes. Two contrasting properties in one country usually create the best-paced journey. Allow at least three nights in each and account for road, boat or domestic-flight connections." },
      { q: "How long has James Papagno known the Cayuga Collection's founders?", a: "James has followed the Cayuga team and co-founder Hans Pfister since 2003, the year Hans and Andrea Bonilla launched Cayuga Hospitality, and has always been inspired by their commitment to hospitality and sustainability." },
      { q: "What awards has the Cayuga Collection won?", a: "The Cayuga Collection won the WTTC Tourism for Tomorrow People award in 2018 and a Travel + Leisure Global Vision Award in 2022. In the 2026 MICHELIN Guide selection, Kura and Aguas Claras each hold one MICHELIN Key, and Isla Palenque was named a National Geographic Unique Lodge of the World in 2019." },
      { q: "Does the Cayuga Collection have special offers?", a: "Yes, each hotel runs its own. For example, Kura offers stay 4 nights, pay 3 on travel until 19 December 2026. The 2027 offers are being updated, so ask James Wild & Co for the current terms before you book." },
      { q: "How can I verify whether a hotel is genuinely sustainable?", a: "Look beyond marketing language. Ask about local employment, wastewater, energy, food sourcing, plastic use, habitat protection, community partnerships and independent certification. Clear, specific answers are more useful than broad claims." },
    ],
    stays: [
      { slug: "arenas-del-mar-resort", name: "Arenas del Mar", line: "Manuel Antonio, Costa Rica", note: "Rainforest beside the beach. Families and first-timers.", image: { url: cy("arenas-del-mar/arenas-del-mar-04"), alt: "A suite with a daybed and an outdoor plunge pool at Arenas del Mar", w: 1200, h: 800 } },
      { slug: "kura-boutique-resort", name: "Kura", line: "Uvita, Costa Rica", note: "Adults only, above the Pacific. Couples and honeymooners.", image: { url: cy("kura/kura-01"), alt: "A guest in Kura's infinity pool above the Pacific coast at Uvita", w: 1024, h: 683 } },
      { slug: "senda-monteverde-lodge", name: "Senda Monteverde", line: "Monteverde, Costa Rica", note: "Cloud forest. Curious travellers and birders.", image: { url: cy("senda-monteverde/senda-monteverde-01", false), alt: "Senda Monteverde's hot pools set in the cloud forest, from above", w: 2560, h: 1440 } },
      { slug: "aguas-claras", name: "Aguas Claras", line: "Playa Chiquita, Costa Rica", note: "The Caribbean coast. Couples and creative travellers.", image: { url: cy("aguas-claras/aguas-claras-01"), alt: "The pool among tropical gardens below the main house at Aguas Claras at dusk", w: 1920, h: 1280 } },
      { slug: "isla-palenque-resort", name: "Isla Palenque", line: "Gulf of Chiriquí, Panama", note: "A private island. Families and couples.", image: { url: cy("isla-palenque/isla-palenque-05"), alt: "An open-sided thatched lounge looking through palms to the sea on Isla Palenque", w: 1000, h: 751 } },
    ],
    links: [
      { label: "The Cayuga Collection", href: "/collections/cayuga-collection", line: "All seven hotels, who each suits and how to pair them." },
      { label: "Costa Rica", href: "/destinations/central-america/costa-rica", line: "Where the house began: every Costa Rica stay in the Ledger." },
      { label: "The Original Costa Route", href: "/overland/costa-rica/the-original-costa-route-7-days", line: "James's 7- and 10-day routes on Cayuga hotels, with a board waiting." },
      { label: "Two Oceans, One Volcano", href: "/overland/costa-rica/two-oceans-one-volcano", line: "James's Costa Rica route, coast to coast." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road, Central America since the early days." },
    ],
    keywords: ["sustainable luxury hotels Central America", "Cayuga Collection hotels", "sustainable hotels Costa Rica", "eco luxury Central America", "sustainable boutique hotels", "Cayuga Collection Costa Rica", "Kura Uvita", "Arenas del Mar", "Senda Monteverde", "Isla Palenque"],
    about: ["Cayuga Collection", "Sustainable luxury hotels", "Costa Rica", "Central America"],
    oldUrl: "/memoir/james-papagno-on-the-cayuga-collection-and-central-americas-sustainable-travel-renaissance",
    approved: true, // James, 27 Oct 2026
  },
  "africa-inspired-wild-and-co-safaris": {
    slug: "africa-inspired-wild-and-co-safaris",
    ledgerId: "WED-2026-000002",
    shelf: "Captain's Log",
    title: "Africa Changed the Way I Travel",
    seoTitle: "How Africa Inspired Wild & Co Safaris: James Papagno's Story",
    description: "One journey into the Kalahari changed everything. James Papagno on Tswalu in 2012, the guide who taught him to read the land, and why he built Wild & Co Safaris.",
    dek: "It began in the Kalahari in 2012, with a guide who taught me to read the land. Years later, a chance reunion in the bush, and the safari house that grew out of both.",
    answer: "James Papagno's first great safari was at Tswalu Kalahari in 2012, tracking white rhino on foot with guide Joffers McCormick and finding a pangolin, lions hunting oryx and a brown hyena. That trip taught him the guide matters more than the lodge, and it led to Wild & Co Safaris: private, advisor-led African safaris planned around the traveller.",
    place: "Tswalu · the Kalahari · South Africa",
    trip: "2012 and 2018",
    published: "2026-09-22",
    modified: "2026-10-27",
    hero: { url: hi(`${AFR}/hero-leopard-log`), alt: "A leopard resting on a fallen log in long grass at golden hour", w: 1600, h: 900 },
    body: AFRICA_BODY,
    figures: [
      { after: "lead", layout: "bleed", images: [{ url: hi(`${AFR}/tswalu-loapi-kalahari-hills`), alt: "A daybed on the Loapi deck at Tswalu looking out over the Kalahari grassland to the Korannaberg hills", w: 1620, h: 1080, caption: "The Kalahari from Tswalu, where it started.", credit: "Photograph: Tswalu" }] },
      { after: "the-journey-that-started-it", layout: "pair", images: [
        { url: hi("wildco/partners/feline-fields/lodge/fl-07"), alt: "A guide leading guests in single file on a walking safari across golden grassland", w: 1660, h: 1040, caption: "On foot, single file. The guide reads the ground before anyone else sees a thing.", credit: "Feline Fields, Botswana" },
        { url: hi("wildco/south-africa/madikwe-wildlife/white-rhino-game-drive-madikwe"), alt: "A white rhino grazing beside an open game vehicle", w: 1600, h: 900, caption: "White rhino, close enough to hear it graze.", credit: "Madikwe, South Africa" },
      ] },
      { after: "why-the-right-safari-guide-matters", layout: "bleed", images: [{ url: hi("wildco/botswana/hero/qorokwe-lions-game-drive"), alt: "A pride of lions resting in the grass beside an open game vehicle at sunset", w: 1277, h: 850, caption: "Knowing when to wait. The lions decided when we'd leave.", credit: "Qorokwe, Okavango Delta" }] },
      { after: "returning-to-africa-with-my-daughter", layout: "pair", images: [
        { url: hi("wildco/south-africa/madikwe-wildlife/family-game-drive-madikwe"), alt: "A family on an open game vehicle with their guide and tracker", w: 1400, h: 699, caption: "A first safari, seen through someone else's eyes.", credit: "Madikwe, South Africa" },
        { url: hi("wildco/tanzania/serengeti-south/charlie-southwest-serengeti/charlie-southwest-serengeti-game-drive", false), alt: "An open game vehicle crossing the short-grass plains of the southern Serengeti", w: 2400, h: 1479, caption: "Then north to Tanzania and the Serengeti.", credit: "Southern Serengeti, Tanzania" },
      ] },
      { after: "returning-to-africa-with-my-daughter", layout: "wide", images: [{ url: hi("wildco/south-africa/kapama/reserve/kapama-leopard-drinking"), alt: "A leopard drinking at a waterhole", w: 1600, h: 1080, caption: "The leopard who keeps everyone quiet in the vehicle.", credit: "Kapama, Greater Kruger" }] },
      { after: "from-wild-earth-stays-to-wild-co-safaris", layout: "pair", images: [
        { url: hi("wildco/botswana/hero/xaranna-mokoro"), alt: "A poler guiding a mokoro canoe through the reeds of the Okavango Delta", w: 1920, h: 1280, caption: "Time beside the waterways of Botswana: by mokoro.", credit: "Okavango Delta, Botswana" },
        { url: hi("wildco/partners/feline-fields/lodge/fl-08"), alt: "A rider on horseback talking with her guide in the bush at sunset", w: 1620, h: 1040, caption: "Or on horseback, for those who'd rather not sit still.", credit: "Feline Fields, Botswana" },
      ] },
      { after: "what-makes-a-wild-co-safari-different", layout: "wide", images: [{ url: hi("wildco/botswana/hero/qorokwe-sundowner-elephants"), alt: "Guests at a sundowner by the water as elephants cross behind them", w: 1275, h: 850, caption: "The sundowner. Most of the planning happens here, honestly.", credit: "Qorokwe, Okavango Delta" }] },
      { after: "africa-is-not-a-once-in-a-lifetime-place", layout: "bleed", images: [{ url: hi("wildco/botswana/helicopter-horizons/hh-elephant-aerial"), alt: "A herd of elephants wading through the Okavango Delta seen from above", w: 1200, h: 787, caption: "The Okavango from the air. One more reason to come back.", credit: "Helicopter Horizons, Botswana" }] },
    ],
    pull: { text: "Every journey to Africa has taught me something, but the most important lesson is simple: Africa does not give you a reason to visit once. It gives you a reason to keep coming back.", after: "begin-your-african-story", image: LION_PRINT },
    close: "James Papagno",
    faqTitle: "Questions About Wild & Co Safaris",
    planPlace: "Africa",
    faqs: [
      { q: "What is Wild & Co Safaris?", a: "Wild & Co Safaris is the African safari house of James Wild & Co. It plans personalized, advisor-led safaris with experienced guides, carefully selected camps and detailed destination knowledge." },
      { q: "Who founded Wild & Co Safaris?", a: "James Papagno, founder of James Wild & Co. He has 44 years of travel behind him, has designed journeys since 1982 and has been on safari across Africa since 2011." },
      { q: "Does Wild & Co Safaris offer private safaris?", a: "Yes. Wild & Co Safaris specializes in personalized and privately designed African journeys for couples, families, honeymooners, small groups and returning safari travelers." },
      { q: "Which African destinations can Wild & Co Safaris plan?", a: "Journeys may include South Africa, Botswana, Kenya, Tanzania, Zambia, Zimbabwe, Namibia, Rwanda, Madagascar, the Seychelles and other carefully selected regions across Africa." },
      { q: "How does the safari-planning process begin?", a: "It begins with a conversation about your interests, preferred pace, travel history, wildlife priorities and the kind of experience you want. From there, Wild & Co Safaris recommends the right destinations, season, camps and journey structure." },
      { q: "Why does the safari guide matter so much?", a: "The guide connects everything: when to wait, when to move, what the tracks mean and how the land, weather and wildlife fit together. James's first great safari, at Tswalu in 2012, was shaped by his guide more than by the lodge." },
    ],
    stays: [
      { slug: "tswalu-reserve", name: "Tswalu Kalahari", line: "The Kalahari, South Africa", note: "Where it started, in 2012. Still one of James's favourite places in the world.", image: { url: hi(`${AFR}/tswalu-loapi-kalahari-hills`), alt: "The Loapi deck at Tswalu over the Kalahari", w: 1620, h: 1080 } },
      { slug: "singita-ebony", name: "Singita Ebony Lodge", line: "Sabi Sand, Greater Kruger", note: "On the 2018 safari with his daughter.", image: { url: `${B44}/687cecf9a_26e2d6372_69d3c74c8c6ac8a1bc2a8b75_SingitaEbonyLodge_FireDeck_RossCouper.jpg`, alt: "The fire deck at Singita Ebony Lodge above the Sand River", w: 1600, h: 1067 } },
      { slug: "singita-boulders", name: "Singita Boulders", line: "Sabi Sand, Greater Kruger", note: "On the 2018 safari with his daughter.", image: { url: `${B44}/b33f9c716_80ac67848_69cf70352224b2c3b7563d5e_SingitaBouldersLodge_SuitePool.jpg`, alt: "A suite and its pool at Singita Boulders Lodge, Sabi Sand", w: 1600, h: 1067 } },
      { slug: "ngala-safari-lodge-by-beyond", name: "Ngala Safari Lodge", line: "Timbavati, Greater Kruger", note: "On the 2018 safari with his daughter.", image: { url: `${B44}/301472440_1bf9b77a5_6942909e4d2140c1851a2362_South-Africa-Ngala-Safari-Lodge-Outdoor-view-of-evening.`, alt: "Dinner by the pool at Ngala Safari Lodge at dusk", w: 1600, h: 1067 } },
    ],
    links: [
      { label: "Wild & Co Safaris", href: "/safaris", line: "Private, advisor-led safaris across Africa." },
      { label: "South Africa", href: "/destinations/africa/south-africa", line: "Every stay and reserve the house has vetted in South Africa." },
      { label: "Wild Together at Monwana", href: "/journal/monwana-couples-first-safari", line: "James's wife's first safari, in Thornybush." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road, safaris since 2011." },
    ],
    keywords: ["African safari planning", "Wild & Co Safaris", "private African safaris", "luxury safari planning", "South Africa safari", "Tswalu Kalahari", "experienced safari planner", "personalized African safari", "safari guide"],
    about: ["African safari planning", "Tswalu Kalahari", "Wild & Co Safaris", "Safari guiding"],
    oldUrl: "/memoir/africa-inspired-wild-and-co-safaris",
    approved: true, // James, 27 Oct 2026
  },
  "monwana-couples-first-safari": {
    slug: "monwana-couples-first-safari",
    ledgerId: "WED-2026-000013",
    shelf: "Captain's Log",
    title: "Wild Together: My Wife's First Safari at Monwana",
    seoTitle: "Monwana Safari Review: My Wife's First Safari in Thornybush",
    description: "Why intimate Monwana in Thornybush suited my wife's first safari, with practical advice for couples planning Greater Kruger: nights, seasons, flights and what to ask.",
    dek: "My wife's first safari reminded me that the wild becomes new when you share it. Why this small Thornybush lodge works so well for couples, and what first-timers should know.",
    answer: "Monwana suits a couple's first safari because it is small: six suites and a villa for 24 guests at most, open vehicles that carry no more than six, and twice-daily drives with a guide and tracker in Thornybush, on an unfenced boundary with Greater Kruger. Stay three nights at least; four is better. Hoedspruit is about 45 minutes away.",
    place: "Monwana · Thornybush · South Africa",
    trip: "May 2026",
    published: "2026-09-15",
    modified: "2026-10-27",
    hero: { url: `${J}/james-miriam-game-drive.jpg`, alt: "James Papagno and his wife in a Monwana game vehicle on Thornybush, morning light", w: 2576, h: 1932, credit: "Photograph: our Monwana guide" },
    film: {
      id: "YR_8uiBObZ4",
      title: "Wild Together: My Wife's First Safari — Monwana Lodge, Thornybush, South Africa",
      description: "From Wild Together, James and Miriam's own series. My wife's first safari, filmed on location at Monwana in Thornybush Private Game Reserve, Greater Kruger: the intimate, guide-led stay we recommend to couples and honeymooners on a first safari. Film by Felix Studios and Monwana.",
      uploadDate: "2026-09-23",
      after: "why-did-i-choose-monwana-for-my-wife-s-first-safari",
    },
    body: MONWANA_BODY,
    figures: [
      { after: "lead", layout: "pair", images: [
        { url: `${J}/miriam-first-drive.jpg`, alt: "James's wife wrapped in a blanket on the back row of the game vehicle on her first morning drive", w: 1932, h: 2576, caption: "Her first morning drive. The blankets are not for show.", credit: "Photograph: our Monwana guide" },
        { url: `${J}/coffee-stop-james.jpg`, alt: "James at the coffee stop beside the Monwana game vehicles on Thornybush", w: 1932, h: 2576, caption: "The coffee stop. A splash of Amarula is traditional, apparently.", credit: "Photograph: our Monwana guide" },
      ] },
      { after: "what-changes-when-you-share-a-safari-as-a-couple", layout: "bleed", images: [{ url: hi(`${MORE}/more-main-lodge-05`, false), alt: "Monwana's main lodge reflected in the dam at dusk, Thornybush", w: 3000, h: 2000, caption: "The main lodge at dusk.", credit: "Photograph: Monwana" }] },
      { after: "what-is-monwana-actually-like", layout: "pair", images: [
        { url: hi(`${MORE}/more-villa-16`, false), alt: "The exclusive-use villa at Monwana under its thatched gable", w: 3000, h: 2000, caption: "The villa: your own house, your own vehicle.", credit: "Photograph: Monwana" },
        { url: `${J}/main-lodge-interior.jpg`, alt: "The main lodge at Monwana with a telescope by the door and the bar beyond", w: 1932, h: 2576, caption: "Inside the main lodge. The telescope is for later." },
      ] },
      { after: "does-a-quieter-private-reserve-mean-less-wildlife", layout: "tall", images: [
        { url: `${J}/lion-on-the-road-poster.jpg`, video: `${J}/lion-on-the-road.mp4`, alt: "A male lion walking down the sand road towards the game vehicle at dawn on Thornybush", w: 720, h: 1280, caption: "Dawn on Thornybush. He had the road; we had the good sense to wait." },
        { url: `${J}/lion-thornybush.jpg`, alt: "A male lion resting in the grass in early light on Thornybush", w: 1512, h: 2016, caption: "Later, close enough to count the scars." },
      ] },
      { after: "how-many-nights-should-couples-stay-at-monwana", layout: "tall", images: [
        { url: `${J}/nyala-plunge-pool.jpg`, alt: "A nyala ewe and her calf grazing beside the suite's plunge pool at Monwana", w: 1932, h: 2576, caption: "Midday visitors at the plunge pool." },
        { url: `${J}/miriam-suite-afternoon.jpg`, alt: "James's wife resting in their suite at Monwana between drives", w: 1932, h: 2576, caption: "The afternoon pause, taken seriously.", credit: "Photograph: our Monwana guide" },
      ] },
      { after: "what-should-first-time-safari-travelers-expect-each-day", layout: "pair", images: [
        { url: `${J}/breakfast-deck.jpg`, alt: "Breakfast on the deck at Monwana: fruit, honeycomb, preserves and pastries", w: 1932, h: 2576, caption: "Breakfast after the morning drive." },
        { url: hi(`${MORE}/more-main-lodge-39`, false), alt: "Guests at dinner on the Monwana deck by the fire under the trees", w: 3000, h: 2000, caption: "Dinner, outside.", credit: "Photograph: Monwana" },
      ] },
      { after: "when-is-the-best-time-to-visit-thornybush", layout: "bleed", images: [{ url: `${J}/sundowner-tree.jpg`, alt: "A bird in a dead tree silhouetted against the sunset over Thornybush", w: 2016, h: 1512, caption: "Sundowner, Thornybush. May, dry season." }] },
      { after: "is-monwana-right-for-every-couple", layout: "wide", images: [{ url: hi(`${MORE}/more-monwana-og`), alt: "The boardwalk over the water garden to the entrance of Monwana", w: 1976, h: 1317, caption: "The way in.", credit: "Photograph: Monwana" }] },
    ],
    pull: { text: "Safari had already taught me how to look at the wild. Watching my wife discover it taught me how much more we see when wonder is shared.", after: "what-did-my-wife-s-first-safari-teach-me", image: LION_PRINT },
    close: "James Papagno",
    faqs: [
      { q: "Is Monwana good for a first safari?", a: "Yes. Its small guest capacity, vehicles limited to six guests and guided twice-daily drives can make the experience approachable and personal. Wildlife sightings can never be guaranteed." },
      { q: "How many nights should a couple spend at Monwana?", a: "Three nights is a practical minimum. Four nights offers a better balance of game drives, rest and flexibility." },
      { q: "Is Monwana inside Kruger National Park?", a: "No. Monwana is in Thornybush Nature Reserve, which shares an unfenced boundary with the Greater Kruger ecosystem." },
      { q: "Can couples request a private safari vehicle?", a: "Private vehicle arrangements may be available, and the exclusive-use villa includes a private safari setup according to current lodge information. Confirm availability and cost for the specific booking." },
      { q: "What is the best season for Monwana?", a: "The lodge operates year-round. May through September is generally drier with thinner vegetation; October through April is warmer, greener and particularly rewarding for birding." },
      { q: "How far is Monwana from Hoedspruit Airport?", a: "The lodge currently states approximately 45 minutes by road and provides complimentary airport transfers. Confirm this with the final flight itinerary." },
      { q: "Is Thornybush a malaria area?", a: "Yes. The lodge describes the area as low risk, but travelers should seek current advice from a qualified medical professional about prevention and medication." },
      { q: "Can children stay at Monwana?", a: "Current lodge guidance permits children aged ten and older in the lodge suites. The exclusive-use villa welcomes children of all ages. Reconfirm age policies before booking." },
    ],
    stays: [{ slug: "monwana-thornybush", name: "Monwana", line: "Thornybush, Greater Kruger · six suites and a villa", note: "Vetted in person by James, May 2026. The suites, the rates, the film and his verdict are on the stay page.", image: { url: hi(`${MON}/elephant-thornybush-monwana`), alt: "An elephant bull on the Thornybush reserve near Monwana", w: 1920, h: 1281 } }],
    links: [
      { label: "Monwana, the stay", href: "/stays/monwana-thornybush", line: "Suites, rates, the film and James's verdict." },
      { label: "South Africa", href: "/destinations/africa/south-africa", line: "Every stay and reserve the house has vetted in South Africa." },
      { label: "Wild & Co Safaris", href: "/safaris", line: "Private guided safaris, built around the right lodges." },
      { label: "Meet James", href: "/about/founder", line: "Forty-four years on the road, safaris since 2011." },
    ],
    keywords: ["Monwana safari review", "couples safari South Africa", "Thornybush safari", "first safari in South Africa", "Greater Kruger safari lodge", "private game reserve for couples", "luxury safari for couples", "Monwana Game Lodge", "South Africa honeymoon safari"],
    about: ["Monwana", "Thornybush Nature Reserve", "Greater Kruger", "Couples safari"],
    oldUrl: "/memoir/monwana-couples-first-safari",
    approved: true, // James, 27 Oct 2026
    youtube: "https://www.youtube.com/watch?v=YR_8uiBObZ4",
  },
};

export const POST_LIST = Object.values(POSTS).sort((a, b) => b.published.localeCompare(a.published));
export const postsForStay = (slug: string) => POST_LIST.filter((p) => p.stays.some((s) => s.slug === slug));
export const journalPath = (slug: string) => `/journal/${slug}`;

/**
 * Who to credit for a Journal photograph. Partner photos carry their own credit.
 * Photos from James's own camera (served from /journal/) are credited to him,
 * except the ones he appears in, which are credited to the house.
 */
export function photoCredit(img: { url: string; alt: string; credit?: string }): string | undefined {
  if (img.credit) return img.credit;
  if (img.url.startsWith("/journal/")) return /\bJames\b(?!'s)/.test(img.alt) ? "James Wild & Co" : "Photograph: James Papagno";
  return undefined;
}
