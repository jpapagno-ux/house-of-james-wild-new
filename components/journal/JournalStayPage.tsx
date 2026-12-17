import { vettingLabel } from "@/lib/ledger/status";
import Link from "next/link";
import { undash } from "@/lib/content/ships/types";
import RATE_CARD_STAYS from "@/lib/booking-live/rate-card-stays.json";
import experiencePhotos from "@/lib/journal-style/experience-photos.json";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/ledger/SiteHeader";
import Breadcrumbs from "@/components/ledger/Breadcrumbs";
import JsonLd from "@/components/ledger/JsonLd";
import SaveToFolio from "@/components/booking-live/SaveToFolio";
import LiveHostPanel from "@/components/record/LiveHostPanel";
import CallingCard from "@/components/record/CallingCard";
import WhyFilm from "@/components/record/WhyFilm";
import RoomTypes from "@/components/stay/RoomTypes";
import PathwayStamp from "@/components/pathways/PathwayStamp";
import FollowThePathway from "@/components/pathways/FollowThePathway";
import { PathwayChips } from "@/components/pathways/Pathway";
import { onPathway, pathwayStays } from "@/lib/content/pathways";
import { PATHWAYS_ON, pathwayHref } from "@/lib/content/pathways/flag";
import Inclusions from "@/components/booking/Inclusions";
import BookingPanel from "@/components/booking/BookingPanel";
import RateCardSection from "@/components/booking/RateCardSection";
import LiveRatesBand from "@/components/record/LiveRatesBand";
import { PRICED } from "@/lib/content/priced-stays";
import { cardFor } from "@/lib/content/rate-cards";
import { KIND as HOST_KIND } from "@/components/record/HostPanel";
import Signature from "@/components/record/Signature";
import IggiPanel from "@/components/iggi/IggiPanel";
import { whoPlansSchema } from "@/components/advisor/WhoPlans";
import type { ChartData } from "@/components/destination/LedgerChart";
import { CHART_COSTA_RICA } from "@/lib/charts/costa-rica";
import { CHART_SOUTH_AFRICA } from "@/lib/charts/south-africa";
import LIB_CHARTS from "@/lib/charts/countries.json";
import { FLAGS } from "@/lib/booking-live/flags";
import { IGGI_ON } from "@/lib/iggi/flag";
import { CHOSEN } from "@/lib/content/voice/chosen";
import { regionBySlug } from "@/lib/content/regions";
import { staysIn } from "@/lib/content/stays";
import { isBuilt } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";
import { graph, imageObject, lodging } from "@/lib/schema";
import { entryNo } from "@/lib/volumes";
import { campCopy, campFeatures, day, journalStay, money, rateHeld, pct, span, SECTION_LABEL, SECTION_ORDER, type SectionKey } from "@/lib/journal-style/stay";
import { JournalDetail, JournalExperiences, JournalHero, JournalJumpRow, JournalMap, JournalOffers, JournalOverview, JournalQuestions, JournalReserve, JournalRooms, Postcard, SectionHead, StickyBar, PhotoViewer, PhotoLink, PhotoStrip, DatesBar, PickRoom, RequestForm } from "./journal-style";
import type { OfferRow } from "./JournalOffers";
import { SampleBody, SampleExpect, SampleHero, SampleSwitch, type Variant } from "./samples/SampleStayPage";
import TalkSheet, { TalkButton, TalkRow } from "./TalkSheet";
import RESERVE_PAGES from "@/lib/journal-style/reserves.json";
import { KIND_LABEL, campHref, campStatus, reserveFrom, usd, type Reserve, type ReserveCamp } from "@/lib/content/reserves";
import type { StayData } from "@/lib/content/stays";
import { GATHERINGS, gatheringPath, gatheringRecord, pathwaySlugOf, sleepsLine, teamOf, type Gathering } from "@/lib/content/gatherings";
import GatheringTeam from "./GatheringTeam";
import { ShipLog, VoyageChoices, VoyageDates, VoyageDays, VoyageDecks, VoyageExplore, VoyageIncluded, VoyageMore, VoyagePairs, VoyageWaters } from "./JournalVoyage";
import VoyageGallery from "./VoyageGallery";
import { cabinFare, usd as vusd, VOYAGE_GALLERY, voyageExpect, VOYAGE_INTROS, voyageGlance, voyageRecord, type VoyageCtx } from "@/lib/journal-style/voyage";
import { shipBySlug } from "@/lib/content/ships";
import { shipMap } from "@/lib/content/ships/maps";

// JWC-STYLE-01, Stages 1 to 9: the Modern Journal stay page, for the pilot's sample stays only (lib/journal-style/
// pages.json). It is reached through the flag or the ?journal=1 preview switch (next.config.ts rewrites); the live
// /stays/<slug> page and everything it uses are untouched. Reads the record through the existing loaders; the map,
// Iggi, the host panel, the save control and the enquiry link are the house's own components, used as they are.
const CHARTS: Record<string, ChartData> = { "costa-rica": CHART_COSTA_RICA, "south-africa": CHART_SOUTH_AFRICA };
const no = (n: number) => String(n).padStart(2, "0");

// sample: one of the three preview-only layout samples (James, 22 Nov 2026); absent on every real page, which is unchanged
// A live call with James where no host is ready: he takes the call, then hands the lead to an advisor (James, 23 Nov 2026).
// The house link in use across the site; replace when James sets his own.
const JAMES_CALL = "https://calendly.com/jameswildco/meet-your-host";

