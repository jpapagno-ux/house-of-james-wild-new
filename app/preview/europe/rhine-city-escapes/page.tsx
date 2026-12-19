import Link from "next/link";
import SiteHeader from "@/components/ledger/SiteHeader";
import Breadcrumbs from "@/components/ledger/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

// Preview: the river cross-sell for Other Europe (James, 19 Dec 2026: "look at a sample cross sell river cruise
// itinerary by AMA waterways example and use an Amsterdam stay"). One journey, three parts: nights in Amsterdam at
// INK Hotel Amsterdam, AmaWaterways' "City Escapes: The Rhine" (7 nights between Amsterdam and Basel), and what the
// house adds either side. Both are approved partners (James, 19 Dec 2026).
// Sources, kept as data and never linked: the cruise from amawaterways.com (read 19 Dec 2026), the hotel from
// mgallery.accor.com and all.accor.com (read 19 Dec 2026). Nothing from a booking site. AmaWaterways prints no fare
// on the page, so none is shown. The pictures are AI pictures of the setting only, labelled, until the partners'
// own photographs are filed.

const PATH = "/preview/europe/rhine-city-escapes";
export const metadata = buildMetadata({ title: "Amsterdam and the Rhine: a River Week with Nights Either Side (preview)", description: "Preview of the Other Europe river cross-sell: INK Hotel Amsterdam before or after AmaWaterways' seven-night City Escapes voyage on the Rhine.", path: PATH, noindex: true });

const C = "https://res.cloudinary.com/jhlnq5h5/image/upload/f_auto,q_auto,c_fill,g_auto";
const IMG = {
  rhine: `${C},w_2000,h_1125/jwco/voyages/regions/ai/rhine-valley`,
  amsterdam: `${C},w_1400,h_1050/jwco/voyages/regions/ai/amsterdam-canal`,
  strasbourg: `${C},w_1400,h_1050/jwco/voyages/regions/ai/strasbourg-petite-france`,
};

const DAYS: [string, string, string][] = [
  ["Day 1", "Basel, Switzerland", "Arrive and board. Welcome aboard."],
  ["Day 2", "Breisach, Germany", "Germany on one bank, France on the other: a day in either."],
  ["Day 3", "Strasbourg, France", "The capital of Alsace, with a locally guided tour and a dinner ashore of Alsace cooking."],
  ["Day 4", "Ludwigshafen, Germany", "For Heidelberg or Speyer."],
  ["Day 5", "Mainz, Germany", "Castles, and a choice of ways to see them."],
  ["Day 6", "Cologne, Germany", "A day in Cologne."],
  ["Day 7", "Amsterdam, Netherlands", "Arrive for the afternoon in the canal districts."],
  ["Day 8", "Amsterdam, Netherlands", "Leave the ship for home, or stay on in the city."],
];

// Every departure the operator lists, with its ship and direction. "A" ends in Amsterdam, "B" begins there.
const SAILINGS: [string, string, "A" | "B"][] = [
  ["2027-01-28", "AmaVenita", "A"], ["2027-02-07", "AmaSiena", "B"], ["2027-02-11", "AmaVenita", "B"], ["2027-02-14", "AmaSiena", "A"],
  ["2027-02-18", "AmaVenita", "A"], ["2027-02-21", "AmaSiena", "B"], ["2027-02-28", "AmaSiena", "A"], ["2027-03-04", "AmaVenita", "B"],
  ["2027-03-11", "AmaLucia", "A"], ["2027-11-07", "AmaStella", "A"], ["2027-11-14", "AmaStella", "B"], ["2027-11-21", "AmaViola", "B"],
  ["2027-11-21", "AmaStella", "A"], ["2028-01-20", "AmaLucia", "B"], ["2028-01-27", "AmaLucia", "A"], ["2028-02-06", "AmaSiena", "B"],
  ["2028-02-09", "AmaStella", "A"], ["2028-02-10", "AmaLucia", "B"], ["2028-02-13", "AmaSiena", "A"], ["2028-02-16", "AmaStella", "B"],
];
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const today = new Date().toISOString().slice(0, 10);
const AHEAD = SAILINGS.filter(([d]) => d >= today); // past sailings drop away (the Dates rule)
const BY_MONTH = AHEAD.reduce<Record<string, typeof AHEAD>>((g, s) => { const k = `${MONTH[Number(s[0].slice(5, 7)) - 1]} ${s[0].slice(0, 4)}`; (g[k] = g[k] || []).push(s); return g; }, {});
const day = (d: string) => `${Number(d.slice(8, 10))} ${MONTH[Number(d.slice(5, 7)) - 1].slice(0, 3)}`;

const INCLUDED = [
  "Your stateroom or suite, most with twin balconies",
  "All meals aboard, and The Chef's Table restaurant",
  "Wine, beer and soft drinks with lunch and dinner; the daily Sip & Sail hour",
  "Guided experiences ashore each day, in gentle, regular and active paces",
  "A Wellness Host, a Cruise Manager and Wi-Fi aboard",
];

