import Link from "next/link";
import Image from "next/image";
import HoldSailing from "./HoldSailing";
import { checkoutHref, checkoutReady } from "@/lib/voyages/checkout";
import { FieldIcon, type FieldIconName } from "@/components/ledger/FieldIcon";
import MapBoot from "@/components/journey/MapBoot";
import RouteViews from "@/components/maps/terrain/RouteViews";
import { routeViewsOn, terrainWaters } from "@/components/maps/terrain/flag";
import { terrainRoute } from "@/components/maps/terrain/routed";
import { readRoute, shipRouteId } from "@/lib/content/ships/routes";
import { volumeMark } from "@/lib/volumes";
import type { ShipDay } from "@/lib/content/ships/types";
import { lowest, usd, voyageExplore, voyageGuides, voyageMore, voyagePairs, voyageSeasons, VOYAGE_DECKS, VOYAGE_SOLO, itinSlug, voyageKey, voyageRegion, type VoyageCtx } from "@/lib/journal-style/voyage";

// The voyage's own sections on the locked stay template (JWC-STYLE-01 for Voyages, James, 16 Dec 2026): the day by day
// with its chart, the voyages a ship sails (each with its own page), every dated sailing with its fares, and what the
// fare includes. The same type, rules and spacing as the stay sections; no boxes, no vertical lines, hairlines only.
const T = {
  h2: "font-display font-medium leading-[1.05] text-[30px] md:text-[44px]",
  lead: "font-display italic leading-snug text-[20px] md:text-[24px]",
  body: "text-[16px] md:text-[17px] leading-relaxed",
  label: "font-mono text-[11px] tracking-[0.24em] uppercase",
};

function Head({ icon, label, title, lede }: { icon: FieldIconName; label: React.ReactNode; title: string; lede?: string | null }) {
  return (
    <header>
      <FieldIcon name={icon} height={28} className="text-graphite" />
      <p className={`${T.label} mt-4 text-stone-text`}>{label}</p>
      <h2 className={`${T.h2} mt-3 text-graphite`}>{title}</h2>
      {lede && <p className={`${T.lead} mt-5 max-w-3xl text-graphite`}>{lede}</p>}
    </header>
  );
}

const D = (iso: string, withDay = true) => new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-GB", { ...(withDay ? { weekday: "short" } : {}), day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const M = (iso: string) => new Date(`${iso.slice(0, 7)}-15T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const undash = (x: string) => x.replace(/\s*[\u2013\u2014]\s*/g, ", ");

/** A route chart drawn from the day by day's own positions: the sea in the house hatch, the line in crimson, each stop numbered. */
export function RouteSketch({ days, title }: { days: ShipDay[]; title: string }) {
  const pts = days.filter((d) => Number.isFinite(d.lat) && Number.isFinite(d.lng) && !(d.lat === 0 && d.lng === 0));
  if (pts.length < 2) return null;
  const W = 800, H = 460, P = 70;
  const lats = pts.map((p) => p.lat), lngs = pts.map((p) => p.lng);
  let [x0, x1, y0, y1] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  const span = Math.max(x1 - x0, (y1 - y0) * 1.4, 0.4);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  x0 = cx - span / 2; x1 = cx + span / 2; y0 = cy - (span * (H / W)) / 2; y1 = cy + (span * (H / W)) / 2;
  const X = (lng: number) => P + ((lng - x0) / (x1 - x0)) * (W - 2 * P);
  const Y = (lat: number) => H - P - ((lat - y0) / (y1 - y0)) * (H - 2 * P);
  const route = pts.map((p, i) => `${i ? "L" : "M"}${X(p.lng).toFixed(1)},${Y(p.lat).toFixed(1)}`).join(" ");
  const places = Object.values(pts.reduce<Record<string, { name: string; x: number; y: number; days: number[] }>>((a, p) => {
    const k = p.place; a[k] = a[k] ? { ...a[k], days: [...a[k].days, p.day] } : { name: p.place.split(",")[0], x: X(p.lng), y: Y(p.lat), days: [p.day] }; return a;
  }, {}));
  return (
    <figure className="bg-[color:var(--jw-mist,#F4F2EF)]">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={title}>
        <defs><pattern id="jw-voyage-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="9" stroke="rgba(107,99,90,0.12)" strokeWidth="1" /></pattern></defs>
        <rect width={W} height={H} fill="url(#jw-voyage-hatch)" />
        <path d={route} fill="none" stroke="#8B2525" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" />
        {places.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="13" fill="#FFFFFF" stroke="#2E2B28" strokeWidth="1.25" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono, monospace)" fill="#2E2B28">{p.days.length > 1 ? p.days[0] : p.days[0]}</text>
            <text x={p.x + 18} y={p.y - 10} fontSize="14" fontFamily="var(--font-display, serif)" fontStyle="italic" fill="#2E2B28">{p.name}</text>
          </g>
        ))}
      </svg>
      <figcaption className={`${T.label} px-4 py-3 text-stone-text`}>The route, drawn from the day by day · positions approximate</figcaption>
    </figure>
  );
}