// reserve (Stage 10, James, 26 Nov 2026): an African reserve's own record on the locked template, its lodges and private
// residences together as one row of cards in the rooms' place, each card entering that lodge's page.
// camp (Stage 10): one lodge or residence on a reserve, its suites as the rooms, the other lodges beneath them.
export default function JournalStayPage({ slug, sample, preview = false, reserve, camp, gathering, voyage }: { /** Volume IV: a ship or one of her voyages, on the same template (JWC-STYLE-01 for Voyages, preview) */ voyage?: VoyageCtx; /** Volume III: a family or group residence (lib/content/gatherings), the same template with the offer told for a group */ gathering?: Gathering; slug: string; sample?: Variant; /** the layout switch strip, on the preview samples only */ preview?: boolean; reserve?: Reserve; camp?: { reserve: Reserve; camp: ReserveCamp; record: StayData } }) {
  const v0 = journalStay(slug, camp?.record ?? (gathering ? gatheringRecord(gathering) : voyage ? voyageRecord(voyage) : undefined));
  if (!v0) notFound();
  const v = gathering ? gatheringView(v0, gathering) : voyage ? voyageView(v0, voyage) : v0;
  const { s, rates, offers, planHref } = v;
  const path = voyage ? voyage.path : gathering ? gatheringPath(gathering) : reserve ? `/safaris/${reserve.slug}` : camp ? (campHref(camp.reserve, camp.camp) ?? `/safaris/${camp.reserve.slug}`) : v.path;
  const reserveName = camp ? camp.reserve.name : null;
  const region = s.regionSlug ? regionBySlug(s.regionSlug) : undefined;
  const countryPath = region && s.countrySlug ? `/destinations/${region.slug}/${s.countrySlug}` : null;
  const trail = voyage ? [{ name: "Home", path: "/" }, { name: "Voyages", path: "/voyages" }, ...(voyage.timeless ? [{ name: "Timeless Voyages", path: "/voyages/timeless-voyages" }] : []), { name: voyage.ship.name, path: voyage.shipHref }, ...(voyage.itinerary ? [{ name: s.name, path }] : [])] : gathering ? [{ name: "Home", path: "/" }, { name: "Gatherings", path: "/gatherings" }, { name: s.name, path }] : camp ? [{ name: "Home", path: "/" }, { name: "Safaris", path: "/safaris" }, { name: reserveName as string, path: `/safaris/${camp.reserve.slug}` }, { name: s.name, path }] : reserve ? [{ name: "Home", path: "/" }, { name: "Safaris", path: "/safaris" }, { name: s.name, path }] : [{ name: "Home", path: "/" }, { name: "Stays", path: "/stays" }, ...(region && isBuilt(`/destinations/${region.slug}`) ? [{ name: region.name, path: `/destinations/${region.slug}` }] : []), ...(countryPath && isBuilt(countryPath) ? [{ name: s.country as string, path: countryPath }] : []), { name: s.name, path }];
  const chart = s.countrySlug ? CHARTS[s.countrySlug] ?? (LIB_CHARTS as unknown as Record<string, ChartData>)[s.countrySlug] : undefined;
  const hasMap = !!(s.coords && chart);

  // Savings (Stage 5): only what is live. The Ledger's own offers first, then the promotion printed on the rate card.
  const offerRows: OfferRow[] = [
    ...offers.map((o) => ({ key: o.id, eyebrow: o.program, headline: o.headline, dates: o.travel.text, terms: o.conditions ?? null, ref: `${o.id} · checked ${day(o.checked, true)}`, stamp: "Live" })),
    ...(rates?.promo ? [{ key: "rate-card", eyebrow: "On the rate card", headline: rates.promo, dates: rates.window ? `Read for ${span(rates.window.from, rates.window.to)}.` : null, terms: "Shown on every room ticket as a struck rate, as filed on the rate card.", ref: `Rate card · read ${day(rates.checked, true)}`, stamp: "Rate" }] : []),
  ];
  const heroOffer = offers[0] ? { headline: offers[0].headline, until: day(offers[0].travel.to, true), untilShort: day(offers[0].travel.to, true).replace(/ \d{4}$/, "") } : null;
  const basis = rates ? `per room, per night · before ${pct(rates.tax)} tax` : "";
  const fromLine = rates?.from ? <>{rates.promo && rates.from.now < rates.from.list && <span className="hidden sm:inline"><s>{money(rates.from.list)}</s>{" "}</span>}From {money(rates.from.now)}<span className="hidden sm:inline"> per room, per night{rates.promo ? ` · ${rates.promo}` : ""}</span><span className="sm:hidden"> a night</span></> : s.ledgerId ?? undefined;

  // The reservation slip (Stage 8): a worked sample from the filed card, the first room, for the dates the card was read for.
  // Rule 12: a stay that can be booked today keeps that path, through the house's own booking components and links,
  // exactly as the stay page uses them. Nothing here changes booking or checkout; it only places what exists.
  const priced = s.engine ? PRICED[s.slug] : undefined;
  const hostHref = v.hostReady ? "#host" : undefined;
  // Check availability only where a rate card is filed (James, 23 Nov 2026): no dead ends on stays the house quotes by hand.
  const live = FLAGS.quotes && (RATE_CARD_STAYS.stays as string[]).includes(s.slug) ? (
    <div className="flex flex-wrap items-center gap-4"><Link href={`/booking/property/${s.slug}`} className="ledger-btn ledger-btn--house">Check availability</Link><p className="text-[13.5px] text-stone-text">Live rates and rooms for your dates.</p></div>
  ) : priced ? (
    <><Inclusions name={s.name} included={priced.included} excluded={priced.excluded} policies={priced.policies} /><BookingPanel hostHref={hostHref} property={s.engine as string} name={s.name} rooms={priced.rooms} included={priced.included} excluded={priced.excluded} policies={priced.policies} /></>
  ) : s.engine ? (
    <LiveRatesBand property={s.engine} name={s.name} />
  ) : cardFor(`stay:${s.slug}`) ? (
    <RateCardSection pageKey={`stay:${s.slug}`} name={s.name} photo={s.hero as string} hostHref={hostHref} />
  ) : null;
  // Wild Pathways: the stay's approved pathway gives the page its second colour (the bar under the hero, the section
  // rules, the stamp, the chips, the bar's top edge). Only an approved classification shows, and only with the flag on.
  const pw = PATHWAYS_ON ? pathwayStays().find((r) => r.slug === pathwaySlugOf(s.slug)) ?? null : null;
  const pwScope = pw ? `pathway-${pw.primary.id.slice(-2)}` : "";
  // Rooms (James, 20 Nov 2026): every room carries a photograph and what it includes, from the house room library.
  // A priced stay keeps its rate-card rooms and takes the library's photograph and features for the same room; a
  // stay with no rate on file shows the library's rooms with "Rate on enquiry". No rate-card figure is read from the library; a room may carry a price the hotel
  // publishes on its own site, filed there at James's request (21 Nov 2026) and printed with its own basis line.
  const libRow = (l: (typeof v.lib.rooms)[number]) => ({ facts: l.facts, lede: l.lede, features: l.features, flag: l.plungePool ? "Plunge pool" : undefined, photo: l.photos[0] ? { url: l.photos[0], alt: `${l.name} at ${s.name}${s.country ? `, ${s.country}` : ""}` } : null });
  const roomRows = rates
    ? rates.rooms.map((r) => { const l = v.lib.find(r.name); const x = l ? libRow(l) : null; return { name: r.name, sleeps: r.sleeps, list: money(r.list), now: r.now < r.list ? money(r.now) : null, ...(x ?? {}), photo: r.photo ?? x?.photo ?? null, action: <PickRoom slug={s.slug} room={r.name} reserveHref="#reserve" /> }; })
    : v.lib.rooms.map((l) => ({ name: l.name, sleeps: l.sleeps, list: l.from ? money(l.from.amount) : null, now: null, basis: l.from?.basis, ...libRow(l), action: <PickRoom slug={s.slug} room={l.name} reserveHref="#reserve" /> }));
  // Stage 10: the reserve's lodges first, then its private residences; a residence is quoted for exclusive use, so its
  // card carries no per person figure. Each card leads with the photograph chosen by eye in reserves.json, else the lodge's own.
  const cardShots = ((RESERVE_PAGES.cards as Record<string, Record<string, { url: string; alt: string }>>)[reserve?.slug ?? ""]) ?? {};
  const resFrom = reserve ? reserveFrom(reserve) : null;
  const campRows = reserve ? [...reserve.camps].sort((a, b) => Number(a.kind === "residence") - Number(b.kind === "residence")).map((c) => {
    const href = campHref(reserve, c);
    const mark = campStatus(reserve, c);
    const froms = rateHeld(reserve.slug, c.slug) ? [] : c.rooms.map((m) => m.from).filter((x): x is number => !!x);
    // a residence's filed figure is for the whole house a night (James, 26 Nov 2026: Fish Eagle's US$16,648 is the villa price)
    const from = froms.length ? Math.min(...froms) : null;
    const suites = c.rooms.reduce((a, m) => a + (m.quantity ?? 0), 0);
    const shot = cardShots[c.slug] ?? (c.hero ? { url: c.hero, alt: `${c.name} at ${s.name}` } : null);
    const cc = campCopy(reserve.slug, c);
    const lede = undash((cc.description || cc.intro).replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s/)[0] ?? "") || null;
    return {
      name: c.name, sleeps: null, list: from ? usd(from) : null, now: null, basis: c.kind === "residence" ? "per night, the whole residence" : "per person, per night",
      facts: [KIND_LABEL[c.kind], ...(c.kind === "residence" ? ["Exclusive use"] : suites ? [`${suites} suites`] : c.units[0] ? [c.units[0]] : [])],
      lede, features: campFeatures(c.features).slice(0, 3), flag: mark ? `${mark.status === "founder_returned" ? "Founder favorite" : "Founder vetted"}${mark.date ? ` ${mark.date.slice(0, 4)}` : ""}` : undefined, photo: shot,
      action: href ? <Link href={href} className="ledger-btn-ghost">Enter {c.name}</Link> : <a href="#reserve" className="ledger-btn-ghost">Ask about {c.name}</a>,
    };
  }) : [];
  const lodge = camp?.camp;
  // a residence with no suite filed (Hinkwenu) still gets its one card, so the other lodges on the reserve sit beneath it
  const lodgeRooms = lodge ? (lodge.rooms.length ? lodge.rooms : [{ name: lodge.kind === "residence" ? "The Residence, exclusive use" : lodge.name, capacity: null, quantity: null, beds: lodge.units[0] ?? null, from: null, currency: "USD", basis: null, photos: lodge.hero ? [lodge.hero] : [] }]) : [];
  const held = camp ? rateHeld(camp.reserve.slug, camp.camp.slug) : false;
  const suiteRows = camp && lodge ? lodgeRooms.map((m) => ({
    name: m.name, sleeps: m.capacity ?? null, list: m.from && !held ? usd(m.from) : null, now: null,
    basis: lodge.kind === "residence" ? "per night, the whole residence" : "per person, per night",
    facts: [...(m.quantity ? [`${m.quantity} on the ${lodge.kind === "residence" ? "residence" : "lodge"}`] : []), ...(m.beds ? [m.beds] : [])],
    lede: null, features: [] as string[], photo: m.photos[0] ? { url: m.photos[0], alt: `${m.name} at ${s.name}, ${reserveName}` } : null,
    action: <a href="#reserve" className="ledger-btn-ghost">Plan this suite</a>,
  })) : [];
  const lodgeFrom = lodge && !held ? (() => { const f = lodge.rooms.map((m) => m.from).filter((x): x is number => !!x); return f.length ? Math.min(...f) : null; })() : null;
  const others = camp ? camp.reserve.camps.filter((c) => c.slug !== camp.camp.slug).map((c) => ({ c, href: campHref(camp.reserve, c) })) : [];
  // Gatherings: "Where everyone sleeps", the whole house first, each room with who it suits (James's own fit line).
  const shotFor2 = (name: string) => { const w = name.toLowerCase().replace(/^the\s+/, "").split(/[^a-z]+/).filter((x) => x.length > 3 && !/whole|room|suite|house|villa/.test(x)); return w.length ? v.photos.find((p) => w.every((x) => p.alt.toLowerCase().includes(x))) ?? null : null; };
  const houseRows = gathering ? [...gathering.rooms].sort((a, b) => Number(!!b.whole) - Number(!!a.whole)).map((r) => {
    const shot = r.whole ? v.frames[0] : shotFor2(r.name);
    return {
      name: r.name, sleeps: r.sleeps && /^\d+$/.test(r.sleeps) ? Number(r.sleeps) : null, list: null, now: null, basis: r.whole ? "the whole house, quoted for your dates" : "",
      facts: [...(r.bedrooms ? [`${/bedroom/i.test(r.bedrooms) ? r.bedrooms : `${r.bedrooms} ${r.bedrooms === "1" ? "bedroom" : "bedrooms"}`}`] : []), ...(r.sleeps ? [`Sleeps ${r.sleeps}`] : []), ...(r.count && r.count !== "1" ? [`${r.count} of them`] : [])],
      lede: r.inside, features: r.fit ? [`Who it suits: ${r.fit}`] : [], flag: r.whole ? "Whole house" : undefined, photo: shot ? { url: shot.url, alt: shot.alt } : null,
      action: <a href="#reserve" className="ledger-btn-ghost">{r.whole ? "Plan the whole house" : `Plan with ${r.name}`}</a>,
    };
  }) : [];
  // Voyages: the ship's own cabins or suites, each with its photograph, size, beds and deck, and the lowest fare on the
  // sailings shown (or the nightly rate where the operator prices a cabin by the night).
  const cabinRows = voyage ? voyage.ship.cabins.map((c) => { const f = cabinFare(c, voyage); return {
    name: c.type, sleeps: null, list: f ? vusd(f.amount) : null, now: null, basis: f ? `From · ${f.basis}` : undefined,
    facts: [c.size, c.count ? `${c.count} aboard` : null, c.deck].filter((x): x is string => !!x).map((x) => x.replace(/\s*[\u2013\u2014]\s*/g, ", ")),
    lede: c.beds, features: c.features.slice(0, 3), photo: c.image ? { url: c.image.url, alt: c.image.alt } : null,
    action: <a href="#dates" className="ledger-btn-ghost">See the sailings</a>,
  }; }) : [];
  const r0 = rates?.rooms[0];
  const nights = rates?.window?.nights ?? 0;
  const slip = rates && r0 && rates.window && nights > 0 ? (() => {
    const gross = r0.list * nights, net = r0.now * nights, tax = Math.round(net * rates.tax * 100) / 100;
    return {
      fields: [["Arrive", day(rates.window.from)], ["Depart", day(rates.window.to)], ["Guests", "2 adults"], ["Room", r0.name]] as [string, string][],
      lines: [
        { label: `${nights} nights at ${money(r0.list)}`, value: money(gross) },
        ...(net < gross && rates.promo ? [{ label: `Saving · ${rates.promo}`, value: `−${money(gross - net)}`, saving: true }] : []),
        { label: `${s.country ?? "Local"} sales tax, ${pct(rates.tax)}`, value: money(tax) },
        { label: "Deposit due", value: "in your quote" },
      ],
      totalLabel: "Sample total, with tax", total: money(Math.round((net + tax) * 100) / 100),
      note: `Sample figures from the public rate card, read ${day(rates.checked, true)} and re-checked when you ask. ${s.name} is not on the house's live booking engine, so this button sends a request, not a payment.`,
    };
  })() : null;

  const steps = voyage ? [
    { title: "Choose your sailing", line: "Pick a date from Dates & Fares, or tell the house when you can travel." },
    { title: `Choose your ${voyage.basis.startsWith("per suite") ? "suite" : "cabin"}`, line: "Every one that fits your party, with its published fare." },
    { title: "Read the quote", line: "Taxes, port fees and the deposit, before you commit to anything." },
    { title: "Hold your place", line: `The house confirms with ${voyage.ship.operator} and writes back with your quote.` },
  ] : [
    { title: "Choose dates and guests", line: "Tell the house when, and who is travelling." },
    { title: "Choose your room", line: "Every room that fits your party, with its rate." },
    { title: "Read the quote", line: "Every tax and the deposit, before you commit to anything." },
    { title: "Request these dates", line: `The house confirms with ${s.name} and writes back with a quote.` },
    ...(v.hostReady ? [{ title: "Or meet the host first", line: `One live call with the host and an advisor${v.host.host?.seats ? `, up to ${v.host.host.seats} of you` : ""}.` }] : []),
  ];
  const features = [
    ...(s.features.paras[0] ? [{ title: "Features", body: s.features.paras[0] }] : []),
    ...(s.facts.signature_experiences ? [{ title: "Signature experiences", body: s.facts.signature_experiences }] : []),
    ...(s.facts.who_its_for ? [{ title: "Who it is for", body: s.facts.who_its_for }] : []),
    ...(s.onlyHere.length ? [{ title: "Only here", body: s.onlyHere.join(" ") }] : []),
  ];
  const reasons = s.why.filter((w) => w.title).map((w) => ({ title: w.title as string, body: w.body }));

  // Sections are numbered in the order they print, so a dropped section never leaves a gap.
  let n = 0;
  const N = { rooms: rates || v.lib.rooms.length ? no(++n) : "", exp: no(++n), detail: features.length || reasons.length ? no(++n) : "", offers: offerRows.length ? no(++n) : "", reserve: no(++n), map: hasMap ? no(++n) : "", questions: s.faqs.length ? no(++n) : "" };
  const jump: [string, string][] = [...(reasons.length ? [["Why we vetted it", "why"] as [string, string]] : []), ...(v.video ? [["Film", "film"] as [string, string]] : []), ...(rates || v.lib.rooms.length || v.roomData || s.rooms.paras.length || s.rooms.items.length ? [["Rooms", "rooms"] as [string, string]] : []), ["Experiences", "experiences"], ...(offerRows.length ? [["Offers", "offers"] as [string, string]] : []), ["Reserve", "reserve"], ...(v.hostReady ? [["Meet the host", "host"] as [string, string]] : []), ...(hasMap ? [["Map", "location"] as [string, string]] : []), ...(s.faqs.length ? [["Questions", "questions"] as [string, string]] : [])];
  const sign = CHOSEN["signoff-4"];
  const inSection = (k: SectionKey) => v.photos.filter((p) => p.section === k);
  const roomNames = voyage ? cabinRows.map((r) => r.name) : camp ? suiteRows.map((r) => r.name) : reserve ? campRows.map((r) => r.name) : roomRows.length ? roomRows.map((r) => r.name) : v.roomData?.rooms.map((r) => r.name) ?? [];
  const strip = (k: SectionKey, label: string) => { const list = inSection(k); return list.length ? <PhotoStrip tab={k} photos={list.map((p) => ({ url: p.url, alt: p.alt }))} total={list.length} label={label} /> : null; };

  // experience cards with no photograph of their own take one from the stay's described photographs, in turn
  // a card takes a photograph only when its description names the same thing as the card's title (James, 20 Nov 2026)
  const STOP = new Set(["tour", "tours", "with", "from", "that", "this", "your", "private", "guided", "national", "park", "class", "classes", "experience", "experiences", "visit", "trip", "trips", "local", "night", "half", "full", "into", "over", "through", "forest", "nearby", "explore", "follow", "trail", "trails", "walk", "walks", "hike", "wild", "pine", "mountain", "ridge", "reef", "barrier", "belize", "island", "maya", "beach", "boat", "ride", "away", "book", "take", "straight", "minute", "reserve", "falls", "swimming", "pools"]);
  const stem = (w: string) => w.replace(/(ing|es|s)$/, "");
  const usedShots = new Set<string>();
  const shotFor = (title: string) => {
    const words = title.toLowerCase().replace(/[^a-z ]/g, " ").split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)).map(stem).filter((w) => w.length > 3);
    // first the photograph chosen by eye for this card (lib/journal-style/experience-photos.json); then a described experience photograph that names the activity
    const picked = (experiencePhotos as unknown as Record<string, Record<string, string>>)[s.slug]?.[title];
    const hit = (picked ? v.photos.find((p) => !usedShots.has(p.url) && (p.url.split("?")[0].split("/").pop() ?? "").replace(/\.[a-z0-9]{3,4}$/i, "") === picked) : undefined)
      ?? v.photos.find((p) => p.section === "experiences" && !usedShots.has(p.url) && words.some((w) => p.alt.toLowerCase().split(" at ")[0].includes(w)));
    if (hit) usedShots.add(hit.url);
    return hit ?? null;
  };
  // cards that carry a photograph lead the row, so the row opens on pictures; the rest keep their filed order
  const experienceCards = v.experiences.map((x) => { if (x.image) return x; const m = shotFor(x.title); return m ? { ...x, image: m.url, alt: m.alt } : x; }).map((x, i) => ({ x, i })).sort((p, q) => Number(!!q.x.image) - Number(!!p.x.image) || p.i - q.i).map(({ x }) => x);
  // James, 21 Nov 2026: the pathway entrance is the house design for every stay with an approved pathway, each in its own colour
  const wow = !!pw;
  const wowCss = wow ? `.journal-style #journal-hero{background:color-mix(in srgb,var(--jw-path) 62%,#0b0e0c)!important}.journal-style #journal-hero span[aria-hidden].absolute.inset-0:not(.flex){background:linear-gradient(180deg,rgba(26,24,22,.45) 0,rgba(26,24,22,.03) 12svh,rgba(26,24,22,.03) 36svh,color-mix(in srgb,color-mix(in srgb,var(--jw-path) 62%,#0b0e0c) 38%,transparent) 46svh,color-mix(in srgb,color-mix(in srgb,var(--jw-path) 62%,#0b0e0c) 86%,transparent) 56svh,color-mix(in srgb,var(--jw-path) 62%,#0b0e0c) 62svh,color-mix(in srgb,var(--jw-path) 62%,#0b0e0c) 100%)!important}.journal-style #journal-hero h1{text-shadow:0 1px 16px rgba(0,0,0,.45)}.journal-style #journal-hero p{text-shadow:0 1px 10px rgba(0,0,0,.55)}@media(min-width:768px){.journal-style #journal-hero span[aria-hidden].absolute.inset-0:not(.flex){background:linear-gradient(180deg,rgba(26,24,22,.5) 0%,rgba(26,24,22,.1) 24%,rgba(26,24,22,.1) 46%,color-mix(in srgb,var(--jw-path) 22%,transparent) 72%,color-mix(in srgb,var(--jw-path) 62%,#0b0e0c) 100%)!important}}.journal-style #record-bar{background:color-mix(in srgb,var(--jw-path) 62%,#0b0e0c)!important;border-top-color:color-mix(in srgb,var(--jw-path) 70%,#fff)!important}.jw-hero-stamp{opacity:.95;filter:drop-shadow(0 1px 5px rgba(0,0,0,.5));animation:jw-stamp-in .9s cubic-bezier(.2,.9,.3,1.15) .5s both,jw-stamp-drift 7s ease-in-out 1.6s infinite alternate}@keyframes jw-stamp-in{0%{opacity:0;transform:scale(1.5) rotate(12deg)}55%{opacity:1;transform:scale(.96) rotate(-1deg)}100%{opacity:.9;transform:scale(1) rotate(0)}}@keyframes jw-stamp-drift{from{transform:translateY(0) rotate(0)}to{transform:translateY(3px) rotate(.8deg)}}@media(prefers-reduced-motion:reduce){.jw-hero-stamp{animation:none}}` : "";
  const offersEl = <JournalOffers no={N.offers} name={s.name} offers={offerRows} applyHref="#reserve" />;
  const reserveEl = (sl: typeof slip, lean = false) => (
    <JournalReserve no={N.reserve} steps={steps} slip={sl} live={live} reserve={{ label: "Plan a trip around it", href: planHref }} form={<RequestForm slug={s.slug} name={s.name} path={path} rooms={roomNames} />} save={<SaveToFolio slug={s.slug} name={s.name} inline />}
              folio={FLAGS.save && !lean ? (
                <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-5 border-t border-[color:var(--jw-keyline)] pt-8">
                  <div><p className="font-mono text-[10px] tracking-[0.24em] uppercase text-stone-text">Not booking today</p><p className="font-display font-medium text-[26px] text-graphite mt-1">Keep {s.name} in your Folio</p></div>
                  <SaveToFolio slug={s.slug} name={s.name} />
                </div>
              ) : undefined} />
  );
  const hostEl = v.hostReady && <LiveHostPanel pageKey={`stay:${s.slug}`} initial={v.host} stayName={s.name} kind={s.category === "lodge" ? "lodge" : "stay"} className="" />;
  const mapEl = hasMap && <JournalMap no={N.map} name={s.name} chart={chart as ChartData} pin={s.coords as { lat: number; lng: number }}
              others={(s.countrySlug ? staysIn(s.countrySlug) : []).filter((x) => x.coords && x.slug !== s.slug).map((x) => x.coords as { lat: number; lng: number })}
              rows={[...(s.airport ? [{ label: "Airport", value: s.airport }] : []), ...(s.airportDirections ? [{ label: "Transfer", value: s.airportDirections }] : []), ...(s.bestMonths ? [{ label: "Best months", value: s.bestMonths }] : [])]}
              note={s.bestMonthsNote} routes={v.routes.filter((r) => isBuilt(r.href))} />;
  const iggiEl = IGGI_ON && <IggiPanel ctx={{ entityType: voyage ? "voyage" : "stay", entitySlug: voyage ? voyage.slug : s.slug, countrySlug: s.countrySlug ?? null, ledgerId: s.ledgerId ?? null, sourcePage: path, volume: gathering ? "gatherings" : s.volumes?.[0] ?? "stays" }} heading={gathering ? `Ask Iggi about a gathering at ${s.name}` : `Ask Iggi about ${s.name}`} />;
  const questionsEl = <JournalQuestions no={N.questions} name={s.name} faqs={s.faqs} schema={s.faqs.length > 0 && s.reviewed} />;
  // the sample order, as a traveller asks: what to expect, any saving, where it is (Iggi first, then the map), how to book, questions
  // Rooms where no room cards are filed: the house room record, or the filed rooms text. Shared by both layouts.
  const roomsFallbackEl = roomRows.length ? null : v.roomData ? <div className="[&>section]:!mt-0 [&>section]:!border-t-0 [&>section]:!pt-0"><RoomTypes name={s.name} data={v.roomData} quote={null} /><DatesBar slug={s.slug} reserveHref="#reserve" />{inSection("rooms").length > 0 && <p className="mt-6"><PhotoLink tab="rooms">See all {inSection("rooms").length} room photographs</PhotoLink></p>}</div> : (s.rooms.paras.length > 0 || s.rooms.items.length > 0) ? (
              <section id="rooms" aria-label="Rooms" className="bg-white">
                <SectionHead label="Rooms" title="Where You'll Sleep" />
                {s.rooms.paras.length > 0 && <div className="mt-6 max-w-3xl space-y-4 text-[16px] leading-relaxed text-graphite">{s.rooms.paras.map((t) => <p key={t}>{t}</p>)}</div>}
                {s.rooms.items.length > 0 && <ul className="mt-6 max-w-3xl border-t border-[color:var(--jw-keyline)]">{s.rooms.items.map((t) => <li key={t} className="border-b border-[color:var(--jw-hairline)] py-3 font-display text-[19px] text-graphite">{t}</li>)}</ul>}
                <p className="mt-5 font-mono text-[10.5px] tracking-[0.22em] uppercase text-stone-text">Rate on enquiry · the house confirms it for your dates</p>
                <DatesBar slug={s.slug} reserveHref="#reserve" />
                {inSection("rooms").length > 0 && <p className="mt-6"><PhotoLink tab="rooms">See all {inSection("rooms").length} room photographs</PhotoLink></p>}
              </section>
  ) : null;
  const jumpS: [string, string][] = voyage ? [["Why it is here", "why"], [voyage.basis.startsWith("per suite") ? "Suites" : "Cabins", "rooms"], ["Deck plans", "decks"], ["Ashore & aboard", "expect"], ...(voyage.itineraries.length > 1 && !voyage.itinerary ? [["Voyages", "voyages"] as [string, string]] : [["Day by day", "itinerary"] as [string, string]]), ["Dates & fares", "dates"], ...(voyage.ship.inclusions.length ? [["Included", "included"] as [string, string]] : []), ["Reserve", "reserve"], ["The waters", "waters"], ...(s.faqs.length ? [["Questions", "questions"] as [string, string]] : [])] : [["Why it is here", "why"], ...(gathering ? [["Who sleeps where", "rooms"] as [string, string], ["Your team", "team"] as [string, string]] : camp ? [["Suites", "rooms"] as [string, string]] : reserve ? [["Lodges", "rooms"] as [string, string]] : roomRows.length || roomsFallbackEl ? [["Rooms", "rooms"] as [string, string]] : []), ["What to expect", "expect"], ...(offerRows.length ? [["Offers", "offers"] as [string, string]] : []), ...(hasMap ? [["Map", "location"] as [string, string]] : []), ["Reserve", "reserve"], ...(s.faqs.length ? [["Questions", "questions"] as [string, string]] : [])];
  const pwRow = pw && wow ? (
    <div className="-mx-5 md:-mx-10 px-5 md:px-10 py-5 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--jw-path) 16%, #fff), transparent)" }}>
              <p className="font-mono text-[10.5px] tracking-[0.24em] uppercase text-pathway-text">Wild Pathways · {pw.primary.setting}</p>
              <p className="font-display italic text-[22px] leading-tight text-graphite">{pw.primary.name}. <span className="not-italic font-sans text-[14px] text-stone-text">{pw.primary.line}</span></p>
              <PathwayChips primary={pw.primary} secondary={pw.secondary} hrefFor={(p) => pathwayHref(p.key)} />
            </div>
  ) : null;
  const crumbs = <div className="pt-6"><Breadcrumbs trail={trail} /></div>;
  return (
    <div className={`journal-style bg-white ${pwScope} ${sample ? "jw-sample" : ""}`}>
      {sample && <style>{`.journal-style.jw-sample #journal-hero span[aria-hidden].absolute.inset-0:not(.flex){background:linear-gradient(180deg,rgba(26,24,22,.5) 0,rgba(26,24,22,0) 20%,rgba(26,24,22,0) 52%,color-mix(in srgb,color-mix(in srgb,var(--jw-path,#1A1816) 62%,#0b0e0c) 55%,transparent) 76%,color-mix(in srgb,color-mix(in srgb,var(--jw-path,#1A1816) 62%,#0b0e0c) 90%,transparent) 100%)!important}.jw-sample .jw-stack>#experiences header h2::before{content:'';display:block;height:28px;width:50px;margin-bottom:14px;background:#2E2B28;-webkit-mask:url(/icons/field/mountain-sun.svg) left center/contain no-repeat;mask:url(/icons/field/mountain-sun.svg) left center/contain no-repeat}.jw-sample .jw-stack>#location header h2::before{content:'';display:block;height:28px;width:26px;margin-bottom:14px;background:#2E2B28;-webkit-mask:url(/icons/field/signpost.svg) left center/contain no-repeat;mask:url(/icons/field/signpost.svg) left center/contain no-repeat}.jw-sample .jw-stack>#offers header h2::before{content:'';display:block;height:28px;width:26px;margin-bottom:14px;background:#2E2B28;-webkit-mask:url(/icons/field/tag.svg) left center/contain no-repeat;mask:url(/icons/field/tag.svg) left center/contain no-repeat}.jw-sample .jw-stack>#reserve header h2::before{content:'';display:block;height:28px;width:24px;margin-bottom:14px;background:#2E2B28;-webkit-mask:url(/icons/field/key.svg) left center/contain no-repeat;mask:url(/icons/field/key.svg) left center/contain no-repeat}.jw-sample .jw-stack>#questions header h2::before{content:'';display:block;height:28px;width:28px;margin-bottom:14px;background:#2E2B28;-webkit-mask:url(/icons/field/lantern.svg) left center/contain no-repeat;mask:url(/icons/field/lantern.svg) left center/contain no-repeat}.jw-sample .jw-stack header>div:first-child{display:none}.jw-sample .jw-stack header h2{margin-top:0!important}.jw-sample .jw-stack{display:flex;flex-direction:column;gap:72px}.jw-sample .jw-stack>*{margin-top:0!important}.jw-sample #iggi{border-top:0!important;padding-top:0!important;margin-top:0!important}.jw-sample #iggi>div:first-child{display:none}.jw-sample #iggi .iggi-frame{height:min(60svh,460px)!important;min-height:0!important;margin-top:0!important;background:#fff!important}.jw-sample .jw-stack header .text-house{display:none}.jw-sample .jw-stack h2{font-size:30px!important;line-height:1.05!important}@media(min-width:768px){.jw-sample .jw-stack{gap:120px}.jw-sample .jw-stack h2{font-size:44px!important}}`}</style>}
      {voyage && <style>{`.jw-sample .jw-stack>#reserve header h2::before{-webkit-mask-image:url(/icons/field/anchor.svg)!important;mask-image:url(/icons/field/anchor.svg)!important;width:28px!important}`}</style>}
      {/* the fixed bar sits over the foot of the window: give the footer room beneath it */}
      <style>{`footer.site-footer{padding-bottom:5.5rem}aside[aria-label="Meet them before you book"]{bottom:calc(88px + env(safe-area-inset-bottom))!important}${pw ? `.journal-style{background-color:color-mix(in srgb,var(--jw-path) 4%,#fff)!important}.journal-style main,.journal-style main section.bg-white,.journal-style main header.bg-white{background-color:transparent!important}.journal-style main header>div>span.h-px{background:var(--jw-path)}.journal-style #record-bar{border-top:3px solid var(--jw-path)}` : ""}${wowCss}`}</style>
      <SiteHeader overlay />
      <main id="main" className="overflow-x-clip bg-white">
        {/* Phones: the reserve block is the form and nothing else; the steps stay in the page source for larger screens (James, 23 Nov 2026). */}
        {sample && <style>{`@media (max-width:767px){.journal-style.jw-sample #reserve ol{display:none}.journal-style.jw-sample #reserve form{scroll-margin-top:88px}.journal-style.jw-sample #reserve{scroll-margin-top:72px}}`}</style>}
        {/* Motion (James, 23 Nov 2026): a slow hero drift, sections that arrive, pinned photo chapters. CSS only, off under reduced motion. */}
        {sample && <style>{`.jw-sample #expect ul.grid.grid-cols-3{max-width:none!important;gap:16px}.jw-sample #expect ul.grid.grid-cols-3 button{border:0!important;padding:0!important}@keyframes jw-hero-drift{to{transform:translate3d(0,9%,0) scale(1.06)}}@keyframes jw-arrive{from{opacity:0;transform:translate3d(0,26px,0)}to{opacity:1;transform:none}}@supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){.jw-sample #journal-hero>img,.jw-sample #journal-hero>video{transform-origin:50% 0;animation:jw-hero-drift linear both;animation-timeline:scroll(root block);animation-range:0 100svh}.jw-sample :is(#why,#rooms,#expect,#offers,#talk,#location,#reserve,#questions){animation:jw-arrive linear both;animation-timeline:view();animation-range:entry 0% entry 28%}.jw-sample .jw-chapter-text{animation:jw-arrive linear both;animation-timeline:view();animation-range:entry 10% entry 70%}}}`}</style>}
        {sample && <SampleHero v={v} variant={sample} eyebrow={voyage ? (voyage.timeless ? `Timeless Voyages · No. ${String(voyage.timeless.collectionNumber).padStart(3, "0")}${voyage.timeless.signatureEdition ? " · Signature Edition" : ""}` : `Volume IV · Voyages${voyage.watersName ? ` · ${voyage.watersName}` : ""}`) + (voyage.itinerary ? ` · ${voyage.ship.name}` : "") : gathering ? `Volume III · Gatherings${s.country ? ` · ${s.country}` : ""}` : reserve ? `Wild & Co Safaris · Reserve · ${reserve.area}` : camp ? `Wild & Co Safaris · ${reserveName} · ${KIND_LABEL[camp.camp.kind]}` : undefined} />}
        {!sample && <div className="relative">
          <JournalHero eyebrow={`Volume I · Stays${s.country ? ` · ${s.country}` : ""}`} name={s.name} place={s.country} tagline={s.tagline} frames={v.frames.map((f) => ({ url: f.url, alt: f.alt }))}
          film={v.heroFilm} watch={v.video ? { label: "Watch the film", href: "#film" } : null} offer={heroOffer} ledgerId={s.ledgerId} vetting={vettingLabel(s.status, s.slug)} entry={entryNo(s.ledgerId) ?? null} credit={v.credit} cta={{ label: "Check your dates", href: "#reserve" }} save={<SaveToFolio slug={s.slug} name={s.name} inline />} whyHref="#why" photoCount={v.photos.length} />
          {pw && wow && <div aria-hidden className="pointer-events-none absolute inset-0 z-20"><div className="relative mx-auto h-full max-w-ledger"><div className="jw-hero-stamp absolute right-4 md:right-10 top-[calc(var(--jw-header-h)+3.5rem)] md:top-auto md:bottom-48"><PathwayStamp id={pw.primary.id} size={128} rotate={6} ink="#ffffff" /></div></div></div>}
        </div>}
        {pw && wow && <div aria-hidden className="h-1.5" style={{ background: "linear-gradient(90deg, var(--jw-path), color-mix(in srgb, var(--jw-path) 45%, #fff))" }} />}
        <JournalJumpRow advisor={!sample} items={sample ? jumpS : jump} extra={v.photos.length > 1 ? <PhotoLink>Photos ({v.photos.length})</PhotoLink> : undefined} />
        {sample && <><div className="max-w-ledger mx-auto px-5 md:px-10">{crumbs}</div><SampleBody v={v} variant={sample} rooms={voyage ? cabinRows : gathering ? houseRows : camp ? suiteRows : reserve ? campRows : roomRows} roomsFallback={reserve || camp || gathering ? undefined : roomsFallbackEl} basis={basis} promo={rates?.promo ?? null} bar={voyage ? <p className="text-[16px] md:text-[17px] leading-relaxed text-graphite">Fares change by sailing. <a href="#dates" className="ledger-btn-ghost">See every date and {voyage.basis.startsWith("per suite") ? "suite" : "cabin"} fare below</a></p> : <DatesBar slug={camp ? camp.reserve.slug : s.slug} reserveHref="#reserve" />}
          gallery={voyage && VOYAGE_GALLERY[voyage.slug] ? <VoyageGallery shots={VOYAGE_GALLERY[voyage.slug]} label={`${voyage.ship.name} · ${VOYAGE_GALLERY[voyage.slug].length} photographs`} title={voyage.timeless ? `Aboard ${voyage.ship.name}` : `${voyage.ship.name} and Her Waters`} /> : undefined}
          after={camp && others.length ? <div className="mt-10 pt-6 border-t border-stone-keyline"><p className="font-mono text-[11px] tracking-[0.24em] uppercase text-stone-text">Also at {reserveName}</p><ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">{others.map(({ c, href }) => <li key={c.slug}>{href ? <Link href={href} className="ledger-btn-ghost">{c.name}</Link> : <span className="font-serif italic">{c.name}</span>}</li>)}<li><Link href={`/safaris/${camp.reserve.slug}`} className="ledger-btn-ghost">All of {reserveName}</Link></li></ul></div> : undefined}
          stays={voyage ? { label: voyage.basis.startsWith("per suite") ? "Suites" : "Cabins", title: voyage.basis.startsWith("per suite") ? "The Suites" : "The Cabins", glanceLabel: voyage.basis.startsWith("per suite") ? "Suites" : "Cabins", glanceValue: voyage.ship.facts.find(([k]) => /^(cabins|suites)$/i.test(k))?.[1].replace(/\s*[\u2013\u2014]\s*/g, ", ") ?? `${cabinRows.length} types`, from: voyage.from ? `${vusd(voyage.from)} ${voyage.basis}` : null, icon: "porthole", glance: voyageGlance(voyage) } : gathering ? { label: "Where everyone sleeps", title: "Where Everyone Sleeps", glanceLabel: "Sleeps", glanceValue: [sleepsLine(gathering)?.replace(/^Sleeps /, ""), gathering.bedrooms].filter(Boolean).join(" · ") || `${houseRows.length} room types`, from: null } : camp ? { label: "Suites", title: "Where You’ll Sleep", glanceLabel: camp.camp.kind === "residence" ? "The residence" : "Suites", glanceValue: camp.camp.units.filter((u) => !/residence/i.test(u) || camp.camp.kind === "residence").join(", ") || `${suiteRows.length} suite type${suiteRows.length === 1 ? "" : "s"}`, from: lodgeFrom ? `${usd(lodgeFrom)} ${camp.camp.kind === "residence" ? "per night, the whole residence" : "per person, per night"}` : null } : reserve ? { label: "Lodges & residences", title: "Where You’ll Stay", glanceLabel: "On the reserve", glanceValue: [`${reserve.camps.filter((c) => c.kind !== "residence").length} lodges`, `${reserve.camps.filter((c) => c.kind === "residence").length} private residences`].join(", "), from: resFrom ? `${usd(resFrom)} per person, per night` : null } : undefined}
          footnote={voyage ? `Fares as ${voyage.ship.operator} publishes them, for the sailings below · priced again for your sailing` : gathering ? `Priced for the whole house and your dates${gathering.booking?.rateBasis ? ` · ${gathering.booking.rateBasis}` : ""}` : camp ? `From rates as filed for ${s.name} · priced again for your dates · part of ${reserveName}` : reserve ? "From rates per person, per night, sharing, as filed for each lodge · residences are priced per night for the whole house · priced again for your dates" : rates ? `From rates for two adults, before ${pct(rates.tax)} tax · checked ${day(rates.checked, true)} · priced again for your dates` : null} /></>}
        <div className="max-w-ledger mx-auto px-5 md:px-10">
          {!sample && pwRow}
          {!sample && crumbs}
          <div className={`pt-12 md:pt-16 pb-20 md:pb-28 space-y-20 md:space-y-28 ${sample ? "jw-stack" : ""}`}>
            {!sample && <JournalOverview quote={s.quote} lead={s.tagline} answer={v.answer} paragraphs={s.rooms.paras} photo={v.filed[1] ?? v.filed[0] ?? null} caption={s.name} ledgerId={s.ledgerId} reasons={v.whyShort}
              strip={[{ label: "Ledger ID", value: s.ledgerId ?? "Being filed", id: true }, ...(s.bestMonths ? [{ label: "Best months", value: s.bestMonths }] : []), ...(s.country ? [{ label: "Country", value: s.country }] : []), ...(s.airportDirections && s.airportDirections.length <= 90 ? [{ label: "Getting there", value: s.airportDirections }] : s.airport ? [{ label: "Airport", value: s.airport }] : [])]} />}

            {/* the stay's longer film, with sound: the house's own player, unchanged, straight after the overview */}
            {v.video && <div className="[&>section]:!mt-0"><WhyFilm title={`${s.name}, on film`} blocks={[]} suited={[]} name={s.name} video={v.video} poster={v.slides[1]?.url ?? v.frames[0]?.url} planHref={planHref} hideEmptyFilm /></div>}

            {/* a stay whose rooms and rates are filed in the house's room record keeps the house's own rooms block, unchanged */}
            {/* a record with room text but no room list or rate on file: the text, the dates bar, and the rate on enquiry */}
            {!sample && roomsFallbackEl}

            {!sample && roomRows.length > 0 && <JournalRooms no={N.rooms} lede={v.roomsLede} basis={basis} promo={rates?.promo ?? null} reserveHref="#reserve"
              bar={<DatesBar slug={s.slug} reserveHref="#reserve" />} photos={inSection("rooms").length > 0 ? <PhotoLink tab="rooms">See all {inSection("rooms").length} room photographs</PhotoLink> : undefined}
              rooms={roomRows}
              note={!rates ? v.lib.ratesNote : null}
              footnote={!rates ? "" : `From rates for two adults, before ${pct(rates.tax)} tax · checked ${day(rates.checked, true)} · priced again for your dates`}
              aside={offers[0] ? <p className="font-hand text-[24px] leading-snug text-graphite">{offers[0].headline}.{rates?.promo ? " The two cannot be combined." : ""}</p> : undefined} />}

            {!sample && <JournalExperiences no={N.exp} slug={s.slug} items={experienceCards} paragraphs={s.experiences.paras}>{strip("experiences", "experience photographs")}</JournalExperiences>}

            {!sample && <JournalDetail no={N.detail} features={features} reasons={reasons} featurePhoto={inSection("dining")[0] ?? inSection("pool")[1] ?? inSection("pool")[0] ?? null} reasonPhoto={inSection("exterior")[0] ?? inSection("rooms")[1] ?? null}>{strip("pool", "pool and beach photographs") ?? strip("exterior", "photographs of the grounds")}</JournalDetail>}

            {!sample && <>{offersEl}{reserveEl(slip)}{hostEl}{mapEl}{iggiEl}{questionsEl}</>}
            {/* The voyage page in the order a cruise traveller asks (James, 16 Dec 2026): ashore and aboard, which voyage, the days,
                the sailings, what the fare covers, the ship, how to hold it, then the waters, the nights either side and more voyages. */}
            {sample && voyage && <><VoyageDecks ctx={voyage} /><SampleExpect v={v} cards={experienceCards} labels={{ label: "Ashore and aboard", title: "Ashore & Aboard", rows: ["Ashore", "Aboard"] }} /><VoyageChoices ctx={voyage} /><VoyageDays ctx={voyage} map={voyage.slug === "aliikai" ? (() => { const e = shipBySlug("aliikai"); return e ? shipMap(e) : null; })() : null} /><VoyageDates ctx={voyage} planHref={planHref} />{offersEl}<VoyageIncluded ctx={voyage} /><ShipLog ctx={voyage} /><TalkRow name={s.name} hasIggi={!!iggiEl} />{reserveEl(null, true)}<VoyageWaters ctx={voyage} /><VoyagePairs ctx={voyage} /><VoyageMore ctx={voyage} /><VoyageExplore ctx={voyage} />{questionsEl}</>}
            {sample && !voyage && <><SampleExpect v={v} cards={experienceCards} labels={gathering ? { label: "Days for every age", title: "What the Family Will Do", rows: ["Experiences, by age", "At the house"] } : undefined}>{strip("experiences", "experience photographs")}</SampleExpect>{gathering && <GatheringTeam g={gathering} team={teamOf(gathering)} />}{!gathering && GATHERINGS.some((g) => g.parent === s.slug) && <section aria-label="For families and groups" className="border-t border-[color:var(--jw-keyline)] pt-8"><p className="font-mono text-[11px] tracking-[0.24em] uppercase text-stone-text">Gatherings · for families and groups</p><ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">{GATHERINGS.filter((g) => g.parent === s.slug).map((g) => <li key={g.slug}><Link href={gatheringPath(g)} className="ledger-btn-ghost">{g.name}{sleepsLine(g) ? `, ${sleepsLine(g)?.toLowerCase()}` : ""}</Link></li>)}</ul></section>}{offersEl}<TalkRow name={s.name} hasIggi={!!iggiEl} />{mapEl}{reserveEl(null, true)}{v.hostReady && v.host.host?.calendlyUrl && <p className="!-mt-10"><a href={v.host.host.calendlyUrl} className="ledger-btn-ghost">Meet the host first: book the group call</a></p>}{questionsEl}</>}

            {pw && <FollowThePathway primary={pw.primary} secondary={pw.secondary} related={onPathway(pw.primaryPathway).filter((x) => x.slug !== s.slug).slice(0, 4)} pathwayHref={(p) => pathwayHref(p.key)} />}
            {sign && !voyage && <Postcard line={sign} signature={<Signature className="w-28" />} place={s.country} ledgerId={s.ledgerId} postmark={s.country} />}

            <section aria-label="Plan with the house" className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-[color:var(--jw-keyline)] pt-10">
              <div><p className="font-mono text-[10px] tracking-[0.24em] uppercase text-stone-text">Every enquiry goes to the house</p><p className="font-display italic text-[30px] md:text-[34px] text-graphite mt-1">{voyage ? "Let us plan your voyage" : gathering ? "Let us plan your gathering" : <>Let us plan your {s.country ? `${s.country} ` : ""}stay</>}</p></div>
              <Link href={planHref} className="ledger-btn ledger-btn--house self-start md:self-center">Plan with James</Link>
            </section>
          </div>
        </div>
        {v.hostReady && <CallingCard who={HOST_KIND[s.category === "lodge" ? "lodge" : "stay"].who} seats={v.host.host?.seats} />}
      </main>

      {sample && preview && <SampleSwitch slug={s.slug} variant={sample} />}
      <PhotoViewer slug={s.slug} name={s.name} photos={v.photos} sections={SECTION_ORDER.map((k) => ({ key: k, label: SECTION_LABEL[k] }))} credit={v.credit} reserveHref="#reserve" />

      {/* One pop-up for every conversation about the stay: Iggi, the phone, a live call, the team (James, 23 Nov 2026). */}
      {sample && <TalkSheet name={s.name} planHref={planHref} callHref={v.hostReady && v.host.host?.calendlyUrl ? v.host.host.calendlyUrl : JAMES_CALL} callWith={v.hostReady && v.host.host?.calendlyUrl ? "With the host" : "With James"}>{iggiEl || null}</TalkSheet>}

      <StickyBar id="record-bar" title={s.name} note={voyage ? (voyage.from ? <>From {vusd(voyage.from)}<span className="hidden sm:inline"> {voyage.basis}</span>{voyage.fromNote && <span className="hidden sm:inline"> · {voyage.fromNote}</span>}</> : "Fares on enquiry") : camp && lodgeFrom ? <>From {usd(lodgeFrom)}<span className="hidden sm:inline"> {camp.camp.kind === "residence" ? "per night" : "per person, per night"}</span></> : reserve && resFrom ? <>From {usd(resFrom)}<span className="hidden sm:inline"> per person, per night</span></> : fromLine} label={`Reserve ${s.name}`}
        links={<><SaveToFolio slug={s.slug} name={s.name} inline />{sample ? <TalkButton /> : <Link href={planHref} className="ledger-btn-ghost">Speak with an advisor</Link>}</>}
        action={voyage ? <a href="#dates" className="ledger-btn ledger-btn--house ledger-btn--compact">See sailings</a> : <a href="#reserve" className="ledger-btn ledger-btn--house ledger-btn--compact">Check<span className="hidden sm:inline">&nbsp;your</span>&nbsp;dates</a>} />

      {voyage ? <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristTrip", name: voyage.itinerary ? `${s.name} aboard ${voyage.ship.name}` : voyage.ship.name, description: v.answer, url: absoluteUrl(path),
        image: v.photos.slice(0, 12).map((i) => i.url),
        provider: { "@type": "Organization", name: voyage.ship.operator },
        ...(voyage.itinerary ? { itinerary: { "@type": "ItemList", itemListElement: voyage.itinerary.days.map((d, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: d.place, ...(Number.isFinite(d.lat) ? { geo: { "@type": "GeoCoordinates", latitude: d.lat, longitude: d.lng } } : {}) } })) } } : {}),
        ...(voyage.from ? { offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: voyage.from, offerCount: voyage.departures.length, availabilityStarts: voyage.departures[0]?.date, availabilityEnds: voyage.departures.at(-1)?.date, seller: { "@type": "TravelAgency", name: "James Wild & Co", url: absoluteUrl("/") } } } : {}),
      }} /> : <JsonLd data={graph({
        ...lodging({ path, name: s.name, description: v.answer, image: v.photos.slice(0, 24).map((i) => { const u = i.url.startsWith("/") ? absoluteUrl(i.url) : i.url; return v.credit ? imageObject(u, i.alt, v.credit) : u; }), subtype: s.category === "resort" ? "Resort" : s.category === "hotel" ? "Hotel" : "LodgingBusiness", country: s.country ?? undefined, geo: s.coords ?? undefined, ledgerId: s.ledgerId ?? undefined }),
        ...(camp ? { containedInPlace: { "@type": "TouristAttraction", name: reserveName, url: absoluteUrl(`/safaris/${camp.reserve.slug}`) } } : {}),
        ...(reserve ? { containsPlace: reserve.camps.map((c) => { const h = campHref(reserve, c); return { "@type": "LodgingBusiness", name: c.name, ...(h ? { url: absoluteUrl(h) } : {}) }; }) } : {}),
        ...whoPlansSchema({ ledgerId: s.ledgerId, countrySlug: s.countrySlug ?? null, regionSlug: s.regionSlug ?? null }),
        ...(offers.length ? { makesOffer: offers.map((o) => ({ "@type": "Offer", name: `${o.headline}: ${o.name}`, description: o.conditions ?? o.headline, validFrom: o.travel.from, validThrough: o.travel.to, url: absoluteUrl(`${path}#offers`), offeredBy: { "@type": "TravelAgency", name: "James Wild & Co", url: absoluteUrl("/") } })) } : {}),
        ...(v.suited.length ? { audience: v.suited.map((t) => ({ "@type": "PeopleAudience", audienceType: t })), keywords: [s.name, s.country, ...v.suited].filter(Boolean).join(", ") } : {}),
      })} />}
    </div>
  );
}

