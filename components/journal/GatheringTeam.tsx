import { FieldIcon } from "@/components/ledger/FieldIcon";
import AccordionRow from "@/components/journal/AccordionRow";
import type { Gathering } from "@/lib/content/gatherings";

// Gatherings, Volume III (James, 9 Dec 2026: "differentiate the offer ... same flow style as stays"). The section a stay
// page does not have: who looks after the house, how the house works for a family, the six-part Gathering Formula with
// James's notes, and what the house's own plan includes. Same type sizes, hairlines and folds as the locked template;
// every line is filed (lib/content/gatherings/residences.json), and a missing field simply does not print.
const LABEL = "font-mono text-[11px] tracking-[0.24em] uppercase";

export default function GatheringTeam({ g, team }: { g: Gathering; team: string[] }) {
  const house: [string, string][] = [
    ...(g.booking?.wholeHouse ? [["The whole house", g.booking.wholeHouse] as [string, string]] : []),
    ...(g.kids.program || g.kids.ages ? [["For the young ones", [g.kids.program, g.kids.ages ? `Ages: ${g.kids.ages}` : ""].filter(Boolean).join(". ")] as [string, string]] : []),
    ...(g.water ? [["Water", g.water] as [string, string]] : []),
    ...(g.booking?.children ? [["Children", g.booking.children] as [string, string]] : []),
    ...(g.booking?.minStay ? [["Minimum stay", g.booking.minStay] as [string, string]] : []),
    ...(g.booking?.checkIn || g.booking?.checkOut ? [["Arrive and leave", [g.booking?.checkIn && `Check-in ${g.booking.checkIn}`, g.booking?.checkOut && `check-out ${g.booking.checkOut}`].filter(Boolean).join(", ")] as [string, string]] : []),
  ];
  const formula = g.formula.filter((f) => f.note);
  const incl = g.booking?.included ?? [], excl = g.booking?.excluded ?? [];
  if (!team.length && !house.length && !formula.length && !incl.length) return null;
  return (
    <section id="team" aria-label="Your team and the house" className="bg-white scroll-mt-32">
      <FieldIcon name="lantern" height={28} className="text-graphite" />
      <p className={`${LABEL} mt-4 text-stone-text`}>How the house looks after a group</p>
      <h2 className="font-display font-medium leading-[1.05] text-[30px] md:text-[44px] mt-3 text-graphite">Your Team and the House</h2>
      {team.length > 0 && (
        <ul aria-label="Your team" className="mt-8 flex flex-wrap gap-2">
          {team.map((t) => <li key={t} className="house-chip">{t}</li>)}
        </ul>
      )}
      {house.length > 0 && (
        <dl className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2 max-w-5xl">
          {house.map(([k, val]) => (
            <div key={k} className="border-t border-[color:var(--jw-keyline)] pt-4">
              <dt className={`${LABEL} text-stone-text`}>{k}</dt>
              <dd className="mt-2 text-[16px] md:text-[17px] leading-relaxed text-graphite">{val}</dd>
            </div>
          ))}
        </dl>
      )}
      {formula.length > 0 && (
        <div className="mt-14">
          <p className={`${LABEL} text-stone-text`}>The Gathering Formula · six tests</p>
          <p className="font-display italic text-[20px] md:text-[24px] leading-snug text-graphite mt-3 max-w-3xl">Every house in Gatherings is held to the same six tests before a family is sent to it.</p>
          <ol className="mt-6 border-b border-[color:var(--jw-hairline)] max-w-4xl">
            {formula.map((f, i) => (
              <li key={f.test} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-[color:var(--jw-hairline)] py-4">
                <span className="font-display text-[22px] leading-none text-stone-text tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display font-medium text-[20px] leading-tight text-graphite">{f.test}{f.pass ? "" : " · to confirm"}</p>
                  <p className="mt-1 text-[16px] leading-relaxed text-stone-text">{f.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
      {(incl.length > 0 || excl.length > 0 || g.fieldNotes.length > 2) && (
        <div className="mt-12 max-w-4xl border-b border-[color:var(--jw-hairline)] [&>div:first-child]:border-t-2 [&>div:first-child]:border-t-[color:var(--jw-stone)]">
          {incl.length > 0 && <AccordionRow as="h3" title={g.booking?.plan ? `Included · ${g.booking.plan}` : "Included"} defaultOpen icon={<FieldIcon name="key" height={18} />}><ul className="space-y-2">{incl.map((x) => <li key={x}>{x}</li>)}</ul></AccordionRow>}
          {excl.length > 0 && <AccordionRow as="h3" title="Not included" icon={<FieldIcon name="tag" height={18} />}><ul className="space-y-2">{excl.map((x) => <li key={x}>{x}</li>)}</ul></AccordionRow>}
          {g.fieldNotes.length > 2 && <AccordionRow as="h3" title="From James's notebook" icon={<FieldIcon name="signpost" height={18} />}><ul className="space-y-2">{g.fieldNotes.slice(2).map((x) => <li key={x}>{x}</li>)}</ul></AccordionRow>}
        </div>
      )}
      {g.booking?.checked && <p className={`${LABEL} mt-5 text-stone-text`}>Read from the house&apos;s own terms · {g.booking.checked}</p>}
    </section>
  );
}
