import { pathwaySlugOf } from "@/lib/content/gatherings";
import Image from "next/image";
import Link from "next/link";
import { FieldIcon, type FieldIconName } from "@/components/ledger/FieldIcon";
import { JwcoSeal } from "@/components/ledger/Marks";
import AccordionRow from "@/components/journal/AccordionRow";
import IggiMark from "@/components/iggi/IggiMark";
import { HOUSE_AI_LINE } from "@/lib/iggi/disclosure";
import PathwayStamp from "@/components/pathways/PathwayStamp";
import HeroFilm from "./HeroFilm";
import { pathwayStays } from "@/lib/content/pathways";
import { PATHWAYS_ON } from "@/lib/content/pathways/flag";
import TEMPLATE from "@/lib/journal-style/template-stays.json";
import { journalStay, type SectionKey, type ViewerPhoto } from "@/lib/journal-style/stay";
import { collectionNo, exceptionalFewFor, SIGNAL_LABEL, type ExceptionalFew } from "@/lib/content/exceptional-few";
import { EFStamp } from "@/components/exceptional-few/EFBadge";
import Signature from "@/components/record/Signature";
import { vettingLabel } from "@/lib/ledger/status";

type View = NonNullable<ReturnType<typeof journalStay>>;

// JWC-STYLE-01 layout samples (James, 22 Nov 2026: "let's do a few samples before we build further"). Three ways to
// lay out the same stay record, for James to compare on a preview: A chapters, B spreads, C film first. Preview only:
// the route does not exist on the production deployment, nothing links here, and the live stay page is untouched.
// Every word and photograph is read from the filed record through journalStay(); nothing is written here.
// One system for all three: five type sizes, one section gap, white ground, Stone Mist as the only band, crimson once.
export type Variant = "a" | "b" | "c" | "d";
export const SAMPLES: { variant: Variant; slug: string; name: string }[] = [
  { variant: "a", slug: "la-ferme-de-georges", name: "A · Chapters" },
  { variant: "b", slug: "aguas-arriba-lodge", name: "B · Spreads" },
  { variant: "c", slug: "fazenda-moreias", name: "C · Film first" },
  { variant: "d", slug: "aguas-claras", name: "D · Chosen mix, with prices" },
];
/** The locked template's stays: one list, lib/journal-style/template-stays.json. */
export const BATCH: string[] = TEMPLATE.stays;

const T = {
  display: "font-display font-medium leading-[0.98] text-[40px] md:text-[72px]",
  h2: "font-display font-medium leading-[1.05] text-[30px] md:text-[44px]",
  lead: "font-display italic leading-snug text-[20px] md:text-[24px]",
  body: "text-[16px] md:text-[17px] leading-relaxed",
  label: "font-mono text-[11px] tracking-[0.24em] uppercase",
};
const GAP = "py-[72px] md:py-[120px]";
const WRAP = "max-w-ledger mx-auto px-5 md:px-10";
const SCRIM = "linear-gradient(180deg,rgba(26,24,22,.5) 0,rgba(26,24,22,0) 22%,rgba(26,24,22,0) 52%,rgba(26,24,22,.82) 100%)";

type Shot = { url: string; alt: string };

// The Exceptional Few edition of the locked template (James approved it to go live, 28 Nov 2026: "Yes go do it merge
// all"): the same order and the same type, with the designation carried through. Stays only; never a vessel.
export function efEdition(ledgerId: string | null | undefined): ExceptionalFew | null {
  return exceptionalFewFor(ledgerId);
}

function Head({ icon, label, title, italic }: { icon: FieldIconName; label: React.ReactNode; title: string; italic?: boolean }) {
  return (
    <>
      <FieldIcon name={icon} height={28} className="text-graphite" />
      <p className={`${T.label} mt-4 text-stone-text`}>{label}</p>
      <h2 className={`${T.h2} mt-3 text-graphite${italic ? " italic" : ""}`}>{title}</h2>
    </>
  );
}