const ROOMS: [string, string][] = [["Superior Room", "22 m², king bed or twins"], ["Deluxe Room", "26 m², king bed"]];

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-house">{children}</p>; }
function Ai({ className = "" }: { className?: string }) { return <span className={`absolute left-3 bottom-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/90 [text-shadow:0_1px_3px_rgba(0,0,0,.6)] ${className}`}>Image coming soon · AI generated</span>; }

function Part({ n, label, title, children }: { n: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t ledger-rule pt-8 mt-12 md:mt-16" aria-label={title}>
      <div className="flex items-baseline gap-4">
        <span className="ledger-display text-[2.4rem] leading-none text-house">{n}</span>
        <div><Eyebrow>{label}</Eyebrow><h2 className="ledger-display text-[1.75rem] md:text-4xl mt-1">{title}</h2></div>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function RhineCityEscapes() {
  return (
    <>
      <SiteHeader overlay />
      <main id="main" className="pb-24">
        {/* the opening: the river, the journey in one line */}
        <header className="relative min-h-[78svh] flex items-end text-white bg-[#1A1816]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.rhine} alt="The Middle Rhine between terraced vineyards, a castle on the ridge" className="absolute inset-0 w-full h-full object-cover" />
          <span aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(26,24,22,.45) 0,rgba(26,24,22,0) 28%,rgba(26,24,22,0) 48%,rgba(26,24,22,.92) 100%)" }} />
          <div className="relative w-full max-w-ledger mx-auto px-5 md:px-10 pb-10 md:pb-14">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/80">Other Europe · Before, Aboard, Beyond · Preview</p>
            <h1 className="ledger-display text-[2.5rem] leading-[1.02] md:text-[4.25rem] mt-3 max-w-[14ch]">Amsterdam and the Rhine</h1>
            <p className="mt-4 text-[17px] md:text-[19px] text-white/90 max-w-[52ch]">Two nights on the canals, seven on the river, and the house plans both ends: INK Hotel Amsterdam and AmaWaterways&rsquo; City Escapes voyage between Amsterdam and Basel.</p>
            <Ai className="!static mt-5 block" />
          </div>
        </header>

        <div className="max-w-ledger mx-auto px-5 md:px-10">
          <div className="mt-6"><Breadcrumbs trail={[{ name: "Home", path: "/" }, { name: "Other Europe", path: "/europe" }, { name: "Amsterdam and the Rhine", path: PATH }]} /></div>

          {/* the answer, quotable */}
          <p className="mt-8 max-w-3xl text-[18px] md:text-[20px] leading-relaxed">A river week is the easiest week in Europe: one unpacking, and the towns come to you. This one runs seven nights on the Rhine through Switzerland, France, Germany and the Netherlands, and it begins or ends in Amsterdam, so the house adds nights at INK Hotel Amsterdam, in the old centre near Central Station, on whichever side the ship leaves you.</p>

          {/* at a glance */}
          <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 border-t ledger-rule pt-6">
            {[["The journey", "9 nights or more"], ["Aboard", "7 nights, AmaWaterways"], ["Ashore", "2 nights or more in Amsterdam"], ["Sailings", `${AHEAD.length} ahead, 2027 and 2028`]].map(([k, v]) => (
              <div key={k}><dt className="font-mono text-[10px] uppercase tracking-[0.2em] ledger-muted">{k}</dt><dd className="ledger-display text-[1.25rem] leading-snug mt-1">{v}</dd></div>
            ))}
          </dl>

          <Part n="01" label="Before, or after" title="Nights in Amsterdam">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start">
              <div className="relative aspect-[4/3] bg-[#1A1816] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG.amsterdam} alt="A canal in the centre of Amsterdam, gabled houses and a stone bridge" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <Ai />
              </div>
              <div>
                <Eyebrow>The stay · being filed in the Ledger</Eyebrow>
                <h3 className="ledger-display text-[1.6rem] md:text-[2rem] mt-1">INK Hotel Amsterdam</h3>
                <p className="mt-1 text-[14.5px] ledger-muted">MGallery Collection · Nieuwezijds Voorburgwal, the old centre</p>
                <p className="mt-4 text-[16.5px] leading-relaxed">The former home of the Dutch newspaper De Tijd, redrawn by Concrete Architects: a newsroom turned hotel, with the Pressroom restaurant and bar on the ground floor and a quiet courtyard behind. It holds the Green Key certificate.</p>
                <ul className="mt-5 divide-y ledger-rule border-t border-b ledger-rule">
                  {ROOMS.map(([r, l]) => <li key={r} className="flex justify-between gap-4 py-2.5 text-[15px]"><span className="ledger-display text-[1.1rem]">{r}</span><span className="ledger-muted text-right">{l}</span></li>)}
                </ul>
                <p className="mt-4 text-[14.5px] ledger-muted">Sailing from Amsterdam: arrive two nights early and let the jet lag go on the canals. Sailing from Basel: the ship lands you here, and the house keeps your room for the nights after.</p>
              </div>
            </div>
          </Part>

          <Part n="02" label="Aboard · AmaWaterways" title="Seven Nights on the Rhine">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start">
              <div>
                <p className="text-[16.5px] leading-relaxed">City Escapes: The Rhine sails in the quiet months, January to March and again in November, when the river towns belong to the people who live in them. It runs both ways, so you choose which end Amsterdam sits on.</p>
                <ol className="mt-6">
                  {DAYS.map(([d, place, line]) => (
                    <li key={d} className="grid grid-cols-[64px_1fr] gap-3 border-t ledger-rule py-3">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] ledger-muted pt-1.5">{d}</span>
                      <span><span className="ledger-display text-[1.2rem] leading-snug block">{place}</span><span className="text-[14.5px] ledger-muted">{line}</span></span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-[13.5px] ledger-muted">Shown from Basel. Sailings that begin in Amsterdam run the same ports in reverse.</p>
              </div>
              <div>
                <div className="relative aspect-[4/3] bg-[#1A1816] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={IMG.strasbourg} alt="Half-timbered houses along a canal in the old quarter of Strasbourg" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  <Ai />
                </div>
                <h3 className="ledger-display text-[1.35rem] mt-6">What the fare covers</h3>
                <ul className="mt-3 space-y-2 text-[15px]">{INCLUDED.map((x) => <li key={x} className="border-t ledger-rule pt-2">{x}</li>)}</ul>
                <p className="mt-4 text-[14.5px] ledger-muted">Fares are per person, two sharing, and are confirmed by the house for your sailing. Travelling alone: AmaWaterways offers a 25% single supplement on some sailings.</p>
              </div>
            </div>

            <h3 className="ledger-display text-[1.35rem] mt-10">The sailings</h3>
            <div className="mt-3 border-t ledger-rule">
              {Object.entries(BY_MONTH).map(([m, rows], i) => (
                <details key={m} open={i === 0} className="border-b ledger-rule group">
                  <summary className="flex items-center justify-between gap-4 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="ledger-display text-[1.2rem]">{m}</span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] ledger-muted">{rows.length} {rows.length === 1 ? "sailing" : "sailings"} <span aria-hidden className="inline-block ml-1 transition-transform group-open:rotate-45">+</span></span>
                  </summary>
                  <ul className="pb-3">
                    {rows.map(([d, ship, dir]) => (
                      <li key={d + ship} className="grid grid-cols-[68px_1fr] sm:grid-cols-[80px_1fr_auto] gap-x-4 gap-y-1 items-center py-2.5 border-t border-dashed ledger-rule">
                        <span className="ledger-display text-[1.15rem]">{day(d)}</span>
                        <span className="text-[14.5px]"><span className="block">{dir === "A" ? "Basel to Amsterdam" : "Amsterdam to Basel"}</span><span className="ledger-muted">{ship} · Amsterdam nights {dir === "A" ? "after" : "before"}</span></span>
                        <Link href={`/plan?q=${encodeURIComponent(`Rhine City Escapes, ${ship}, ${d}, with INK Hotel Amsterdam ${dir === "A" ? "after" : "before"}`)}`} className="ledger-btn-ghost col-span-2 sm:col-span-1 justify-self-start sm:justify-self-end">Hold this sailing</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </Part>

          <Part n="03" label="Beyond" title="What the House Adds">
            <ul className="grid gap-px bg-[#DCD7D0] border border-[#DCD7D0] md:grid-cols-3">
              {[
                ["One plan, both ends", "The hotel nights, the ship and the transfers between them are held as one journey, with one person to call."],
                ["The other end, too", "In Basel the house builds the nights before or after with your advisor: the Alps and the lakes are a train ride away."],
                ["The river, then the valley", "Stay on in Other Europe: the Dolomites, Tuscany or the Douro pair with a Rhine week without doubling back."],
              ].map(([t, l]) => <li key={t} className="bg-white p-6"><p className="ledger-display text-[1.3rem] leading-tight">{t}</p><p className="mt-2 text-[15px] ledger-muted leading-relaxed">{l}</p></li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/plan?q=${encodeURIComponent("Amsterdam and the Rhine: INK Hotel Amsterdam with AmaWaterways City Escapes")}`} className="ledger-btn ledger-btn--house">Plan this with James</Link>
              <Link href="/europe" className="ledger-btn-ghost self-center">All of Other Europe</Link>
            </div>
          </Part>

          <p className="mt-12 text-[12.5px] ledger-muted max-w-3xl">Preview for James. Cruise facts from AmaWaterways, hotel facts from INK Hotel Amsterdam (MGallery Collection), each read on 19 December 2026. The pictures are AI pictures of the setting and are replaced when the partners&rsquo; photographs are filed.</p>
        </div>
      </main>
    </>
  );
}
