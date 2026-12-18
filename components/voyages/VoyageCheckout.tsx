"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { priceCabin, schedule, type ShipSheet } from "@/lib/voyages/checkout-price";

// The voyage checkout (James, 16 Dec 2026): sailing, cabin, travellers, extras, then pay in full. One page, five steps,
// the price beside them the whole way. The figures shown here are the same ones the server charges (checkout-price.ts);
// extras are requests the house quotes, never charged here. With payments off it sends the same booking as a request.

const T = {
  h2: "font-display font-medium leading-[1.05] text-[26px] md:text-[34px] text-graphite",
  label: "font-mono text-[11px] tracking-[0.24em] uppercase",
  body: "text-[16px] leading-relaxed",
};
const usd = (n: number) => `US$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const day = (iso: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
const month = (iso: string) => new Date(`${iso.slice(0, 7)}-15T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const FIELD = "h-12 w-full border border-[color:var(--jw-keyline)] bg-white px-3 text-[16px] text-graphite rounded-[2px] focus:border-[color:var(--jw-graphite)] outline-none";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="border-t border-[color:var(--jw-keyline)] pt-8">
      <p className={`${T.label} text-house`}>Step {String(n).padStart(2, "0")}</p>
      <h2 className={`${T.h2} mt-2`}>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

// Nights before and after (James, 17 Dec 2026): only the house's own stays near the port where the voyage begins (before)
// or ends (after), nearest first; where there are none, the advisor builds the nights around the voyage.
const CUSTOM = "Custom build itinerary with an advisor";
function PortNights({ label, side, at, value, onChange }: { label: string; side: string; at: { port: string | null; stays: { name: string; slug: string; km: number }[] }; value: string; onChange: (v: string) => void }) {
  return (
    <label><span className={`${T.label} text-stone-text`}>{label}{at.port ? ` · ${side} at ${at.port}` : ""}</span>
      <select className={`${FIELD} mt-2`} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">None</option>
        {at.stays.map((s) => <option key={s.slug} value={s.name}>{s.name} · {s.km} km from the port</option>)}
        <option value={CUSTOM}>{CUSTOM}</option>
      </select>
      {!at.stays.length && <span className={`${T.body} mt-2 block text-[14px] text-stone-text`}>No house stay near {at.port ?? "this port"} yet: choose a custom build and your advisor plans the nights around the voyage.</span>}
    </label>
  );
}