// Gatherings: the stay view with the offer told for a group. Experiences become picture cards with who they suit; the
// house's water, team and children's arrangements become the second row; the enquiry carries the house and the volume.
function gatheringView(v: NonNullable<ReturnType<typeof journalStay>>, g: Gathering): NonNullable<ReturnType<typeof journalStay>> {
  const ages = (e: Gathering["experiences"][number]) => [e.description, e.ages.length ? `For ${e.ages.join(", ").toLowerCase()}.` : ""].filter(Boolean).join(" ");
  const expect = { experiences: g.experiences.map((e) => ({ title: e.name, line: ages(e) || null, photo: e.image ? { url: e.image.url, alt: e.image.alt, described: true, ai: !!e.image.ai } : null })), features: [], also: g.notFor ? `A note from James: ${g.notFor}` : null };
  return { ...v, expect: expect as unknown as typeof v.expect, planHref: `/plan?volume=gatherings&trip=${encodeURIComponent(g.name)}`,
    answer: `${g.name} is a family and group residence${g.country ? ` in ${g.country}` : ""}, filed in Gatherings, Volume III of the James Wild & Co Ledger.${g.line ? ` ${g.line.replace(/\.$/, "")}.` : ""}${g.bestFor ? ` Best for: ${g.bestFor.replace(/\.$/, "")}.` : ""}` };
}

