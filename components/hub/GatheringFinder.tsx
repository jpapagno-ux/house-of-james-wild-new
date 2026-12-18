"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

// Gatherings hub finder (James, 9 Dec 2026: "how can we list these stays more for families and groups ... features,
// prices and local experiences including chefs, private guides"). Filters by how many are coming, region, setting and
// what the house brings (a chef, a private guide, a children's programme). Squared graphite chips, never pills; the cards
// are the house's record cards, inked in Volume III. Every card is a page; nothing here is a booking.
export type FinderCard = {
  slug: string; href: string; name: string; place: string; country: string | null; region: string | null; regionLabel: string | null;
  setting: string | null; sleeps: number | null; sleepsLine: string | null; bedrooms: string | null; line: string; image: { url: string; alt: string };
  team: string[]; kids: boolean; partner: string | null; id: string;
};
const SIZES: [string, number][] = [["Any size", 0], ["6 or more", 6], ["8 or more", 8], ["10 or more", 10], ["12 or more", 12], ["16 or more", 16]];
const SETTING: Record<string, string> = { coast: "Coast and island", savanna: "Bush and savanna", mountain: "Mountain and valley", desert: "Desert and wild lands", jungle: "Jungle" };
const WITH: [string, (c: FinderCard) => boolean][] = [["A private chef", (c) => c.team.includes("Private chef")], ["A private guide", (c) => c.team.includes("Private guide")], ["A children's programme", (c) => c.kids]];

export default function GatheringFinder({ cards, ink }: { cards: FinderCard[]; ink: string }) {
  const [size, setSize] = useState(0);
  const [region, setRegion] = useState<string | null>(null);
  const [setting, setSetting] = useState<string | null>(null);
  const [want, setWant] = useState<string[]>([]);
  const regions = useMemo(() => [...new Map(cards.filter((c) => c.region).map((c) => [c.region as string, c.regionLabel ?? c.region])).entries()], [cards]);
  const settings = useMemo(() => [...new Set(cards.map((c) => c.setting).filter((x): x is string => !!x && !!SETTING[x]))], [cards]);
  const shown = cards.filter((c) => (!size || (c.sleeps ?? 0) >= size) && (!region || c.region === region) && (!setting || c.setting === setting) && want.every((w) => WITH.find(([k]) => k === w)?.[1](c)));
  const chip = (on: boolean) => `house-chip ${on ? "is-on" : ""}`;
  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex flex-col md:flex-row md:items-center gap-3 border-t border-[color:var(--jw-hairline,#E6E1DA)] py-4">
      <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-stone-text md:w-44 shrink-0">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
  return (
    <div>
      <div role="group" aria-label="Find a house for your group" className="border-b border-[color:var(--jw-hairline,#E6E1DA)]">
        <Row label="How many are coming">{SIZES.map(([l, n]) => <button key={l} type="button" aria-pressed={size === n} className={chip(size === n)} onClick={() => setSize(n)}>{l}</button>)}</Row>
        <Row label="Where">{[<button key="all" type="button" aria-pressed={!region} className={chip(!region)} onClick={() => setRegion(null)}>Everywhere</button>, ...regions.map(([k, l]) => <button key={k} type="button" aria-pressed={region === k} className={chip(region === k)} onClick={() => setRegion(region === k ? null : k)}>{l}</button>)]}</Row>
        <Row label="Setting">{[<button key="all" type="button" aria-pressed={!setting} className={chip(!setting)} onClick={() => setSetting(null)}>Any setting</button>, ...settings.map((k) => <button key={k} type="button" aria-pressed={setting === k} className={chip(setting === k)} onClick={() => setSetting(setting === k ? null : k)}>{SETTING[k]}</button>)]}</Row>
        <Row label="The house brings">{WITH.map(([k]) => { const on = want.includes(k); return <button key={k} type="button" aria-pressed={on} className={chip(on)} onClick={() => setWant(on ? want.filter((x) => x !== k) : [...want, k])}>{k}</button>; })}</Row>
      </div>
      <p aria-live="polite" className="mt-6 font-mono text-[11px] tracking-[0.24em] uppercase text-stone-text">{shown.length} {shown.length === 1 ? "house" : "houses"}</p>
      <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((c) => (
          <li key={c.slug}>
            <Link href={c.href} className="group h-full bg-paper border ledger-border flex flex-col hover:[border-color:var(--card-ink)]" style={{ borderTop: `3px solid ${ink}`, ["--card-ink" as string]: ink } as React.CSSProperties}>
              <div className="relative aspect-[4/3] bg-paper-card overflow-hidden"><Image src={c.image.url} alt={c.image.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-700" /></div>
              <div className="p-4 flex flex-col flex-1">
                <p className="ledger-eyebrow" style={{ color: ink }}>{[c.place, c.country].filter(Boolean).join(" · ")}</p>
                <h3 className="ledger-display text-[1.3rem] leading-snug mt-0.5">{c.name}</h3>
                {(c.sleepsLine || c.bedrooms) && <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-graphite">{[c.sleepsLine, c.bedrooms && c.bedrooms.length < 60 ? c.bedrooms : null].filter(Boolean).join(" · ")}</p>}
                <p className="mt-1.5 text-[14.5px] ledger-muted leading-snug">{c.line}</p>
                {c.team.length > 0 && <p className="mt-2 text-[13px] text-graphite">{c.team.slice(0, 4).join(" · ")}</p>}
                <p className="mt-auto pt-3 flex items-center justify-between"><span className="font-mono text-[11px] tracking-[0.08em] ledger-muted">{c.id}</span><ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={1.5} aria-hidden="true" /></p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-6 text-[16px] text-graphite">No house matches all of that yet. <Link href="/plan?volume=gatherings" className="ledger-btn-ghost">Tell James who is coming</Link></p>}
    </div>
  );
}