/** The day by day: the chart, then each day folded under its title, the first open. */
export function VoyageDays({ ctx, map }: { ctx: VoyageCtx; map?: { html: string; figCss?: string } | null }) {
  const it = ctx.itinerary ?? (ctx.itineraries.length === 1 ? ctx.itineraries[0].it : null);
  if (!it || !it.days.length) return null;
  // The animated MapTiler 3D route, as on every ship page and journey (James, 16 Dec 2026: "update the animated maps to
  // the style using map tiler and other journeys"): one frame, two views, the chart behind the switch and as the fallback.
  const routed = routeViewsOn() && terrainWaters(ctx.waters) ? (readRoute(shipRouteId(ctx.ship, it)) ?? readRoute(itinSlug(it).replace(/-\d+-nights$/, ""))) : null;
  const terrain = routed ? { kind: "voyage" as const, ink: volumeMark("voyages"), title: `${ctx.ship.name}, ${it.name.replace(/,\s*\d+ nights?$/i, "")}`, exaggeration: 1.8, id: "voyage-3d",
    routes: [terrainRoute(it.name.split(":")[0], routed, it.days.map((d) => ({ day: d.day, name: d.place, lat: d.lat, lng: d.lng, mode: d.mode })))] } : null;
  const chart = map ? <><link rel="stylesheet" href="/maps/jw-maps.css" precedence="default" />{map.figCss && <link rel="stylesheet" href={map.figCss} precedence="default" />}<div className="ship-route bg-paper" dangerouslySetInnerHTML={{ __html: map.html }} /><MapBoot /></> : <RouteSketch days={it.days} title={`Route of ${it.name} aboard ${ctx.ship.name}`} />;
  return (
    <section id="itinerary" aria-label="The voyage, day by day" className="scroll-mt-32">
      <Head icon="compass" label={<>{it.nights ? `${it.nights} nights` : "The voyage"} · {undash(it.direction)}</>} title="Day by Day" lede={it.name.replace(/,\s*\d+ nights?$/i, "")} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          {terrain ? <RouteViews chart={chart} terrain={terrain} /> : chart}
        </div>
        <ol className="border-t-2 border-[color:var(--jw-stone)]">
          {it.days.map((d, i) => (
            <li key={`${d.day}-${d.place}`} className="border-b border-[color:var(--jw-hairline)]">
              <details className="group py-4" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-baseline gap-5 [&::-webkit-details-marker]:hidden">
                  <span className="w-12 shrink-0 font-display text-[30px] leading-none text-house [font-variant-numeric:lining-nums]">{String(d.day).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display font-medium text-[22px] leading-tight text-graphite">{undash(d.title)}</span>
                    <span className={`${T.label} mt-1 block text-stone-text`}>{undash(d.place)}{d.indicative ? " · indicative" : ""}</span>
                  </span>
                  <span aria-hidden className="font-mono text-[18px] leading-none text-stone-text transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                </summary>
                <p className={`${T.body} mt-3 pl-[68px] text-graphite`}>{undash(d.summary)}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
      {ctx.ship.routesNote && <p className={`${T.body} mt-8 max-w-[62ch] text-stone-text`}>{undash(ctx.ship.routesNote)}</p>}
    </section>
  );
}

/** A ship that sails many voyages: each as a card to its own page, soonest first. */
export function VoyageChoices({ ctx }: { ctx: VoyageCtx }) {
  if (ctx.itinerary || ctx.itineraries.length < 2) return null;
  const list = ctx.itineraries.filter((x) => x.sailings > 0).sort((a, b) => (a.next ?? "9").localeCompare(b.next ?? "9"));
  if (!list.length) return null;
  // Picture cards by region (James, 17 Dec 2026: "this section needs redefining"; "mobile optimized and desktop
  // optimized"): one swipe row a region on a phone, three and a bit across on a computer; regions in the order she sails.
  const fallback = { url: ctx.ship.hero.url, alt: ctx.ship.hero.alt, ai: false };
  const groups = new Map<string, { label: string; rows: { x: (typeof list)[number]; image: { url: string; alt: string; ai?: boolean } }[] }>();
  for (const x of list) {
    const r = voyageRegion(x.it);
    const k = r?.key ?? "more";
    if (!groups.has(k)) groups.set(k, { label: r?.label ?? "More voyages", rows: [] });
    groups.get(k)!.rows.push({ x, image: r?.image ?? fallback });
  }
  const card = ({ x, image }: { x: (typeof list)[number]; image: { url: string; alt: string; ai?: boolean } }) => (
    <li key={x.slug} className="w-[78vw] max-w-[360px] shrink-0 snap-start md:w-[30%] md:max-w-none">
      <Link href={ctx.itinHref(x.slug)} className="group block">
        <figure className="relative aspect-[4/3] overflow-hidden bg-mist">
          <Image src={image.url} alt={image.alt} fill sizes="(min-width:768px) 30vw, 78vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
          {image.ai && <figcaption className="absolute bottom-2 left-3 right-3 font-mono text-[10px] tracking-[0.2em] uppercase text-white [text-shadow:0_1px_2px_rgba(0,0,0,.85)]">Image coming soon · AI generated</figcaption>}
          {x.it.nights && <span className="absolute left-3 top-3 bg-white/95 px-2 py-1 font-mono text-[11px] tracking-[0.18em] uppercase text-graphite">{x.it.nights} nights</span>}
        </figure>
        <h4 className="mt-4 font-display font-medium text-[21px] leading-tight text-graphite group-hover:text-house">{undash(x.it.name.replace(/,\s*\d+ nights?$/i, ""))}</h4>
        {undash(x.it.direction) !== undash(x.it.name.replace(/,\s*\d+ nights?$/i, "")) && <p className="mt-1 text-[15px] leading-snug text-stone-text">{undash(x.it.direction)}</p>}
        <p className="mt-3 flex items-baseline justify-between gap-3 border-t border-[color:var(--jw-hairline)] pt-3">
          {x.from ? <span className="font-display text-[20px] leading-none text-graphite [font-variant-numeric:lining-nums]">From {usd(x.from)}</span> : <span className={`${T.label} text-graphite`}>Fare on enquiry</span>}
          <span className={`${T.label} shrink-0 text-stone-text`}>{x.next ? `Next ${D(x.next, false)}` : `${x.sailings} sailing${x.sailings === 1 ? "" : "s"}`}</span>
        </p>
      </Link>
    </li>
  );
  const keys = [...groups.keys()];
  return (
    <section id="voyages" aria-label="Voyages" className="scroll-mt-32">
      <Head icon="signal-flag" label={`${list.length} voyages · ${keys.length} ${keys.length === 1 ? "region" : "regions"}`} title="Choose Your Voyage" lede={`Each voyage has its own page with the day by day, its sailings and every ${ctx.basis.startsWith("per suite") ? "suite" : "cabin"} fare.`} />
      {keys.length > 1 && (
        <nav aria-label="Regions" className="mt-8 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {keys.map((k) => <a key={k} href={`#voyages-${k}`} className="house-chip shrink-0">{groups.get(k)!.label} · {groups.get(k)!.rows.length}</a>)}
        </nav>
      )}
      {keys.map((k) => {
        const g = groups.get(k)!;
        return (
          <div key={k} id={`voyages-${k}`} className="mt-12 scroll-mt-32">
            <h3 className="flex items-baseline justify-between gap-4 border-b border-[color:var(--jw-keyline)] pb-3">
              <span className="font-display italic text-[26px] md:text-[30px] leading-tight text-graphite">{g.label}</span>
              <span className={`${T.label} text-stone-text`}>{g.rows.length} {g.rows.length === 1 ? "voyage" : "voyages"}</span>
            </h3>
            <ul className="mt-6 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] md:mx-0 md:gap-6 md:px-0">{g.rows.map(card)}</ul>
          </div>
        );
      })}
    </section>
  );
}

/** Every dated sailing, by month, each with its lowest fare; the fare for every cabin or suite folds under it. */
export function VoyageDates({ ctx, planHref }: { ctx: VoyageCtx; planHref: string }) {
  const s = ctx.ship;
  if (!ctx.departures.length) return (
    <section id="dates" aria-label="Dates and fares" className="scroll-mt-32">
      <Head icon="wave" label="Dates and fares" title="Dates & Fares" lede="No sailing dates are published for the year ahead yet. The house holds your place and writes the moment they open." />
      <p className="mt-8"><Link href={planHref} className="ledger-btn ledger-btn--house">Ask for dates</Link></p>
    </section>
  );
  const months = ctx.departures.reduce<Record<string, typeof ctx.departures>>((a, d) => { const k = d.date.slice(0, 7); (a[k] ||= []).push(d); return a; }, {});
  const keys = Object.keys(months).sort();
  // One compact line a sailing (James, 16 Dec 2026, on the Wind Star screenshot): the dates and nights, the fare and
  // "Hold". What every sailing in a month shares (the voyage, its route, the day by day) is said once, above them.
  const shortDay = (iso: string) => new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const nameOf = (d: (typeof ctx.departures)[number]) => undash(d.itinerary.replace(/,\s*\d+ nights?$/i, ""));
  const key = voyageKey(ctx);
  const solo = VOYAGE_SOLO[ctx.slug];
  // a ship that can be paid for online books straight into checkout with the sailing chosen (James, 16 Dec 2026)
  const book = checkoutReady(ctx.ship.slug);
  const row = (d: (typeof ctx.departures)[number], same: boolean) => {
    const lo = lowest(d);
    const fares = Object.entries(d.prices ?? {}).filter((e): e is [string, number] => typeof e[1] === "number" && e[1] > 0);
    const left = d.cabinsLeft ? Object.values(d.cabinsLeft).reduce((a, b) => a + (b ?? 0), 0) : null;
    const status = d.status && !/^open$/i.test(d.status) ? d.status : left === 0 ? "Waitlist" : null;
    const nights = d.nights ?? (d.dateTo ? Math.round((Date.parse(d.dateTo) - Date.parse(d.date)) / 864e5) : null);
    const href = !ctx.itinerary && ctx.itineraries.length > 1 ? ctx.itinOf(d) : null;
    return (
      <li key={`${d.date}-${d.itinerary}`} id={`sailing-${d.date}`} className="scroll-mt-32 border-b border-[color:var(--jw-hairline)] py-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-display text-[20px] leading-tight text-graphite [font-variant-numeric:lining-nums]">{shortDay(d.date)}{d.dateTo ? <span className="text-stone-text"> to {shortDay(d.dateTo)}</span> : null}</p>
            <p className={`${T.label} mt-1 text-stone-text`}>{[nights ? `${nights} nights` : null, status].filter(Boolean).join(" · ")}</p>
            {!same && (href ? <Link href={ctx.itinHref(href)} className="mt-1 block text-[16px] text-graphite underline-offset-4 hover:underline">{nameOf(d)}</Link> : <p className="mt-1 text-[16px] text-graphite">{nameOf(d)}</p>)}
          </div>
          <div className="shrink-0 text-right">
            {lo ? <p className="font-display text-[22px] leading-none text-graphite [font-variant-numeric:lining-nums]">{usd(lo.amount)}</p> : <p className={`${T.label} text-graphite`}>Fare on enquiry</p>}
            {lo && lo.cabin !== "From" && fares.length === 1 && <p className={`${T.label} mt-1 text-stone-text`}>{lo.cabin}</p>}
            {lo && solo?.pct && <p className={`${T.label} mt-1 text-stone-text`}>Solo {usd(Math.round(lo.amount * solo.pct))}</p>}
            {book ? <Link href={checkoutHref(ctx.ship.slug, d.date)} className={`${T.label} mt-2 inline-block text-house underline underline-offset-4`}>Book</Link> : <HoldSailing slug={key} from={d.date.slice(0, 10)} to={(d.dateTo ?? (nights ? new Date(Date.parse(`${d.date.slice(0, 10)}T12:00:00Z`) + nights * 864e5).toISOString() : d.date)).slice(0, 10)} className={`${T.label} mt-2 inline-block text-house underline underline-offset-4`} />}
          </div>
        </div>
        {fares.length > 1 && (
          <details className="group mt-2">
            <summary className={`${T.label} cursor-pointer list-none text-stone-text [&::-webkit-details-marker]:hidden`}>Fare by {ctx.basis.startsWith("per suite") ? "suite" : "cabin"} <span aria-hidden className="ml-1 inline-block transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span></summary>
            <table className="mt-2 w-full max-w-xl text-[15px]">
              <caption className="sr-only">Fare by {ctx.basis.startsWith("per suite") ? "suite" : "cabin"}, {ctx.basis}</caption>
              <tbody>{fares.sort((a, b) => a[1] - b[1]).map(([c, f]) => <tr key={c} className="border-t border-[color:var(--jw-hairline)]"><td className="py-2 pr-4 text-graphite">{c}{d.cabinsLeft?.[c] === 0 ? <span className="text-stone-text"> · waitlist</span> : d.cabinsLeft?.[c] ? <span className="text-stone-text"> · {d.cabinsLeft[c]} left</span> : null}</td><td className="py-2 text-right font-display text-[18px] text-graphite [font-variant-numeric:lining-nums_tabular-nums]">{usd(f)}</td></tr>)}</tbody>
            </table>
          </details>
        )}
      </li>
    );
  };
  // Month accordions (James, 16 Dec 2026: "use accordions or a smarter way to show dates ... a lot of dates for cruises like
  // Windstar's"): one folded row a month, grouped by year, showing the count, the lowest fare and the sailing days at a
  // glance; open a month for each sailing and its fare by cabin. The first month opens on its own.
  const years = [...new Set(keys.map((k) => k.slice(0, 4)))];
  const day = (iso: string) => String(Number(iso.slice(8, 10)));
  const monthRow = (k: string, open: boolean) => {
    const list = months[k];
    const lows = list.map(lowest).filter((x): x is NonNullable<ReturnType<typeof lowest>> => !!x).map((x) => x.amount);
    const lo = lows.length ? Math.min(...lows) : null;
    const name = new Date(`${k}-15T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
    return (
      <li key={k} className="border-b border-[color:var(--jw-hairline)]">
        <details className="group/m" open={open}>
          <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-5 md:grid-cols-[11rem_1fr_auto_auto] [&::-webkit-details-marker]:hidden">
            <span className="font-display font-medium text-[24px] leading-none text-graphite">{name}</span>
            <span className="order-3 col-span-2 flex flex-wrap gap-1.5 md:order-none md:col-span-1" aria-label={`Sailing on the ${list.map((d) => day(d.date)).join(", ")}`}>
              {[...new Set(list.map((d) => day(d.date)))].map((x) => <span key={x} aria-hidden className="inline-flex h-8 min-w-8 items-center justify-center border border-[color:var(--jw-keyline)] px-1.5 font-display text-[16px] text-graphite [font-variant-numeric:lining-nums_tabular-nums]">{x}</span>)}
            </span>
            <span className="text-right">
              {lo ? <span className="block font-display text-[22px] leading-none text-graphite [font-variant-numeric:lining-nums]">from {usd(lo)}</span> : <span className={`${T.label} text-graphite`}>Fares on enquiry</span>}
              <span className={`${T.label} mt-1 block text-stone-text`}>{list.length} sailing{list.length === 1 ? "" : "s"}</span>
            </span>
            <span aria-hidden className="hidden md:block font-mono text-[20px] leading-none text-stone-text transition-transform group-open/m:rotate-45 motion-reduce:transition-none">+</span>
          </summary>
          {(() => {
            const names = [...new Set(list.map(nameOf))];
            const same = !!ctx.itinerary || names.length === 1;
            const first = list[0];
            // the day by day is already on this page when it is a voyage page or the ship sails one voyage
            const href = !ctx.itinerary && ctx.itineraries.length > 1 ? ctx.itinOf(first) : null;
            return (
              <div className="mb-6 md:ml-[11rem]">
                {same && (
                  <p className="pb-3 text-[16px] leading-relaxed text-graphite">
                    {href ? <Link href={ctx.itinHref(href)} className="underline underline-offset-4 hover:text-house">{names[0]}</Link> : ctx.itinerary ? undash(ctx.itinerary.name.replace(/,\s*\d+ nights?$/i, "")) : names[0]}<span className="text-stone-text"> · {undash(first.direction)}</span>
                  </p>
                )}
                <ul className="border-t border-[color:var(--jw-keyline)]">{list.map((d) => row(d, same))}</ul>
              </div>
            );
          })()}
        </details>
      </li>
    );
  };
  return (
    <section id="dates" aria-label="Dates and fares" className="scroll-mt-32">
      <Head icon="wave" label={`${ctx.departures.length} sailings · fares ${ctx.basis}`} title="Dates & Fares" lede={ctx.from ? `From ${usd(ctx.from)} ${ctx.basis}, as ${s.operator} publishes them. Open a month to see each sailing and its fare by ${ctx.basis.startsWith("per suite") ? "suite" : "cabin"}.` : null} />
      {VOYAGE_SOLO[ctx.slug] && <p className={`${T.body} mt-4 max-w-[62ch] text-graphite`}>{VOYAGE_SOLO[ctx.slug].line}</p>}
      <div className="max-w-5xl">
        {years.map((y, yi) => (
          <div key={y} className="mt-10">
            <p className={`${T.label} text-house`}>{y} · {keys.filter((k) => k.startsWith(y)).reduce((n, k) => n + months[k].length, 0)} sailings</p>
            <ul className="mt-3 border-t-2 border-[color:var(--jw-stone)]">{keys.filter((k) => k.startsWith(y)).map((k, i) => monthRow(k, yi === 0 && i === 0))}</ul>
          </div>
        ))}
      </div>
      <p className={`${T.body} mt-8 max-w-[62ch] text-stone-text`}>{undash(s.pricesNote)}</p>
    </section>
  );
}

/** What the fare includes and leaves out, as the operator publishes it. */
export function VoyageIncluded({ ctx }: { ctx: VoyageCtx }) {
  const s = ctx.ship;
  if (!s.inclusions.length && !(s.exclusions ?? []).length) return null;
  const col = (title: string, items: string[]) => items.length === 0 ? null : (
    <div>
      <p className={`${T.label} text-stone-text`}>{title}</p>
      <ul className={`${T.body} mt-3 border-t-2 border-[color:var(--jw-stone)]`}>{items.map((x) => <li key={x} className="border-b border-[color:var(--jw-hairline)] py-3 text-graphite">{undash(x)}</li>)}</ul>
    </div>
  );
  return (
    <section id="included" aria-label="What the fare includes" className="scroll-mt-32">
      <Head icon="lifebuoy" label={`As ${s.operator} publishes it`} title="What Your Fare Includes" />
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
        {col("Included", s.inclusions)}
        {col("Not included", s.exclusions ?? [])}
      </div>
      {s.children && <p className={`${T.body} mt-8 max-w-[62ch] text-stone-text`}>{undash(s.children)}</p>}
    </section>
  );
}


/** The Ship's Log (James, 16 Dec 2026): her particulars as a log entry, in place of the stay's postcard. Filed facts only. */
export function ShipLog({ ctx }: { ctx: VoyageCtx }) {
  const s = ctx.ship;
  if (!s.facts.length) return null;
  return (
    <section id="ship-log" aria-label={`${s.name} at a glance`} className="scroll-mt-32">
      <Head icon="anchor" label={`${s.name} at a glance · as ${s.operator} files her`} title="The Ship’s Log" />
      <dl className="mt-10 grid border-t-2 border-[color:var(--jw-stone)] md:grid-cols-2 md:gap-x-16">
        {s.facts.map(([k, val]) => (
          <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-[color:var(--jw-hairline)] py-4">
            <dt className={`${T.label} pt-1 text-stone-text`}>{k}</dt>
            <dd className={`${T.body} text-graphite`}>{undash(val)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Cruising the waters: the house's own guide for the place, its facts and the first-visit advice, folded; or, where
 *  no guide is filed yet, where she sails month by month from her dated sailings. */
export function VoyageWaters({ ctx }: { ctx: VoyageCtx }) {
  const guides = voyageGuides(ctx);
  if (guides.length) {
    const name = guides.map((g) => g.name).join(" & ");
    return (
      <section id="waters" aria-label={`Cruising ${name}`} className="scroll-mt-32">
        <Head icon="compass" label="The waters · from the house guides" title={`Cruising ${name}`} lede={guides[0].answer?.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ")} />
        {guides.map((g, gi) => (
          <div key={g.slug} className="mt-12">
            {guides.length > 1 && <p className={`${T.label} text-stone-text`}>{g.name}</p>}
            <dl className="mt-4 grid border-t-2 border-[color:var(--jw-stone)] md:grid-cols-2 md:gap-x-16">
              {g.facts.slice(0, 6).map(([k, val]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-[color:var(--jw-hairline)] py-4">
                  <dt className={`${T.label} pt-1 text-stone-text`}>{k}</dt>
                  <dd className={`${T.body} text-graphite`}>{undash(val)}</dd>
                </div>
              ))}
            </dl>
            {g.firstTime && (
              <div className="mt-8 max-w-3xl border-b border-[color:var(--jw-hairline)]">
                {g.firstTime.points.map(([t, b], i) => (
                  <details key={t} open={gi === 0 && i === 0} className="group border-t border-[color:var(--jw-hairline)] py-4">
                    <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-display italic text-[22px] leading-tight text-graphite">{t}</h3>
                      <span aria-hidden className="font-mono text-[18px] leading-none text-stone-text transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                    </summary>
                    <p className={`${T.body} mt-2 max-w-[62ch] text-stone-text`}>{undash(b)}</p>
                  </details>
                ))}
              </div>
            )}
            <p className="mt-6"><Link href={g.path} className="ledger-btn-ghost">Read the {g.name} guide</Link></p>
          </div>
        ))}
      </section>
    );
  }
  const months = voyageSeasons(ctx);
  if (!months.length) return null;
  return (
    <section id="waters" aria-label="Where she sails" className="scroll-mt-32">
      <Head icon="compass" label="The waters · from her dated sailings" title="Where She Sails, Month by Month" lede={undash(ctx.ship.overview.find((p) => /summer|winter|season/i.test(p))?.split(/(?<=[.!?])\s+/).find((x) => /summer|winter/i.test(x)) ?? "") || null} />
      <ul className="mt-10 max-w-4xl border-t-2 border-[color:var(--jw-stone)]">
        {months.map((m, i) => (
          <li key={m.month}>
            <details open={i === 0} className="group border-b border-[color:var(--jw-hairline)] py-4">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-[22px] leading-tight text-graphite">{M(m.month)}</h3>
                <span className={`${T.label} text-stone-text`}>{m.count} sailing{m.count === 1 ? "" : "s"} <span aria-hidden className="ml-3 inline-block font-mono text-[18px] leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span></span>
              </summary>
              <p className={`${T.body} mt-2 max-w-[70ch] text-stone-text`}>{m.voyages.join(" · ")}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StayCard({ s, when }: { s: { slug: string; name: string; hero: string | null; tagline: string | null; country: string | null }; when: string }) {
  return (
    <li className="w-[70vw] max-w-[340px] shrink-0 snap-start md:w-[30%] md:max-w-none">
      <Link href={`/stays/${s.slug}`} className="group block">
        <figure className="relative aspect-[4/5] overflow-hidden bg-mist">{s.hero && <Image src={s.hero} alt={`${s.name}${s.country ? `, ${s.country}` : ""}`} fill sizes="(min-width:768px) 340px, 70vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />}</figure>
        <p className={`${T.label} mt-4 text-stone-text`}>{when}{s.country ? ` · ${s.country}` : ""}</p>
        <h3 className="mt-2 font-display font-medium text-[22px] leading-tight text-graphite group-hover:underline underline-offset-4">{s.name}</h3>
        {s.tagline && <p className={`${T.body} mt-2 line-clamp-2 text-stone-text`}>{undash(s.tagline)}</p>}
      </Link>
    </li>
  );
}

/** Before & After the voyage (Timeless Voyages: Before · Aboard · Beyond; James, 17 Dec 2026: "do we offer pre and post
 *  trip info and experiences with scroll images"): the house's stays near the ports, then things to do there, each a
 *  swipe row of pictures on a phone and a wide row on a computer. */
export function VoyagePairs({ ctx }: { ctx: VoyageCtx }) {
  const p = voyagePairs(ctx);
  if (!p) return null;
  const row = "mt-5 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] md:mx-0 md:gap-6 md:px-0";
  const sub = (t: string, n: string) => (
    <h3 className="mt-12 flex items-baseline justify-between gap-4 border-b border-[color:var(--jw-keyline)] pb-3">
      <span className="font-display italic text-[24px] md:text-[28px] leading-tight text-graphite">{t}</span>
      <span className={`${T.label} text-stone-text`}>{n}</span>
    </h3>
  );
  return (
    <section id="before-after" aria-label="Before and after the voyage" className="scroll-mt-32">
      <Head icon="tree-ring" label={ctx.timeless ? "Before · Aboard · Beyond" : "Nights on land, from the house's Stays"} title={ctx.timeless ? "Before & Beyond the Voyage" : "Before & After the Voyage"}
        lede={p.note ? undash(p.note) : ctx.timeless ? "A Timeless Voyage is planned as one journey: the nights ashore either side, the days in port and the voyage between them, by one advisor." : null} />
      {p.before.length > 0 && <>
        {sub(`Before you sail${p.ports.embark ? ` from ${p.ports.embark}` : ""}`, `${p.before.length} ${p.before.length === 1 ? "stay" : "stays"}`)}
        <ul className={row}>{p.before.map((s) => <StayCard key={`b-${s.slug}`} s={s} when="Before you sail" />)}</ul>
      </>}
      {p.experiences.length > 0 && <>
        {sub("Ashore, Either Side", "From our stays there")}
        <ul className={row}>
          {p.experiences.map((x) => (
            <li key={`${x.stay}-${x.title}`} className="w-[70vw] max-w-[320px] shrink-0 snap-start md:w-[24%] md:max-w-none">
              <figure className="relative aspect-[4/5] overflow-hidden bg-mist">
                <Image src={x.photo.url} alt={x.photo.alt} fill sizes="(min-width:768px) 24vw, 70vw" className="object-cover" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#1A1816]/85 to-transparent" />
                <figcaption className="absolute inset-x-4 bottom-4 text-white">
                  {x.photo.ai && <span className="mb-2 block font-mono text-[10px] tracking-[0.2em] uppercase">Image coming soon · AI generated</span>}
                  <span className="block font-display text-[21px] leading-tight">{x.title}</span>
                  <span className="mt-1 block font-mono text-[10px] tracking-[0.2em] uppercase text-white/80">{x.stay}</span>
                </figcaption>
              </figure>
              {x.line && <p className={`${T.body} mt-3 line-clamp-3 text-stone-text`}>{undash(x.line)}</p>}
            </li>
          ))}
        </ul>
      </>}
      {p.after.length > 0 && <>
        {sub(`${ctx.timeless ? "Beyond the voyage" : "After you land"}${p.ports.disembark ? ` in ${p.ports.disembark}` : ""}`, `${p.after.length} ${p.after.length === 1 ? "stay" : "stays"}`)}
        <ul className={row}>{p.after.map((s) => <StayCard key={`a-${s.slug}`} s={s} when={ctx.timeless ? "Beyond the voyage" : "After you land"} />)}</ul>
      </>}
      <p className={`${T.body} mt-8 max-w-[62ch] text-stone-text`}>Where the house has no stay near the port yet, your advisor builds the nights and the days ashore around the voyage.</p>
    </section>
  );
}

/** More Voyages in these waters (a Timeless Voyage shows only the Timeless Voyages). */
export function VoyageMore({ ctx }: { ctx: VoyageCtx }) {
  const cards = voyageMore(ctx);
  if (!cards.length) return null;
  return (
    <section id="more" aria-label="More voyages" className="scroll-mt-32">
      <Head icon="hull" label={ctx.timeless ? "The collection" : `Also sailing ${ctx.watersName ?? "these waters"}`} title={ctx.timeless ? "More Timeless Voyages" : "More Voyages in These Waters"} />
      <ul className="mt-10 grid gap-8 md:grid-cols-3">
        {cards.map((c) => (
          <li key={c.slug}>
            <Link href={c.href} className="group block">
              <figure className="relative aspect-[4/3] overflow-hidden bg-mist">{c.image && <Image src={c.image.url} alt={c.image.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />}</figure>
              <p className={`${T.label} mt-4 text-stone-text`}>{c.eyebrow}</p>
              <h3 className="mt-2 font-display font-medium text-[24px] leading-tight text-graphite group-hover:underline underline-offset-4">{c.name}</h3>
              <p className={`${T.body} mt-2 line-clamp-2 text-stone-text`}>{undash(c.line)}</p>
              {c.price && <p className={`${T.label} mt-3 text-graphite`}>{c.price.label} {c.price.amount}</p>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Explore further: the house's own pages for the place, the country and the collection. */
export function VoyageExplore({ ctx }: { ctx: VoyageCtx }) {
  const links = voyageExplore(ctx);
  if (!links.length) return null;
  return (
    <nav aria-label="Explore further" className="border-t border-[color:var(--jw-keyline)] pt-8">
      <p className={`${T.label} text-stone-text`}>Explore further</p>
      <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">{links.map((l) => <li key={l.href}><Link href={l.href} className="ledger-btn-ghost">{l.label}</Link></li>)}</ul>
    </nav>
  );
}


// highest deck at the top once reversed for display: lower, main, upper, sun
const RANK = (d: string) => (/sun|top|sky/i.test(d) ? 4 : /upper/i.test(d) ? 3 : /main/i.test(d) ? 2 : /lower/i.test(d) ? 1 : 0);

/** Deck plans, as the operator publishes them; where none is filed, the line says it is on its way. */
export function VoyageDecks({ ctx }: { ctx: VoyageCtx }) {
  // filed on the ship's record (Galaxy Sirius) or gathered for this design (Four Seasons I)
  const d = VOYAGE_DECKS[ctx.slug] ?? (ctx.ship.deckPlans.length ? { decks: [...ctx.ship.deckPlans].sort((a, b) => RANK(b.deck) - RANK(a.deck)).reverse().map((x) => ({ deck: x.deck, url: x.image.url })), note: `As ${ctx.ship.operator} publishes them.` } : undefined);
  return (
    <section id="decks" aria-label="Deck plans" className="scroll-mt-32">
      <Head icon="porthole" label={`As ${ctx.ship.operator} publishes them`} title="Deck Plans" />
      {d ? <>
        <ol className="mt-10 border-t-2 border-[color:var(--jw-stone)]">
          {[...d.decks].reverse().map((x) => (
            <li key={x.deck} className="grid gap-4 border-b border-[color:var(--jw-hairline)] py-6 md:grid-cols-[8rem_1fr] md:items-center">
              <p className={`${T.label} text-stone-text`}>{x.deck}</p>
              <a href={x.url} target="_blank" rel="noopener" className="block bg-white"><Image src={x.url} alt={`${ctx.ship.name} deck plan, ${x.deck}`} width={2000} height={376} sizes="(min-width:768px) 80vw, 100vw" className="h-auto w-full" unoptimized /></a>
            </li>
          ))}
        </ol>
        <p className={`${T.body} mt-6 max-w-[62ch] text-stone-text`}>{d.note} Deck plans courtesy of {ctx.ship.operator}.</p>
      </> : <p className={`${T.body} mt-8 max-w-[62ch] text-stone-text`}>{ctx.ship.operator}&rsquo;s deck plan is on its way to the house. Every cabin above is listed with its deck, and the house sends the plan with your quote.</p>}
    </section>
  );
}