// Voyages: the stay view told for a ship. James's introduction, the ship's own film where it is filed as a file, the
// answer for search and answer engines, and the enquiry carries the voyage.
function voyageView(v: NonNullable<ReturnType<typeof journalStay>>, c: VoyageCtx): NonNullable<ReturnType<typeof journalStay>> {
  const sh = c.ship;
  const it = c.itinerary;
  const answer = it
    ? `${v.s.name} is a ${it.nights ? `${it.nights}-night ` : ""}voyage aboard ${sh.name}, ${sh.operator}'s ${sh.type}, ${it.direction.replace(/\s*[\u2013\u2014]\s*/g, ", ")}.${c.from ? ` Fares from ${vusd(c.from)} ${c.basis}.` : ""}${c.departures.length ? ` ${c.departures.length} dated sailings, the next on ${c.departures[0].date}.` : ""} Planned by James Wild & Co.`
    : `${sh.answer.replace(/\s*[\u2013\u2014]\s*/g, ", ")}${c.from ? ` Fares from ${vusd(c.from)} ${c.basis}.` : ""}`;
  return { ...v, path: c.path, intro: VOYAGE_INTROS[c.slug] ?? v.intro, answer, suited: sh.suits.map((x) => x.who).slice(0, 3), expect: voyageExpect(c) as unknown as typeof v.expect,
    planHref: `/plan?volume=voyages&trip=${encodeURIComponent(it ? `${v.s.name} aboard ${sh.name}` : sh.name)}`, hostReady: false };
}
