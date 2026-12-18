import SiteHeader from "@/components/ledger/SiteHeader";
import IggiPanel from "@/components/iggi/IggiPanel";
import { IGGI_ON } from "@/lib/iggi/flag";
import VolumeEntrance from "@/components/entrance/VolumeEntrance";
import { ENTRANCES } from "@/lib/content/entrances";
import JsonLd from "@/components/ledger/JsonLd";
import { AdvisorScroll } from "@/components/advisor/Desk";
import { Stamp } from "@/components/ledger/Marks";
import { HubShell, HubSection, RecordCard } from "@/components/hub/Hub";
import { HOME } from "@/lib/content/home";
import { recordHref } from "@/lib/ledger/urls";
import { VOLUMES } from "@/lib/site";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { graph } from "@/lib/schema";
import { volumeEyebrow } from "@/lib/volumes";
import { STAY_PAGES } from "@/lib/content/stays";
import { RESERVES, campHref } from "@/lib/content/reserves";
import RESERVE_PAGES from "@/lib/journal-style/reserves.json";
import { campCopy } from "@/lib/journal-style/stay";
import GatheringFinder, { type FinderCard } from "@/components/hub/GatheringFinder";
import FaqBlock from "@/components/ledger/FaqBlock";
import { GATHERINGS, gatheringPath, gatheringRecord, sleepsLine, teamOf } from "@/lib/content/gatherings";
import { regionBySlug } from "@/lib/content/regions";
import { volumeInk } from "@/lib/volumes";

// /gatherings: Volume III hub shell. Family residences for the generations
// who travel together.
const PATH = "/gatherings";
const V = VOLUMES.find((v) => v.href === PATH)!;
export const metadata = buildMetadata({ title: "Family and Group Residences: Villas With a Chef, a Guide and Room for Everyone", description: "Private villas, safari houses and resort residences for families, generations and groups of friends: how many each sleeps, the chef, guide and nanny that come with it, and the days planned for every age. Vetted by James Wild & Co.", path: PATH, noindex: false /* approved by James, 28 Oct 2026 */ });

// The finder's cards: every Gatherings residence with a photograph (lib/content/gatherings, James's approved lines).
const FINDER: FinderCard[] = GATHERINGS.map((g) => ({ g, rec: gatheringRecord(g) })).filter(({ rec }) => rec.hero).map(({ g, rec }) => ({
  slug: g.slug, href: gatheringPath(g), name: g.name, place: g.place ?? "", country: g.country, region: g.regionSlug, regionLabel: g.regionSlug ? regionBySlug(g.regionSlug)?.name ?? g.regionSlug : null,
  setting: g.setting, sleeps: g.sleeps, sleepsLine: sleepsLine(g), bedrooms: g.bedrooms, line: g.line ?? "", image: { url: rec.hero as string, alt: `${g.name}${g.country ? `, ${g.country}` : ""}` },
  team: teamOf(g), kids: !!g.kids.program, partner: g.partner ?? g.vip, id: g.ledgerId ? `${g.ledgerId} · ${g.entry}` : g.entry,
}));
const FAQS = [
  { q: "What is a Gatherings residence?", a: "A private house, villa or estate inside a resort, lodge or reserve the house already files, big enough for a family, several generations or a group of friends to stay under one roof, with the resort's team, restaurants and experiences behind it." },
  { q: "Which residences come with a private chef or guide?", a: "Each house page lists its team as the house itself offers it: a private chef, butler, nanny, private guide and vehicle where they are included. Use the finder above to show only houses that bring a chef, a guide or a children's programme." },
  { q: "How many people can a Gatherings residence sleep?", a: "From six in a two-bedroom safari villa to more than twenty across the larger island and ranch residences. Every house shows how it sleeps, room by room, with who each room suits." },
  { q: "How is a gathering priced?", a: "For the whole house and your dates. Where the brand prints a whole-house rate for 2027 or 2028 it is shown; otherwise the house quotes it, with every inclusion and exclusion set out first." },
  { q: "Can you plan the days around the house?", a: "Yes. Every residence carries the Gathering Formula and experiences by age, and the house plans the days: a chef's dinner, a private guide, a boat day or a bush walk for young rangers." },
];

// Residences filed in Gatherings in the Library (house_volumes includes "gatherings"), with a hero to show.
// Whole islands and big houses: Laucala, Turtle Island, Royal Davui, Namale, Six Senses Fiji's residences (Fiji, 5 Nov 2026).
const RESIDENCES = STAY_PAGES.filter((s) => s.volumes?.includes("gatherings") && s.hero && s.slug !== "leeu-house" && !GATHERINGS.some((g) => g.parent === s.slug));
// Private residences on the safari reserves (James, 26 Nov 2026: "you should have these in the gatherings section volume
// as well as the reserve section"). One page each, kept on its reserve; Gatherings is a second door to it.
const CARDS = RESERVE_PAGES.cards as Record<string, Record<string, { url: string; alt: string }>>;
const STAY_VILLAS = ((RESERVE_PAGES as { villas?: { stay: string; name: string; place: string; line: string; image: { url: string; alt: string } }[] }).villas ?? []).map((v) => ({ key: `${v.stay}/${v.name}`, name: v.name, reserve: v.place, line: v.line, image: v.image, href: `/stays/${v.stay}#rooms`, id: STAY_PAGES.find((s) => s.slug === v.stay)?.ledgerId ?? "Being filed" }));
const RESERVE_HOUSES_ONLY = RESERVES.flatMap((r) => r.camps.filter((c) => c.kind === "residence" && c.hero).map((c) => ({ r, c, href: campHref(r, c) })))
  .filter((x): x is typeof x & { href: string } => !!x.href)
  .map(({ r, c, href }) => ({ key: `${r.slug}/${c.slug}`, name: c.name, reserve: r.name, line: (campCopy(r.slug, c).intro || c.units[0] || "").replace(/\s+/g, " ").trim(), image: CARDS[r.slug]?.[c.slug] ?? { url: c.hero as string, alt: `${c.name}, ${r.name}` }, href, id: c.ledgerId ?? r.rsv }));
