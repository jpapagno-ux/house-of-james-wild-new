import { absoluteUrl } from "@/lib/seo";
import { ids } from "@/lib/schema";
import { lowest, voyagePairs, voyageExplore, VOYAGE_SOLO, type VoyageCtx } from "@/lib/journal-style/voyage";
import { portsOf } from "@/lib/voyages/ports";
import { policyForShip, termsHref } from "@/lib/content/operators/policies";
import { stayBySlug } from "@/lib/content/stays";

// The voyage pages' structured data (James, 18 Dec 2026: "the same facts the voyage sheets give Iggi can feed the pages'
// structured data, so Google and AI answers get the same filed facts"). One @graph per page: the voyage as a
// TouristTrip with her operator, Ledger ID, ports, the sailings still ahead as offers with the operator's published
// fares, and the page itself naming the house's own stays either side and its destination pages. It states only what
// the page prints (lib/schema rule); the sailings are the same ones lib/dates.ts keeps on the page.

const SELLER = { "@id": ids.house };
const place = (name: string, geo?: { lat?: number | null; lng?: number | null }) => ({ "@type": "Place", name, ...(geo && typeof geo.lat === "number" && typeof geo.lng === "number" ? { geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng } } : {}) });

export function voyageJsonLd(ctx: VoyageCtx, o: { path: string; name: string; description: string; images: string[] }) {
  const s = ctx.ship, it = ctx.itinerary;
  const url = absoluteUrl(o.path), tripId = `${url}#voyage`;
  const policy = policyForShip(ctx.slug);
  const solo = VOYAGE_SOLO[ctx.slug]?.line ?? null;
  // how the fare works, in one line an answer engine can quote: basis, solo rule, deposit
  const fareLine = [`Fares ${ctx.basis}, as ${s.operator} publishes them`, solo, policy?.deposit ? `A ${policy.deposit.pct}% deposit holds the booking; the balance is due ${[...new Set(Object.values(policy.deposit.finalDays))].sort((a, b) => a - b).join(" or ")} days before sailing` : policy ? "Paid in full at booking" : null].filter(Boolean).join(". ").replace(/\.\./g, ".");
  const deps = ctx.departures;
  const sold = (d: (typeof deps)[number]) => /sold|full|waitlist/i.test(d.status ?? "");
  const offers = deps.map((d) => ({ d, lo: lowest(d) })).filter((x) => x.lo).slice(0, 24).map(({ d, lo }) => ({
    "@type": "Offer", name: `${d.itinerary.replace(/,\s*\d+ nights?$/i, "")}, ${d.date.slice(0, 10)}`, price: lo!.amount, priceCurrency: "USD",
    validFrom: d.date.slice(0, 10), availability: sold(d) ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    url: `${url}#dates`, description: `From fare ${ctx.basis} (${lo!.cabin})`, seller: SELLER,
  }));
  const ports = it ? portsOf(it) : null;
  const firstDay = it?.days.find((d) => typeof d.lat === "number") ?? it?.days[0];
  const pairs = voyagePairs(ctx);
  const stays = [...(pairs?.before ?? []), ...(pairs?.after ?? [])].map((x) => stayBySlug(x.slug)).filter((x): x is NonNullable<typeof x> => !!x);
  const seenStay = new Set<string>();
  const trip = {
    "@type": "TouristTrip", "@id": tripId, name: o.name, url, image: o.images,
    // the page's answer, then where she begins and ends, so the ports are quotable with the voyage
    description: [o.description, ports?.embark.port ? `Embarks ${ports.embark.port}${ports.disembark.port ? `; disembarks ${ports.disembark.port}` : ""}.` : null].filter(Boolean).join(" "),
    ...(s.ledgerId ? { identifier: { "@type": "PropertyValue", propertyID: "James Wild & Co Ledger ID", value: s.ledgerId } } : {}),
    provider: { "@type": "Organization", name: s.operator },
    ...(s.suits?.length ? { touristType: s.suits.slice(0, 5).map((x) => x.who) } : {}),
    ...(it ? {
      itinerary: { "@type": "ItemList", numberOfItems: it.days.length, itemListElement: it.days.map((d, i) => ({ "@type": "ListItem", position: i + 1, item: place(d.place, d) })) },
      ...(ports?.embark.port ? { tripOrigin: place(ports.embark.port, firstDay) } : {}),
      partOfTrip: { "@type": "TouristTrip", name: s.name, url: absoluteUrl(ctx.shipHref) },
    } : ctx.itineraries.length ? {
      subTrip: ctx.itineraries.filter((x) => x.sailings > 0 || ctx.itineraries.length === 1).slice(0, 40).map((x) => ({ "@type": "TouristTrip", name: x.it.name.replace(/,\s*\d+ nights?$/i, ""), url: absoluteUrl(ctx.itinHref(x.slug)), ...(x.from ? { offers: { "@type": "Offer", price: x.from, priceCurrency: "USD", seller: SELLER } } : {}) })),
    } : {}),
    ...(ctx.from ? {
      offers: {
        "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: ctx.from, offerCount: deps.length, description: fareLine,
        availabilityStarts: deps[0]?.date.slice(0, 10), availabilityEnds: deps.at(-1)?.date.slice(0, 10), seller: SELLER,
        ...(offers.length ? { offers } : {}),
      },
    } : {}),
  };
  const page = {
    "@type": "WebPage", "@id": url, url, name: o.name, mainEntity: { "@id": tripId }, publisher: SELLER,
    // the house's own stays either side of the voyage and its destination pages, as the page's Before & After and Explore further print them
    ...(stays.length ? { mentions: stays.filter((x) => !seenStay.has(x.slug) && seenStay.add(x.slug)).slice(0, 8).map((x) => ({ "@type": "LodgingBusiness", name: x.name, url: absoluteUrl(`/stays/${x.slug}`), ...(x.ledgerId ? { identifier: x.ledgerId } : {}) })) } : {}),
    ...(ctx.timeless ? { isPartOf: { "@type": "Collection", name: "Timeless Voyages", url: absoluteUrl("/voyages/timeless-voyages") } } : {}),
    relatedLink: [...voyageExplore(ctx).slice(0, 8).map((l) => absoluteUrl(l.href.split("#")[0])), ...(policy ? [absoluteUrl(termsHref(policy))] : [])],
  };
  return { "@context": "https://schema.org", "@graph": [trip, page] };
}