function Chapter({ no, label, title, text, photo, grand = false }: { no: string; label: string; title: string; text: string[]; photo: Shot; /** The Exceptional Few: a longer hold and the title at display size, no tape (James, 28 Nov 2026) */ grand?: boolean }) {
  // Pinned (James, 23 Nov 2026): the photograph holds full screen while its words pass up over it.
  return (
    <section aria-label={title} className={`relative isolate ${grand ? "h-[180svh] min-h-[960px]" : "h-[150svh] min-h-[820px]"} bg-ink-deep text-white`}>
      <div className="sticky top-0 h-[100svh] min-h-[520px] overflow-hidden">
        <Image src={photo.url} alt={photo.alt} fill sizes="100vw" className="object-cover" />
        <span aria-hidden className="absolute inset-0" style={{ background: SCRIM }} />
      </div>
      <div className={`${WRAP} jw-chapter-text absolute inset-x-0 bottom-0 pb-24 md:pb-28`}>
        <p className={`${T.label} text-white/80`}>{no} · {label}</p>
        <h2 className={`${grand ? T.display : T.h2} mt-3 max-w-4xl`}>{title}</h2>
        <div className={`${T.lead} mt-4 ${grand ? "max-w-2xl" : "max-w-xl"} space-y-1 text-white/90`}>{text.map((x) => <p key={x}>{x}</p>)}</div>
      </div>
    </section>
  );
}