export default function VoyageCheckout({ sheet, sailing: start, cabin: startCabin, shipHref, hero, canPay, accounts }: {
  sheet: ShipSheet; sailing: string | null; cabin: string | null; shipHref: string; hero: { url: string; alt: string };
  canPay: boolean; accounts: boolean;
}) {
  const [date, setDate] = useState(sheet.sailings.find((s) => s.date === start)?.date ?? sheet.sailings[0].date);
  const sailing = sheet.sailings.find((s) => s.date === date) ?? sheet.sailings[0];
  const [cabinType, setCabinType] = useState<string | null>(startCabin && sailing.cabins.some((c) => c.type === startCabin) ? startCabin : null);
  const cabin = sailing.cabins.find((c) => c.type === cabinType) ?? null;
  const [adults, setAdults] = useState(2);
  const [guests, setGuests] = useState<string[]>(["", ""]);
  const [before, setBefore] = useState(""), [after, setAfter] = useState("");
  const [flights, setFlights] = useState(false), [flightsFrom, setFlightsFrom] = useState("");
  const [insurance, setInsurance] = useState(false);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [who, setWho] = useState({ name: "", email: "" });
  const [accept, setAccept] = useState(false);
  const [state, setState] = useState<"idle" | "working" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  const max = cabin?.maxAdults ?? 2;
  const n = Math.min(adults, max);
  const priced = useMemo(() => (cabin ? priceCabin(sheet, cabin, n) : null), [sheet, cabin, n]);
  const plan = useMemo(() => (cabin && priced ? schedule(sheet, cabin.type, sailing.date, priced.total, new Date().toISOString().slice(0, 10)) : null), [sheet, cabin, priced, sailing.date]);
  const byMonth = useMemo(() => sheet.sailings.reduce<Record<string, typeof sheet.sailings>>((a, s) => { (a[s.date.slice(0, 7)] ||= []).push(s); return a; }, {}), [sheet]);
  const extrasLines = [before && `Nights before: ${before}`, after && `Nights after: ${after}`, flights && `Flights and transfers${flightsFrom ? ` from ${flightsFrom}` : ""}`, insurance && "Travel insurance", ...addOns, note && `Note: ${note}`].filter(Boolean) as string[];
  const ready = !!cabin && !!priced && accept && (cabin.left !== 0);

  function pickSailing(d: string) {
    setDate(d); setBefore(""); setAfter("");
    const s = sheet.sailings.find((x) => x.date === d);
    if (cabinType && !s?.cabins.some((c) => c.type === cabinType && c.left !== 0)) setCabinType(null);
  }

  async function pay() {
    if (!ready || !cabin) return;
    setState("working"); setMessage("");
    const choice = { ship: sheet.ship, sailing: sailing.date, cabin: cabin.type, adults: n, guests: guests.slice(0, n), acceptTerms: true, extras: { nightsBefore: before, nightsAfter: after, flights, flightsFrom, insurance, addOns, note } };
    if (canPay) {
      try {
        const res = await fetch("/api/v1/voyages/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(choice) });
        const data = await res.json().catch(() => ({}));
        if (data?.error?.code === "sign_in_required") { window.location.href = `/account/sign-in?next=${encodeURIComponent(`/voyages/checkout?ship=${sheet.ship}&sailing=${sailing.date}&cabin=${encodeURIComponent(cabin.type)}`)}`; return; }
        if (!res.ok || !data?.data?.url) { setState("error"); setMessage(data?.error?.message ?? "Something went wrong; nothing was charged."); return; }
        window.location.href = data.data.url;
      } catch { setState("error"); setMessage("Something went wrong; nothing was charged."); }
      return;
    }
    // Payments not switched on yet: the same booking goes to the house as a request (the house's enquiry endpoint).
    if (!who.name.trim() || !/^\S+@\S+\.\S+$/.test(who.email.trim())) { setState("error"); setMessage("Add your name and email so the house can reply."); return; }
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: who.name.trim(), email: who.email.trim(), where: `${sheet.name}, ${sailing.itinerary}`, when: `${day(sailing.date)} to ${day(sailing.dateTo)}`, nights: String(sailing.nights ?? ""), adults: n, children: 0,
        interests: [], contact: "email", hasAdvisor: false, travelNotes: false, website: "",
        message: `Book ${sheet.name}: ${sailing.itinerary}, ${day(sailing.date)} to ${day(sailing.dateTo)}, ${cabin.type}, ${n} ${n === 1 ? "guest" : "guests"}. ${priced!.lines.map((l) => `${l.label}: ${usd(l.amount)}`).join("; ")}. Total ${usd(priced!.total)}.${guests.filter(Boolean).length ? ` Guests: ${guests.slice(0, n).filter(Boolean).join(", ")}.` : ""}${extrasLines.length ? ` Extras requested: ${extrasLines.join("; ")}.` : ""}`,
        context: { trip: `${sheet.name}, ${sailing.itinerary}`, option: cabin.type, travellers: String(n), from: `/voyages/checkout?ship=${sheet.ship}&sailing=${sailing.date}` },
      }) });
      if (!res.ok) { setState("error"); setMessage("The request didn't send; please try again."); return; }
      setState("sent");
    } catch { setState("error"); setMessage("The request didn't send; please try again."); }
  }

  if (state === "sent") return (
    <div className="max-w-ledger mx-auto px-5 md:px-10 py-20">
      <p className={`${T.label} text-house`}>Sent to the house</p>
      <h1 className="font-display italic text-[40px] md:text-[56px] leading-[1.05] text-graphite mt-3">Your voyage is with us</h1>
      <p className={`${T.body} mt-5 max-w-[60ch] text-graphite`}>{sheet.name}, {sailing.itinerary}, {day(sailing.date)}, {cabin?.type}. The house confirms the {sheet.basis === "per-suite" ? "suite" : "cabin"} with {sheet.operator} and replies to {who.email} within one business day with how to pay. Nothing has been charged.</p>
      <p className="mt-8"><Link href={shipHref} className="ledger-btn-ghost">Back to {sheet.name}</Link></p>
    </div>
  );

  return (
    <div className="max-w-ledger mx-auto px-5 md:px-10 pt-8 pb-32">
      <p className={`${T.label} text-stone-text`}><Link href={shipHref} className="underline underline-offset-4">{sheet.name}</Link> · Book your voyage</p>
      <h1 className="font-display italic text-[40px] md:text-[56px] leading-[1.05] text-graphite mt-3">Book {sheet.name}</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div className="space-y-12">
          <Step n={1} title="Your Sailing">
            <label className="block"><span className={`${T.label} text-stone-text`}>Sailing date</span>
              <select className={`${FIELD} mt-2`} value={date} onChange={(e) => pickSailing(e.target.value)}>
                {Object.entries(byMonth).map(([m, list]) => (
                  <optgroup key={m} label={month(m)}>{list.map((s) => <option key={s.date} value={s.date}>{day(s.date, { weekday: "short", day: "numeric", month: "short" })} · {s.itinerary}{s.nights ? ` · ${s.nights} nights` : ""}</option>)}</optgroup>
                ))}
              </select>
            </label>
            <p className={`${T.body} mt-4 text-graphite`}><span className="font-display text-[22px]">{sailing.itinerary}</span><br /><span className="text-stone-text">{day(sailing.date)} to {day(sailing.dateTo)}{sailing.nights ? ` · ${sailing.nights} nights` : ""} · {sailing.direction.replace(/\s*[\u2013\u2014]\s*/g, ", ")}</span></p>
          </Step>

          <Step n={2} title={sheet.basis === "per-suite" ? "Your Suite" : "Your Cabin"}>
            <ul className="grid gap-3">
              {sailing.cabins.map((c) => {
                const full = c.left === 0;
                const on = c.type === cabinType;
                return (
                  <li key={c.type}>
                    <button type="button" disabled={full} onClick={() => { setCabinType(c.type); if (adults > c.maxAdults) setAdults(c.maxAdults); }} aria-pressed={on}
                      className={`flex w-full items-baseline justify-between gap-4 border px-4 py-4 text-left transition-colors ${on ? "border-graphite bg-[color:var(--jw-mist,#F4F2EF)]" : "border-[color:var(--jw-keyline)] hover:border-graphite"} disabled:cursor-not-allowed disabled:opacity-50`}>
                      <span><span className="block font-display text-[20px] leading-tight text-graphite">{c.type}</span>
                        <span className={`${T.label} mt-1 block text-stone-text`}>Up to {c.maxAdults} adults{c.left ? ` · ${c.left} left` : ""}</span></span>
                      {full
                        ? <span className={`${T.label} shrink-0 self-center border border-graphite px-2 py-1 text-graphite`}>Sold</span>
                        : <span className="shrink-0 text-right"><span className="block font-display text-[22px] leading-none text-graphite">{usd(c.fare)}</span>
                          <span className={`${T.label} mt-1 block text-stone-text`}>{sheet.basis === "per-suite" ? "the suite" : "per person"}</span></span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Step>

          <Step n={3} title="Who Is Travelling">
            <div className="flex items-center gap-4">
              <span className={`${T.label} text-stone-text`}>Adults</span>
              <div role="group" aria-label="Adults" className="inline-flex h-12 items-center border border-[color:var(--jw-keyline)]">
                <button type="button" className="h-full w-12 text-[20px]" aria-label="Fewer adults" onClick={() => setAdults(Math.max(1, n - 1))}>−</button>
                <span aria-live="polite" className="w-10 text-center font-display text-[22px]">{n}</span>
                <button type="button" className="h-full w-12 text-[20px]" aria-label="More adults" onClick={() => setAdults(Math.min(max, n + 1))}>+</button>
              </div>
            </div>
            {n === 1 && <p className={`${T.body} mt-4 text-graphite`}>{sheet.solo.kind === "per-suite" ? "Fares are per suite, so a solo traveller pays the suite fare and no supplement." : `Travelling solo: the single supplement is included in your price below, as ${sheet.operator} publishes it, and confirmed by the house.`}</p>}
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {Array.from({ length: n }, (_, i) => (
                <label key={i}><span className={`${T.label} text-stone-text`}>Guest {i + 1}, as on the passport</span>
                  <input className={`${FIELD} mt-2`} value={guests[i] ?? ""} onChange={(e) => setGuests((g) => { const x = [...g]; x[i] = e.target.value; return x; })} autoComplete={i === 0 ? "name" : "off"} /></label>
              ))}
            </div>
            <p className={`${T.body} mt-4 text-stone-text`}>Travelling with children? Say so in the note below and the house confirms the cabin and the fare for them.</p>
          </Step>

          <Step n={4} title="Extras">
            <p className={`${T.body} text-stone-text`}>The house arranges these around your voyage and quotes them separately; they are not charged today.</p>
            <div className="mt-6 grid gap-5">
              <PortNights label="Nights before you sail" side="Boarding" at={sailing.embark} value={before} onChange={setBefore} />
              <PortNights label="Nights after you land" side="Landing" at={sailing.disembark} value={after} onChange={setAfter} />
              <label className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5" checked={flights} onChange={(e) => setFlights(e.target.checked)} /><span className={T.body}>Flights and transfers</span></label>
              {flights && <label><span className={`${T.label} text-stone-text`}>Flying from</span><input className={`${FIELD} mt-2`} value={flightsFrom} onChange={(e) => setFlightsFrom(e.target.value)} placeholder="City or airport" /></label>}
              <label className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5" checked={insurance} onChange={(e) => setInsurance(e.target.checked)} /><span className={T.body}>Travel insurance</span></label>
              {sheet.addOns.map((a) => <label key={a} className="flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5" checked={addOns.includes(a)} onChange={(e) => setAddOns((x) => e.target.checked ? [...x, a] : x.filter((y) => y !== a))} /><span className={T.body}>{a}</span></label>)}
              <label><span className={`${T.label} text-stone-text`}>Anything else</span><textarea className={`${FIELD} mt-2 h-28 py-2`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Celebrations, diets, children, a cabin you'd like" /></label>
            </div>
          </Step>

          <Step n={5} title={canPay ? "Review and Pay" : "Review and Send"}>
            {sheet.includes.length > 0 && <>
              <p className={`${T.label} text-stone-text`}>Your fare includes</p>
              <ul className={`${T.body} mt-2 text-graphite`}>{sheet.includes.map((x) => <li key={x}>· {x.replace(/\s*[\u2013\u2014]\s*/g, ", ")}</li>)}</ul>
            </>}
            {sheet.termsHref && <p className="mt-6"><Link href={sheet.termsHref} target="_blank" className="ledger-btn-ghost">View terms</Link></p>}
            {sheet.terms.length > 0 && <details className="mt-4 border-y border-[color:var(--jw-hairline)] py-3"><summary className={`${T.label} cursor-pointer text-stone-text`}>{sheet.operator}&rsquo;s terms, in short</summary><ul className={`${T.body} mt-3 space-y-2 text-stone-text`}>{sheet.terms.map((x) => <li key={x}>{x.replace(/\s*[\u2013\u2014]\s*/g, ", ")}</li>)}</ul></details>}
            {!canPay && <div className="mt-6 grid gap-3 md:grid-cols-2">
              <label><span className={`${T.label} text-stone-text`}>Your name</span><input className={`${FIELD} mt-2`} value={who.name} onChange={(e) => setWho({ ...who, name: e.target.value })} autoComplete="name" /></label>
              <label><span className={`${T.label} text-stone-text`}>Email</span><input type="email" className={`${FIELD} mt-2`} value={who.email} onChange={(e) => setWho({ ...who, email: e.target.value })} autoComplete="email" /></label>
            </div>}
            <label className="mt-6 flex items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5" checked={accept} onChange={(e) => setAccept(e.target.checked)} />
              <span className={T.body}>I have read {sheet.operator}&rsquo;s terms{canPay ? `, and I understand ${plan?.kind === "deposit" ? "the deposit is paid today" : "the voyage is paid in full today"} and confirmed by the house with the operator` : ""}.</span></label>
          </Step>
        </div>

        {/* the price, beside the steps on a computer and at the foot of the screen on a phone */}
        <aside aria-label="Your voyage" className="lg:sticky lg:top-28 self-start">
          <div className="border border-[color:var(--jw-keyline)] bg-white">
            <figure className="relative aspect-[16/10] overflow-hidden bg-mist"><Image src={hero.url} alt={hero.alt} fill sizes="380px" className="object-cover" /></figure>
            <div className="p-5">
              <p className={`${T.label} text-stone-text`}>{sheet.operator}</p>
              <p className="font-display text-[24px] leading-tight text-graphite mt-1">{sailing.itinerary}</p>
              <p className={`${T.body} text-stone-text`}>{day(sailing.date)} to {day(sailing.dateTo)}</p>
              {priced ? <>
                <ul className="mt-4 border-t border-[color:var(--jw-hairline)]">{priced.lines.map((l) => <li key={l.label} className="flex justify-between gap-4 border-b border-[color:var(--jw-hairline)] py-2 text-[15px] text-graphite"><span>{l.label}</span><span className="shrink-0 font-display text-[17px] [font-variant-numeric:lining-nums_tabular-nums]">{usd(l.amount)}</span></li>)}</ul>
                <p className="mt-4 flex items-baseline justify-between"><span className={`${T.label} text-stone-text`}>Total</span><span className="font-display text-[32px] leading-none text-graphite [font-variant-numeric:lining-nums]">{usd(priced.total)}</span></p>
                {plan?.kind === "deposit" && <div className="mt-3 border-t border-[color:var(--jw-hairline)] pt-3 text-[15px] text-graphite">
                  <p className="flex justify-between"><span>{canPay ? "Pay today" : "Deposit"} ({sheet.deposit?.pct}% deposit)</span><span className="font-display text-[19px]">{usd(plan.payNow)}</span></p>
                  <p className="mt-1 flex justify-between text-stone-text"><span>Balance due {day(plan.balanceDue!)}</span><span className="font-display text-[17px]">{usd(plan.balance)}</span></p>
                  <p className={`${T.body} mt-2 text-[14px] text-stone-text`}>We email a reminder before the balance is due; pay it from your Trips.</p>
                </div>}
                {priced.perGuest && n > 1 && <p className={`${T.label} mt-1 text-right text-stone-text`}>{usd(priced.perGuest)} per guest</p>}
                {extrasLines.length > 0 && <p className={`${T.body} mt-3 text-stone-text`}>Plus extras the house quotes: {extrasLines.filter((x) => !x.startsWith("Note")).join(", ")}.</p>}
              </> : <p className={`${T.body} mt-4 text-stone-text`}>Choose a {sheet.basis === "per-suite" ? "suite" : "cabin"} to see your price.</p>}
              <button type="button" onClick={pay} disabled={!ready || state === "working"} className="ledger-btn ledger-btn--house mt-5 w-full justify-center disabled:opacity-40">
                {state === "working" ? "One moment" : canPay ? (plan?.kind === "deposit" ? `Pay ${usd(plan.payNow)} deposit` : `Pay ${priced ? usd(priced.total) : ""} in full`) : "Send to the house"}
              </button>
              {state === "error" && <p role="alert" className={`${T.body} mt-3 text-house`}>{message}</p>}
              <p className={`${T.body} mt-4 text-[14px] text-stone-text`}>{canPay
                ? `Secure payment by Stripe.${accounts ? " You'll sign in or create your account first, so your voyage lives in your Trips." : ""} The house confirms your ${sheet.basis === "per-suite" ? "suite" : "cabin"} with ${sheet.operator} within one business day; if it can't be confirmed, your payment is refunded in full.`
                : `Nothing is charged today. The house confirms your ${sheet.basis === "per-suite" ? "suite" : "cabin"} with ${sheet.operator} and replies within one business day with how to pay.`}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
