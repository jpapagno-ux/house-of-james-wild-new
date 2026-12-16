import Link from "next/link";
import { FieldIcon, type FieldIconName } from "@/components/ledger/FieldIcon";
import MapBoot from "@/components/journey/MapBoot";
import type { ShipDay } from "@/lib/content/ships/types";
import { lowest, usd, type VoyageCtx } from "@/lib/journal-style/voyage";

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
  return (
    <section id="itinerary" aria-label="The voyage, day by day" className="scroll-mt-32">
      <Head icon="compass" label={<>{it.nights ? `${it.nights} nights` : "The voyage"} · {undash(it.direction)}</>} title="Day by Day" lede={it.name.replace(/,\s*\d+ nights?$/i, "")} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start">
          {map ? <><link rel="stylesheet" href="/maps/jw-maps.css" precedence="default" />{map.figCss && <link rel="stylesheet" href={map.figCss} precedence="default" />}<div className="ship-route bg-paper" dangerouslySetInnerHTML={{ __html: map.html }} /><MapBoot /></> : <RouteSketch days={it.days} title={`Route of ${it.name} aboard ${ctx.ship.name}`} />}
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
  const card = (x: (typeof list)[number]) => (
    <li key={x.slug} className="border-b border-[color:var(--jw-hairline)]">
      <Link href={`${ctx.shipHref}/${x.slug}`} className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
        <span className="min-w-0 flex-1">
          <span className="block font-display font-medium text-[22px] leading-tight text-graphite group-hover:text-house">{x.it.name.replace(/,\s*\d+ nights?$/i, "")}</span>
          <span className={`${T.label} mt-1 block text-stone-text`}>{x.it.nights ? `${x.it.nights} nights · ` : ""}{undash(x.it.direction)}{x.next ? ` · next ${D(x.next, false)}` : ""}</span>
        </span>
        <span className="text-right">
          {x.from ? <span className="block font-display text-[24px] leading-none text-graphite">From {usd(x.from)}</span> : <span className={`${T.label} text-graphite`}>Fare on enquiry</span>}
          <span className={`${T.label} mt-1 block text-stone-text`}>{x.sailings} sailing{x.sailings === 1 ? "" : "s"} · {ctx.basis}</span>
        </span>
      </Link>
    </li>
  );
  return (
    <section id="voyages" aria-label="Voyages" className="scroll-mt-32">
      <Head icon="signal-flag" label={`${list.length} voyages with dated sailings`} title="Choose Your Voyage" lede={`Each voyage has its own page with the day by day, its sailings and every ${ctx.basis.startsWith("per suite") ? "suite" : "cabin"} fare.`} />
      <ul className="mt-10 max-w-4xl border-t-2 border-[color:var(--jw-stone)]">{list.slice(0, 10).map(card)}</ul>
      {list.length > 10 && (
        <details className="group mt-2 max-w-4xl">
          <summary className="ledger-btn-ghost cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden">Show all {list.length} voyages</summary>
          <ul>{list.slice(10).map(card)}</ul>
        </details>
      )}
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
  const row = (d: (typeof ctx.departures)[number]) => {
    const lo = lowest(d);
    const fares = Object.entries(d.prices ?? {}).filter((e): e is [string, number] => typeof e[1] === "number" && e[1] > 0);
    const left = d.cabinsLeft ? Object.values(d.cabinsLeft).reduce((a, b) => a + (b ?? 0), 0) : null;
    const status = d.status && !/^open$/i.test(d.status) ? d.status : left === 0 ? "Waitlist" : null;
    const nights = d.nights ?? (d.dateTo ? Math.round((Date.parse(d.dateTo) - Date.parse(d.date)) / 864e5) : null);
    const href = !ctx.itinerary ? ctx.itinOf(d) : null;
    return (
      <li key={`${d.date}-${d.itinerary}`} className="border-b border-[color:var(--jw-hairline)]">
        <details className="group py-4">
          <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 md:grid-cols-[13rem_1fr_auto] [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[20px] leading-tight text-graphite [font-variant-numeric:lining-nums]">{D(d.date)}{d.dateTo ? <span className="block text-[15px] text-stone-text">to {D(d.dateTo)}</span> : null}</span>
            <span className="order-3 col-span-2 md:order-none md:col-span-1">
              <span className="block text-[16px] text-graphite">{undash(d.itinerary.replace(/,\s*\d+ nights?$/i, ""))}</span>
              <span className={`${T.label} mt-1 block text-stone-text`}>{nights ? `${nights} nights · ` : ""}{undash(d.direction)}{status ? ` · ${status}` : ""}</span>
            </span>
            <span className="text-right">
              {lo ? <span className="block font-display text-[24px] leading-none text-graphite">{usd(lo.amount)}</span> : <span className={`${T.label} text-graphite`}>Fare on enquiry</span>}
              <span className={`${T.label} mt-1 block text-stone-text`}>{fares.length > 1 ? "From · see all" : lo && lo.cabin !== "From" ? lo.cabin : "From"}</span>
            </span>
          </summary>
          <div className="mt-4 md:pl-[13rem]">
            {fares.length > 1 && (
              <table className="w-full max-w-xl text-[15px]">
                <caption className={`${T.label} pb-2 text-left text-stone-text`}>Fare by {ctx.basis.startsWith("per suite") ? "suite" : "cabin"}, {ctx.basis}</caption>
                <tbody>{fares.sort((a, b) => a[1] - b[1]).map(([c, f]) => <tr key={c} className="border-t border-[color:var(--jw-hairline)]"><td className="py-2 pr-4 text-graphite">{c}{d.cabinsLeft?.[c] === 0 ? <span className="text-stone-text"> · waitlist</span> : d.cabinsLeft?.[c] ? <span className="text-stone-text"> · {d.cabinsLeft[c]} left</span> : null}</td><td className="py-2 text-right font-display text-[18px] text-graphite [font-variant-numeric:lining-nums_tabular-nums]">{usd(f)}</td></tr>)}</tbody>
              </table>
            )}
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {href && <Link href={`${ctx.shipHref}/${href}`} className="ledger-btn-ghost">This voyage, day by day</Link>}
              <a href="#reserve" className="ledger-btn-ghost">Hold this sailing</a>
            </p>
          </div>
        </details>
      </li>
    );
  };
  const first = keys.slice(0, 4), rest = keys.slice(4);
  const block = (k: string) => (
    <div key={k} className="mt-10">
      <p className={`${T.label} text-house`}>{M(k)} · {months[k].length} sailing{months[k].length === 1 ? "" : "s"}</p>
      <ul className="mt-3 border-t-2 border-[color:var(--jw-stone)]">{months[k].map(row)}</ul>
    </div>
  );
  return (
    <section id="dates" aria-label="Dates and fares" className="scroll-mt-32">
      <Head icon="wave" label={`${ctx.departures.length} sailings · fares ${ctx.basis}`} title="Dates & Fares" lede={ctx.from ? `From ${usd(ctx.from)} ${ctx.basis}, as ${s.operator} publishes them.` : null} />
      <div className="max-w-5xl">
        {first.map(block)}
        {rest.length > 0 && (
          <details className="group mt-6">
            <summary className="ledger-btn-ghost cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden">Show every sailing to {M(rest.at(-1) as string)}</summary>
            {rest.map(block)}
          </details>
        )}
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
