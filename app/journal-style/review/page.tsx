import Image from "next/image";
import { notFound } from "next/navigation";
import { FieldIcon, type FieldIconName } from "@/components/ledger/FieldIcon";
import { stayBySlug } from "@/lib/content/stays";
import { JOURNAL_SWITCH_ALLOWED } from "@/lib/journal-style/flag";
import { journalStay } from "@/lib/journal-style/stay";
import { buildMetadata } from "@/lib/seo";

// Review sheet for James (29 Nov 2026), preview only: never built into the production deployment, never indexed,
// linked from nowhere. One: the Wild Pathway icon options beside the wave they would replace. Two: the What You Can
// Expect picture cards for Monasterio and the five Awasi stays, each marked with where its picture came from.
export const dynamic = "force-static";
export const metadata = buildMetadata({ title: "Review: pathway icon and stay card pictures", description: "Preview only.", path: "/journal-style/review", noindex: true });

const ICONS: { name: FieldIconName; label: string; note: string }[] = [
  { name: "wave", label: "Now: the wave", note: "Reads as water, and at this size it spills out of its box to the left." },
  { name: "trail", label: "A · The trail", note: "A footpath winding up to a small flag." },
  { name: "cairn", label: "B · The cairn", note: "Stacked stones, the walker's way marker." },
  { name: "compass", label: "C · The compass", note: "A hand-drawn compass with its needle." },
  { name: "signpost", label: "D · The signpost", note: "A trail post with two boards." },
];
const STAYS = ["belmond-monasterio", "awasi-atacama", "awasi-patagonia", "awasi-mendoza", "awasi-santa-catarina", "iguazu"];
const LABEL = "font-mono text-[11px] tracking-[0.24em] uppercase";

function source(url: string, ai: boolean): { text: string; tone: string } {
  if (ai) return { text: "AI stand-in, labelled on the picture", tone: "text-stone-text" };
  if (url.includes("/cards/")) return { text: "Awasi photo from the old site · held until you confirm rights", tone: "text-house" };
  return { text: "Already in this stay's own gallery", tone: "text-graphite" };
}

export default function Review() {
  if (!JOURNAL_SWITCH_ALLOWED) notFound();
  return (
    <main className="journal-style mx-auto max-w-ledger px-5 py-16 md:px-10">
      <p className={`${LABEL} text-stone-text`}>Preview only · 29 Nov 2026</p>
      <h1 className="mt-3 font-display text-[40px] leading-tight text-graphite md:text-[56px]">Pick a Wild Pathway icon</h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-stone-text">{"Each option sits in the stay page's at-a-glance row exactly as it would go live, then larger so the drawing can be judged."}</p>
      <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ICONS.map((i) => (
          <li key={i.name} className="border border-[color:var(--jw-hairline)] bg-white p-6">
            <p className={`${LABEL} ${i.name === "wave" ? "text-stone-text" : "text-house"}`}>{i.label}</p>
            <div className="mt-5 flex items-start gap-3 border-y border-[color:var(--jw-hairline)] py-3.5">
              <span aria-hidden className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center text-graphite"><FieldIcon name={i.name} height={18} /></span>
              <div className="min-w-0"><p className={`${LABEL} text-stone-text`}>Wild Pathway</p><p className="mt-1 font-display text-[19px] leading-snug text-graphite">Off the Map</p></div>
            </div>
            <div className="mt-6 flex items-end gap-6 text-graphite"><FieldIcon name={i.name} height={64} /><FieldIcon name={i.name} height={28} className="text-house" /></div>
            <p className="mt-4 text-[14px] leading-relaxed text-stone-text">{i.note}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-24 font-display text-[36px] leading-tight text-graphite md:text-[48px]">At the stay and Things to do pictures</h2>
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-stone-text">Every card for Monasterio and the five Awasi stays, with where its picture came from. Cards still marked Image coming soon had nothing usable.</p>
      {STAYS.map((slug) => {
        const s = stayBySlug(slug);
        const v = s ? journalStay(slug) : null;
        if (!s || !v?.expect) return null;
        const rows = [["Things to do", v.expect.experiences], ["At the stay", v.expect.features]] as const;
        return (
          <section key={slug} className="mt-16 border-t-2 border-[color:var(--jw-stone)] pt-6">
            <h3 className="font-display text-[30px] text-graphite">{s.name}</h3>
            {rows.map(([label, list]) => (
              <div key={label} className="mt-6">
                <p className={`${LABEL} text-stone-text`}>{label} · {list.length}</p>
                <ul className="mt-4 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
                  {list.map((c) => {
                    const src = c.photo ? source(c.photo.url, c.photo.ai) : null;
                    return (
                      <li key={c.title}>
                        {c.photo
                          ? <figure className="relative aspect-[4/5] overflow-hidden bg-mist"><Image src={c.photo.url} alt={c.photo.alt} fill sizes="220px" className="object-cover" />
                              {c.photo.ai && <figcaption className={`${LABEL} absolute bottom-2 left-2 right-2 !text-[9px] text-white [text-shadow:0_1px_2px_rgba(0,0,0,.85)]`}>Image coming soon · AI generated</figcaption>}</figure>
                          : <div className="flex aspect-[4/5] flex-col items-center justify-center gap-3 bg-mist text-stone-text"><FieldIcon name="mountain-sun" height={20} /><p className={`${LABEL} !text-[9px]`}>Image coming soon</p></div>}
                        <p className="mt-2 font-display text-[17px] leading-tight text-graphite">{c.title}</p>
                        <p className={`mt-1 text-[12px] leading-snug ${src?.tone ?? "text-stone-text"}`}>{src?.text ?? "Nothing usable found yet"}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        );
      })}
    </main>
  );
}