const RESERVE_HOUSES = [...RESERVE_HOUSES_ONLY, ...STAY_VILLAS];

export default function GatheringsHub() {
  const leeu = HOME.shelf.entries.find((s) => s.slug === "leeu-house")!;
  return (
    <>
      <SiteHeader overlay />
      <HubShell name="Gatherings" entrance={<VolumeEntrance e={ENTRANCES.gatherings} />} path={PATH} eyebrow={volumeEyebrow("gatherings")} title="Houses Big Enough for the Whole Family" intro={V.intro} browse={V.browse}
        answer={`Gatherings is James Wild & Co's volume of family and group residences: ${FINDER.length} private houses, villas and estates inside resorts, lodges and reserves, where several generations or a group of friends stay under one roof with a private chef, guide or nanny where the house provides one. Each residence shows how it sleeps, room by room, and the days planned for every age.`}
        filling="">
        <HubSection eyebrow="Find a house for your group" title="Residences for Families, Generations and Friends" id="finder-h">
          <p className="max-w-3xl text-[17px] leading-relaxed text-graphite mb-8">Tell the finder how many are coming and what the house should bring. Every residence shows how it sleeps, the team that looks after you, and the days planned for every age.</p>
          <GatheringFinder cards={FINDER} ink={volumeInk("gatherings")} />
        </HubSection>
        <HubSection eyebrow="How a gathering is built" title="One House, One Team, One Plan" id="built-h">
          <ol className="grid md:grid-cols-3 gap-8">
            {[["The residence", "A private house inside a resort, lodge or reserve, with room for everyone under one roof and a table for all of you."], ["The team", "The chef, butler, nanny and private guide the house itself provides, and the resort's restaurants, spa and children's programme behind them."], ["The plan", "Days for every age, set out before you arrive, and held to the six tests of the Gathering Formula."]].map(([h, b], i) => (
              <li key={h} className="border-t-2 border-[color:var(--jw-stone,#8C8277)] pt-4"><p className="font-mono text-[11px] tracking-[0.24em] uppercase text-stone-text">{String(i + 1).padStart(2, "0")}</p><h3 className="font-display font-medium text-[26px] text-graphite mt-2">{h}</h3><p className="mt-2 text-[16px] leading-relaxed text-stone-text">{b}</p></li>
            ))}
          </ol>
        </HubSection>
        <HubSection eyebrow="From the Ledger" title="A First Residence" id="res-h">
          <div className="grid md:grid-cols-[minmax(0,320px)_1fr] gap-8 items-center">
            <RecordCard name={leeu.name} id={leeu.id} line={leeu.line} image={leeu.image} href={recordHref("stay", leeu.slug)} />
            <div className="flex items-center gap-6">
              <Stamp kind="Gathering verified" size={130} animate={false} />
              <p className="text-[17px] leading-relaxed max-w-md">The Gathering verified stamp goes only on houses a family has actually tested together. Three generations, one roof, no one sleeping on the sofa.</p>
            </div>
          </div>
        </HubSection>
        {RESIDENCES.length > 0 && (
          <HubSection eyebrow="Filed in Gatherings" title="Islands and Houses for the Whole Family" id="residences-h">
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {RESIDENCES.map((s) => <li key={s.slug}><RecordCard name={s.name} id={s.ledgerId ?? "Being filed"} line={s.tagline ?? (s.country ?? "")} image={{ url: s.hero!, alt: `${s.name}, ${s.country ?? ""}` }} href={recordHref("stay", s.slug)} eyebrow={s.country ?? undefined} volume="gatherings" /></li>)}
            </ul>
          </HubSection>
        )}
        {RESERVE_HOUSES.length > 0 && (
          <HubSection eyebrow="On the safari reserves" title="Private Safari Houses for the Family" id="reserve-houses-h">
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {RESERVE_HOUSES.map((h) => <li key={h.key}><RecordCard name={h.name} id={h.id} line={h.line} image={h.image} href={h.href} eyebrow={h.reserve} volume="gatherings" /></li>)}
            </ul>
          </HubSection>
        )}
        <FaqBlock faqs={FAQS} title="Gatherings, answered" />
        {/* Iggi on Gatherings (James, 20 Nov 2026, the last volume): the group is the party, the house is the base. */}
        {IGGI_ON && <IggiPanel ctx={{ entityType: "region", entitySlug: "gatherings", sourcePage: PATH, volume: "gatherings" }} heading="Ask Iggi about a Gathering" lead="Tell him how many are coming and who, and he will find a house that sleeps you all, with the adventures around it planned in." />}
        <AdvisorScroll volume="gatherings" title="Who books the whole house" />
      </HubShell>
      <JsonLd data={graph({ "@type": "CollectionPage", "@id": absoluteUrl(`${PATH}#page`), url: absoluteUrl(PATH), name: "Gatherings" })} />
    </>
  );
}