function Spread({ shots, flip = false }: { shots: Shot[]; flip?: boolean }) {
  const [tall, w1, w2] = shots;
  if (!tall) return null;
  return (
    <div className={`grid gap-3 md:gap-5 md:grid-cols-12 ${flip ? "md:[&>figure:first-child]:order-2" : ""}`}>
      <figure className="relative aspect-[4/5] md:aspect-auto md:col-span-7 md:min-h-[640px] overflow-hidden bg-mist"><Image src={tall.url} alt={tall.alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" /></figure>
      <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-5 md:col-span-5">
        {[w1, w2].filter(Boolean).map((p) => <figure key={p.url} className="relative aspect-[4/3] md:aspect-auto md:min-h-[310px] overflow-hidden bg-mist"><Image src={p.url} alt={p.alt} fill sizes="(min-width:768px) 42vw, 50vw" className="object-cover" /></figure>)}
      </div>
    </div>
  );
}

function Split({ label, title, text, photo, flip = false }: { label: string; title: string; text: string[]; photo: Shot | null; flip?: boolean }) {
  return (
    <section aria-label={title} className={`grid items-center gap-8 md:gap-16 ${photo ? "md:grid-cols-2" : ""}`}>
      <div className={flip ? "md:order-2" : ""}>
        <p className={`${T.label} text-stone-text`}>{label}</p>
        <h2 className={`${T.h2} mt-3 text-graphite`}>{title}</h2>
        <div className={`${T.body} mt-5 max-w-[62ch] space-y-4 text-graphite`}>{text.map((t) => <p key={t}>{t}</p>)}</div>
      </div>
      {photo && <figure className="relative aspect-[4/5] overflow-hidden bg-mist"><Image src={photo.url} alt={photo.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /></figure>}
    </section>
  );
}

// The hero: one photograph (or the stay's film) for the whole screen, the name low and left, one button.
export function SampleHero({ v, variant, eyebrow }: { v: View; variant: Variant; /** a reserve page names its volume and area (Stage 10) */ eyebrow?: string }) {
  const { s } = v;
  const pw = PATHWAYS_ON ? pathwayStays().find((r) => r.slug === s.slug) ?? null : null;
  const hero = v.frames[0];
  const film = (variant === "c" || variant === "d") && v.heroFilm?.kind === "mp4" ? v.heroFilm : null;
  const ef = efEdition(s.ledgerId);
  return (
    <section id="journal-hero" aria-label={s.name} className="jw-onphoto relative isolate h-[100svh] min-h-[600px] overflow-hidden bg-ink-deep text-white">
      {/* a film below 720p plays on phones only: the photograph holds the hero on larger screens, and no film is fetched there */}
      {/* the film carries its own Pause film / Play film control, remembered for the viewer (James, 2 Dec 2026) */}
      {(!film || film.phoneOnly) && <Image src={hero.url} alt={hero.alt} fill priority sizes="100vw" className="object-cover" />}
      {film && <HeroFilm film={film} />}
      <span aria-hidden className="absolute inset-0" style={{ background: SCRIM }} />
      <div className={`${WRAP} relative flex h-full flex-col justify-end pb-28 md:pb-20`}>
        <p className={`${T.label} text-white/85`}>{ef ? `The Exceptional Few · ${collectionNo(ef.collectionNumber)}${s.country ? ` · ${s.country}` : ""}` : eyebrow ?? `Volume I · Stays${s.country ? ` · ${s.country}` : ""}`}</p>
        <h1 className={`${T.display} mt-4 max-w-5xl`}>{s.name}</h1>
        {(ef?.heroLine ?? s.tagline) && <p className={`${T.lead} mt-4 max-w-2xl text-white/90`}>{ef?.heroLine ?? s.tagline}</p>}
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a href="#reserve" className="ledger-btn ledger-btn--house">Check your dates</a>
          {film && <p className={`${T.label} text-white/70${film.phoneOnly ? " md:hidden" : ""}`}>{film.credit}</p>}
        </div>
      </div>
      {ef && <div aria-hidden className="pointer-events-none absolute right-4 top-24 md:top-auto md:right-10 md:bottom-20"><span className="block md:hidden"><EFStamp no={ef.collectionNumber} size={150} rotate={-6} seed={ef.collectionNumber * 7 + 3} onPhoto /></span><span className="hidden md:block"><EFStamp no={ef.collectionNumber} size={230} rotate={-6} seed={ef.collectionNumber * 7 + 3} onPhoto /></span></div>}
      {pw && !ef && <div aria-hidden className="pointer-events-none absolute right-4 top-24 md:top-auto md:right-10 md:bottom-20 [filter:drop-shadow(0_1px_10px_rgba(0,0,0,.6))]"><span className="block md:hidden"><PathwayStamp id={pw.primary.id} size={104} rotate={6} ink="#ffffff" /></span><span className="hidden md:block"><PathwayStamp id={pw.primary.id} size={156} rotate={6} ink="#ffffff" /></span></div>}
    </section>
  );
}

// The body: the answer paragraph, then the stay told in photographs, in the sample's own order.
// rooms: the same rows the stay page prints (rate-card rooms with their filed rates, or the house room library), with the page's own room pick
export type SampleRoom = { name: string; sleeps: number | null; list: string | null; now: string | null; basis?: string; facts?: string[]; lede?: string | null; features?: string[]; flag?: string; photo?: { url: string; alt: string } | null; action?: React.ReactNode };
// stays: a reserve (Stage 10) prints its lodges and private residences in the rooms' place, as the same cards
export type StaysHead = { label: string; title: string; glanceLabel: string; glanceValue: string; from?: string | null; /** a voyage (JWC-STYLE-01 for Voyages): the cruise icons, and its own facts first in the glance */ icon?: FieldIconName; glance?: { icon: FieldIconName; label: string; value: string; wide?: boolean }[] };
export function SampleBody({ v, variant, rooms, roomsFallback, basis, promo, bar, footnote, stays, after, gallery }: { v: View; variant: Variant; rooms: SampleRoom[]; roomsFallback?: React.ReactNode; basis: string; promo: string | null; bar?: React.ReactNode; footnote?: string | null; stays?: StaysHead; /** under the cards: a lodge page lists the other lodges on its reserve */ after?: React.ReactNode; /** Timeless Voyages: one refined photo scroll in place of the pinned chapters (James, 16 Dec 2026) */ gallery?: React.ReactNode }) {
  const { s } = v;
  const priced = rooms.map((r) => r.now ?? r.list).filter(Boolean) as string[];
  const pwName = PATHWAYS_ON ? pathwayStays().find((r) => r.slug === pathwaySlugOf(s.slug))?.primary.name ?? null : null;
  const ef = efEdition(s.ledgerId);
  // The Exceptional Few (James, 28 Nov 2026): the six signals sit in the at-a-glance grid, first, then the usual facts.
  const glance: { icon: FieldIconName; label: string; value: string; wide?: boolean }[] = [
    ...(ef ? ef.signals.map((g) => ({ icon: "frond" as FieldIconName, label: SIGNAL_LABEL[g.key], value: g.line, wide: true })) : []),
    ...(stays?.glance ?? []),
    ...(v.suited.length && !ef ? [{ icon: "frond" as FieldIconName, label: "Best for", value: v.suited.slice(0, 3).join(", "), wide: true }] : []),
    ...(s.bestMonths ? [{ icon: "sun" as FieldIconName, label: "Best months", value: s.bestMonths }] : []),
    ...(stays ? [{ icon: (stays.icon ?? "tree-ring") as FieldIconName, label: stays.glanceLabel, value: stays.glanceValue, wide: true }] : rooms.length ? [{ icon: "tree-ring" as FieldIconName, label: "Rooms", value: `${rooms.length} room type${rooms.length === 1 ? "" : "s"}` }] : []),
    ...(stays ? (stays.from ? [{ icon: (stays.icon ? "anchor" : "key") as FieldIconName, label: "From", value: stays.from }] : []) : priced.length ? [{ icon: "key" as FieldIconName, label: "From", value: `${priced[0]} ${basis.split("·")[0].trim()}` }] : []),
    ...(s.airport ? [{ icon: "signpost" as FieldIconName, label: "Nearest airport", value: s.airport, wide: true }] : []),
    ...(pwName ? [{ icon: "compass" as FieldIconName, label: "Wild Pathway", value: pwName }] : []),
  ];
  const cut = (ef?.whyItMadeTheCut ?? []).map((x) => { const m = /^([^.]{2,24})\.\s+(.*)$/.exec(x); return m ? { title: m[1], body: m[2] } : { title: "", body: x }; });
  // split only where a sentence ends before a space, so a decimal ("6.5 miles") never breaks the opening line
  // An introduction signed "JW" closes with James's own signature, written in as it scrolls into view, in place of the
  // typed initials (James, 1 Dec 2026: "use an animated JW at the end"). The words keep the house italic.
  const signed = /\sJW$/.test(v.intro.trim());
  // Founder favorite, Founder vetted or House vetted (James, 1 Dec 2026), from the record's status only.
  const vetting = vettingLabel(s.status, s.slug);
  const introParts = v.intro.trim().replace(/\s+JW$/, "").split(/(?<=[.!?])\s+/);
  const introFirst = introParts[0].trim(), introRest = introParts.slice(1).join(" ").trim();
  const used = new Set<string>([v.frames[0].url]);
  const pool: ViewerPhoto[] = v.photos;
  const take = (...keys: (SectionKey | null)[]): Shot | null => {
    // Chapter photographs (James, 23 Nov 2026): never stairs, corridors, bathrooms or kitchens, and never the inside of
    // a room unless it looks out to a view. The place first; a room with a view only when nothing else is filed.
    const dull = (p: ViewerPhoto) => /\b(interior|rendering|close up|stair|staircase|steps|corridor|hallway|bathroom|bathtub|basin|amenities|shower|toilet|sink|vanity|kitchen|wardrobe|dressing room|closet|lobby|reception)/i.test(p.alt);
    const outlook = (p: ViewerPhoto) => /\b(view|ocean|sea|bay|beach|lagoon|lake|river|fjord|forest|jungle|trees|mountains?|massif|volcano|valley|desert|steppe|plain|hills|terrace|veranda|deck|window onto|windows onto|open to|looking out|facing)/i.test(p.alt);
    const free = (p: ViewerPhoto) => !used.has(p.url) && !dull(p);
    const hit = keys.map((k) => pool.find((p) => free(p) && (k === null ? p.section !== "rooms" : p.section === k))).find(Boolean)
      ?? pool.find((p) => free(p) && p.section === "rooms" && outlook(p))
      ?? pool.find((p) => free(p) && p.section !== "rooms")
      ?? pool.find((p) => free(p)) ?? pool.find((p) => !used.has(p.url)) ?? null;
    if (hit) used.add(hit.url);
    return hit ? { url: hit.url, alt: hit.alt } : null;
  };
  const chapters = [
    s.onlyHere[0] ? { label: s.country ?? "The place", title: "Only Here", text: [s.onlyHere[0]], photo: take("exterior", null) } : null,
    s.onlyHere[1] ? { label: "Before you go", title: "Good to Know", text: s.onlyHere.slice(1), photo: take("exterior", "pool", null) } : null,
    // a third full-bleed chapter on The Exceptional Few: a photograph and the designation, nothing said twice
    ef ? { label: `${collectionNo(ef.collectionNumber)} · Hand-numbered, signed J.W.`, title: "The Exceptional Few", text: [] as string[], photo: take("pool", "exterior", null) } : null,
  ].filter((c): c is { label: string; title: string; text: string[]; photo: Shot } => !!c && !!c.photo);

  // no room cards filed: the house room record or the filed rooms text, in the same place
  const Rooms = rooms.length === 0 ? (roomsFallback ? <div className={`${WRAP} ${GAP} scroll-mt-32`}>{roomsFallback}</div> : null) : (
    <section id="rooms" aria-label="Rooms" className={`!bg-mist ${GAP}`}>
      <div className={WRAP}>
        <Head icon={stays?.icon ?? "tree-ring"} label={stays?.label ?? "Rooms"} title={stays?.title ?? "Where You’ll Sleep"} />
      </div>
      {promo && <p className={`${WRAP} ${T.label} mt-4 text-house`}>{promo}</p>}
      {bar && <div className={`${WRAP} mt-6`}>{bar}</div>}
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 md:gap-6 overflow-x-auto px-5 md:px-10 pb-4 [scrollbar-width:none]">
        {rooms.map((r) => (
          <li key={r.name} className="flex w-[78vw] max-w-[420px] shrink-0 snap-start flex-col bg-white">
            {r.photo
              ? <figure className="relative aspect-[4/5] overflow-hidden bg-mist"><Image src={r.photo.url} alt={r.photo.alt} fill sizes="(min-width:768px) 420px, 78vw" className="object-cover" /></figure>
              /* a room with no photograph filed says so, so the gap is seen (James, 28 Nov 2026: "for rooms add photo coming soon"), on the house seal (James, 15 Dec 2026: "use our logo in the placeholder") */
              : <div data-photo-missing={r.name} className="flex aspect-[4/5] flex-col items-center justify-center gap-4 bg-mist text-stone-text"><JwcoSeal size={64} className="opacity-80" /><p className={T.label}>Photo coming soon</p></div>}
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <h3 className="font-display font-medium text-[24px] leading-tight text-graphite">{r.name}</h3>
              <p className={`${T.label} mt-3 text-stone-text`}>{r.facts?.length ? r.facts.join(" · ") : r.sleeps ? `Sleeps ${r.sleeps}` : ""}{r.flag ? ` · ${r.flag}` : ""}</p>
              {r.lede && <p className={`${T.body} mt-3 line-clamp-3 text-graphite`}>{r.lede}</p>}
              {r.features && r.features.length > 0 && <ul className={`${T.body} mt-3 space-y-1 text-stone-text`}>{r.features.slice(0, 3).map((f) => <li key={f}>· {f}</li>)}</ul>}
              <div className="mt-auto pt-6">
                {r.list
                  ? <p className="font-display text-[28px] leading-none text-graphite">{r.now && <s className="mr-2 text-[18px] text-stone-text">{r.list}</s>}{r.now ?? r.list}</p>
                  : <p className={`${T.label} text-graphite`}>Rate on enquiry</p>}
                {r.list && <p className={`${T.label} mt-2 text-stone-text`}>{r.basis ?? basis}</p>}
                <div className="mt-4">{r.action ?? <a href="#reserve" className="ledger-btn-ghost">Check dates</a>}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {footnote ? <p className={`${WRAP} ${T.label} mt-6 text-stone-text`}>{footnote}</p> : v.lib.ratesNote ? <p className={`${WRAP} ${T.body} mt-6 max-w-[62ch] text-stone-text`}>{v.lib.ratesNote}</p> : null}
      {after ? <div className={WRAP}>{after}</div> : null}
    </section>
  );
  return (
    <>
      <section id="why" aria-label="Why it is here" className={`${WRAP} pt-8 md:pt-10 pb-[72px] md:pb-[120px] scroll-mt-32`}>
        {ef
          ? <Head icon="sun" label={<><span className="text-house">The Exceptional Few · {collectionNo(ef.collectionNumber)}</span> · Hand-numbered, signed J.W.</>} title="Why It Made the Cut" />
          : <Head icon="sun" label={<>{s.ledgerId ? <span className="text-house">{s.ledgerId}</span> : "Being filed"}{vetting ? ` · ${vetting}` : ""}</>} title="Why I Added It" italic />}
        {/* At a glance (James, 23 Nov 2026): the quick facts beside the words, from the record only; nothing shows that is not filed. */}
        <div className="mt-5 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* The introduction, set as an opening (James, 24 Nov 2026): the first sentence large with a drop capital, the rest in the house italic.
              All of it in the house italic (James, 27 Nov 2026: "use the better font on intro as it's boring now"); the drop capital stays upright. */}
          <div className="max-w-3xl">
            <p className="font-display italic font-medium text-[27px] leading-[1.18] md:text-[38px] md:leading-[1.14] text-graphite first-letter:not-italic first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[72px] first-letter:leading-[0.78] md:first-letter:text-[104px]">{introFirst}</p>
            {introRest && <p className={`${T.lead} mt-5 clear-left text-graphite`}>{introRest}</p>}
            {signed && <Signature className="mt-5 clear-left w-24 md:w-28" label="Signed, J.W." />}
          </div>
          {glance.length > 0 && (
            <dl aria-label={`${s.name} at a glance`} className="grid grid-cols-2 gap-x-6 border-t-2 border-[color:var(--jw-stone)] lg:grid-cols-1">
              {glance.map((g) => (
                <div key={g.label} className={`flex items-start gap-3 border-b border-[color:var(--jw-hairline)] py-3.5 ${g.wide ? "col-span-2 lg:col-span-1" : ""}`}>
                  <span aria-hidden className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center text-graphite"><FieldIcon name={g.icon} height={18} /></span>
                  <div className="min-w-0"><dt className={`${T.label} text-stone-text`}>{g.label}</dt><dd className="mt-1 font-display text-[19px] leading-snug text-graphite first-letter:uppercase">{g.value}</dd></div>
                </div>
              ))}
            </dl>
          )}
        </div>
        {ef && cut.length > 0 && (
          <ol aria-label="Why it made the cut" className="mt-12 grid gap-8 border-t-2 border-[color:var(--jw-stone)] pt-8 md:grid-cols-3 md:gap-10">
            {cut.map((c, i) => (
              <li key={c.body}>
                <p className={`${T.label} text-house`}>{String(i + 1).padStart(2, "0")}{c.title ? ` · ${c.title}` : ""}</p>
                <p className={`${T.body} mt-3 text-graphite`}>{c.body}</p>
              </li>
            ))}
          </ol>
        )}
        {ef?.jamesNote && (
          <figure className="mt-14 max-w-3xl border-t border-[color:var(--jw-hairline)] pt-8">
            <p className={`${T.label} text-stone-text`}>From the founder</p>
            <blockquote className="mt-4 font-display italic text-[26px] leading-[1.25] md:text-[34px] text-graphite">&ldquo;{ef.jamesNote.text}&rdquo;</blockquote>
            <figcaption className="mt-5 flex items-end justify-between gap-6"><span className={`${T.label} text-stone-text`}>James Papagno · {ef.jamesNote.where} · {ef.jamesNote.when}</span><Signature className="w-20" /></figcaption>
          </figure>
        )}
        {!ef && s.why.filter((w) => !w.title).length > 0 && <div className={`${T.body} mt-6 max-w-[62ch] space-y-4 text-graphite`}>{s.why.filter((w) => !w.title).map((w) => <p key={w.body}>{w.body}</p>)}</div>}
        {!ef && s.why.filter((w) => w.title).length > 0 && (
          <div className="mt-10 max-w-3xl border-b border-[color:var(--jw-hairline)] [&>div]:!bg-transparent [&_h3_span]:italic">
            {s.why.filter((w) => w.title).map((w, i) => <AccordionRow key={w.title} as="h3" title={w.title} defaultOpen={i === 0} icon={<FieldIcon name={ICONS[i % ICONS.length]} height={18} />}>{w.body}</AccordionRow>)}
          </div>
        )}
      </section>
      {gallery && <>{gallery}{Rooms}</>}
      {!gallery && (variant === "a" || variant === "d") && <>
        {chapters.slice(0, 1).map((c, i) => <Chapter key={c.label} no={`0${i + 1}`} grand={!!ef} {...c} />)}
        {Rooms}
        {chapters.slice(1).map((c, i) => <Chapter key={c.label} no={`0${i + 2}`} grand={!!ef} {...c} />)}
      </>}
      {variant === "b" && <>
        <div className={`${WRAP} space-y-[72px] md:space-y-[120px] pb-[72px] md:pb-[120px]`}>
          <Spread shots={[take("exterior", null), take("pool", null), take("experiences", null)].filter((p): p is Shot => !!p)} />
          {s.onlyHere.length > 0 && <Split label={s.country ?? "The place"} title="Only Here" text={s.onlyHere} photo={take("exterior", null)} />}
        </div>
        {Rooms}
        <div className={`${WRAP} ${GAP}`}>
          <Spread flip shots={[take("experiences", null), take("dining", null), take(null)].filter((p): p is Shot => !!p)} />
        </div>
      </>}
      {variant === "c" && <>
        {Rooms}
        {chapters.slice(0, 2).map((c, i) => <Chapter key={c.label} no={`0${i + 1}`} {...c} />)}
        <div className={`${WRAP} ${GAP}`}>
          <Spread shots={[take("pool", null), take("exterior", null), take("dining", null)].filter((p): p is Shot => !!p)} />
        </div>
      </>}
    </>
  );
}

// What you can expect: what there is to do and what the stay gives you, in one place, told once.
const ICONS: FieldIconName[] = ["sun", "frond", "tree-ring", "coral"];
export function SampleExpect({ v, cards, children, labels }: { v: View; cards: { title: string; image?: string; alt?: string }[]; children?: React.ReactNode; /** Gatherings tells the same section for a group */ labels?: { label: string; title: string; rows: [string, string] } }) {
  const { s } = v;
  const list = (items: string[]) => <ul className="space-y-2">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
  const shown = cards.filter((c) => c.image);
  const told = s.experiences.paras.length > 0 || s.experiences.items.length > 0;
  const rows = [
    ...(s.experiences.items.length ? [{ title: "Things to do", body: list(s.experiences.items) }] : []),
    ...(s.features.items.length || s.features.paras.length ? [{ title: "What the stay gives you", body: <>{s.features.paras.length > 0 && <div className="space-y-3">{s.features.paras.map((x) => <p key={x}>{x}</p>)}</div>}{s.features.items.length > 0 && <div className={s.features.paras.length ? "mt-3" : ""}>{list(s.features.items)}</div>}</> }] : []),
    ...(!told && s.facts.signature_experiences ? [{ title: "Signature experiences", body: <p>{s.facts.signature_experiences}</p> }] : []),
    // "Who it is for" is not repeated here: Best for sits in the at-a-glance facts at the top (James, 23 Nov 2026).
  ];
  if (v.expect) {
    // Picture cards (James, 24 Nov 2026): each experience and each feature is a photograph, its name and one line, in a
    // sideways scroll like the rooms. No box. The line folds under the name. A card with no photograph filed says so.
    const lead = (s.experiences.paras[0]?.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? "").trim();
    const row = (label: string, list: NonNullable<View["expect"]>["experiences"]) => list.length === 0 ? null : (
      <div className="mt-10 border-t-2 border-[color:var(--jw-stone)] pt-5">
        <p className={`${T.label} text-stone-text`}>{label} · {list.length}</p>
        <ul aria-label={label} className="mt-5 flex snap-x snap-mandatory gap-4 md:gap-6 overflow-x-auto pb-3 [scrollbar-width:none]">
          {list.map((c) => (
            <li key={c.title} className="w-[70vw] max-w-[340px] shrink-0 snap-start">
              {c.photo
                ? <figure className="relative aspect-[4/5] overflow-hidden bg-mist"><Image src={c.photo.url} alt={c.photo.alt} fill sizes="(min-width:768px) 340px, 70vw" className="object-cover" />
                    {/* an AI picture says so on the picture: white lettering, no box (James, 28 Nov 2026) */}
                    {c.photo.ai && <figcaption data-ai-picture className={`${T.label} absolute bottom-3 left-3 right-3 text-white [text-shadow:0_1px_2px_rgba(0,0,0,.85),0_0_10px_rgba(0,0,0,.6)]`}>Image coming soon · AI generated</figcaption>}
                  </figure>
                : <div data-image-missing={c.title} className="flex aspect-[4/5] flex-col items-center justify-center gap-4 bg-mist text-stone-text"><JwcoSeal size={64} className="opacity-80" /><p className={T.label}>Image coming soon</p></div>}
              {/* the description folds under the name (James, 28 Nov 2026); the words stay in the page source */}
              {c.line
                ? <details className="group mt-4 border-b border-[color:var(--jw-border,#DCD7D0)] pb-3">
                    <summary className="flex cursor-pointer list-none items-baseline justify-between gap-3 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-display font-medium text-[22px] leading-tight text-graphite">{c.title}</h3>
                      <span aria-hidden className="font-mono text-[18px] leading-none text-stone-text transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                    </summary>
                    <p className={`${T.body} mt-2 text-stone-text`}>{c.line}</p>
                  </details>
                : <h3 className="mt-4 font-display font-medium text-[22px] leading-tight text-graphite">{c.title}</h3>}
            </li>
          ))}
        </ul>
      </div>
    );
    return (
      <section id="expect" aria-label="What you can expect" className="bg-white scroll-mt-32">
        <Head icon="mountain-sun" label={labels?.label ?? "Experiences and the stay"} title={labels?.title ?? "What You Can Expect"} />
        {lead && <p className={`${T.lead} mt-6 max-w-3xl text-graphite`}>{lead}</p>}
        {row(labels?.rows[0] ?? "Things to do", v.expect.experiences)}
        {row(labels?.rows[1] ?? "At the stay", v.expect.features)}
        {v.expect.also && <p className={`${T.body} mt-8 max-w-[62ch] text-graphite`}>{v.expect.also}</p>}
      </section>
    );
  }
  if (!rows.length && !s.experiences.paras.length && !shown.length) return null;
  return (
    <section id="expect" aria-label="What you can expect" className="bg-white scroll-mt-32">
      <Head icon="mountain-sun" label="Experiences and the stay" title="What You Can Expect" />
      {/* Across the page (James, 23 Nov 2026): the words in the house italic on the left, the folds on the right, no box. */}
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {s.experiences.paras.length > 0 && <div className={`${T.lead} max-w-[58ch] space-y-5 text-graphite`}>{s.experiences.paras.map((x) => <p key={x}>{x}</p>)}</div>}
        {rows.length > 0 && (
          <div className={`border-b border-[color:var(--jw-hairline)] [&>div:first-child]:border-t-2 [&>div:first-child]:border-t-[color:var(--jw-stone)] ${s.experiences.paras.length ? "" : "lg:col-span-2 max-w-3xl"}`}>
            {rows.map((r, i) => <AccordionRow key={r.title} as="h3" title={r.title} defaultOpen={i === 0} icon={<FieldIcon name={ICONS[i % ICONS.length]} height={18} />}>{r.body}</AccordionRow>)}
          </div>
        )}
      </div>
      {shown.length > 0 && (
        <ul className="mt-8 -mx-5 md:-mx-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:px-10 pb-2 [scrollbar-width:none]">
          {shown.map((c) => (
            <li key={c.title} className="w-[70vw] max-w-[340px] shrink-0 snap-start">
              <figure className="relative aspect-[4/5] overflow-hidden bg-mist"><Image src={c.image as string} alt={c.alt ?? c.title} fill sizes="(min-width:768px) 340px, 70vw" className="object-cover" /></figure>
              <p className="mt-3 font-display text-[20px] leading-snug text-graphite">{c.title}</p>
            </li>
          ))}
        </ul>
      )}
      {children}
    </section>
  );
}

// Iggi, introduced: who he is and what to ask, in one card with his mark; the house's own chat sits inside, unchanged.
export function SampleIggi({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section id="ask-iggi" aria-label={`Ask Iggi about ${name}`} className="border border-[color:var(--jw-hairline)] bg-mist">
      <div className="flex items-start gap-4 p-5 md:p-8">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-graphite"><IggiMark size={38} decorative /></span>
        <div>
          <p className={`${T.label} text-stone-text`}>Iggi · the house field guide</p>
          <h2 className={`${T.h2} mt-2 text-graphite`}>Ask Iggi About {name}</h2>
          <p className={`${T.lead} mt-3 max-w-2xl text-graphite`}>Iggi is the house&rsquo;s AI guide. He answers from the Ledger, says where each answer comes from, and hands prices and bookings to a person.</p>
          <p className={`${T.body} mt-2 max-w-2xl text-stone-text`}>{HOUSE_AI_LINE}</p>
          <p className={`${T.label} mt-5 text-stone-text`}>Try asking</p>
          <ul className={`${T.body} mt-2 space-y-1 text-graphite`}>
            <li>Which room suits us?</li>
            <li>What is the best month to go?</li>
            <li>How do we get there?</li>
          </ul>
        </div>
      </div>
      <div className="px-3 pb-3 md:px-8 md:pb-8">{children}</div>
    </section>
  );
}

export function SampleSwitch({ slug, variant }: { slug: string; variant: Variant }) {
  return (
    <nav aria-label="Layout samples" className="bg-ink-deep text-white">
      <div className={`${WRAP} flex flex-wrap items-center gap-x-8 gap-y-3 py-6`}>
        <p className={`${T.label} text-white/60`}>Layout samples · preview only</p>
        {SAMPLES.map((x) => <Link key={x.variant} href={`/journal-style/samples/${x.variant}/${x.slug}`} className={`${T.label} ${x.variant === variant ? "text-white underline underline-offset-4" : "text-white/75"}`}>{x.name}</Link>)}
        <Link href={`/stays/${slug}?journal=1`} className={`${T.label} text-white/75`}>Today&rsquo;s page</Link>
      </div>
    </nav>
  );
}
