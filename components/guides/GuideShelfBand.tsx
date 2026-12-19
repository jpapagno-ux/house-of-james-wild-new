import Link from "next/link";
import { BookOpen } from "lucide-react";
import { FIELD_GUIDES } from "@/lib/content/field-guides";

// The free field guides, on every page (James, 19 Dec 2026: "a sign up free download and email CTA site wide").
// One Stone Mist band above the footer: the guides by name, each opening its own sign-up card on /field-guides,
// where the email address is asked for. Covers are Cloudinary page ones; a guide with no cover prints its title.
export default function GuideShelfBand() {
  const guides = FIELD_GUIDES.slice(0, 7);
  if (!guides.length) return null;
  return (
    <section className="mt-20 bg-[#F4F2EF]" aria-labelledby="guide-shelf-h">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-10 md:py-14 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
        <div>
          <p className="ledger-eyebrow text-house inline-flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />Free, for an email address</p>
          <h2 id="guide-shelf-h" className="ledger-display text-[1.75rem] md:text-4xl mt-2">The House Field Guides</h2>
          <p className="mt-3 text-[16px] ledger-muted max-w-[46ch]">When to go, how to get there and the places James sends people. A full guide and a four-page quick guide for each place, yours to download and print.</p>
          <Link href="/field-guides" className="ledger-btn ledger-btn--house mt-6 inline-flex">Choose your free guide</Link>
        </div>
        <ul className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] -mx-5 px-5 md:mx-0 md:px-0" aria-label="Field guides">
          {guides.map((g) => (
            <li key={g.key} className="snap-start shrink-0 w-[38vw] max-w-[150px] sm:w-[150px]">
              <Link href={`/field-guides#${g.key}`} className="block group" aria-label={`${g.title}: free field guide`}>
                <span className="relative block aspect-[3/4] bg-[#1A1816] overflow-hidden shadow-[0_8px_22px_rgba(26,24,22,0.18)]">
                  {g.cover
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={g.cover} alt={`Cover of the ${g.place} field guide`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    : <span className="absolute inset-0 p-3 flex items-end font-display text-[17px] leading-tight text-white">{g.title}</span>}
                </span>
                <span className="mt-2 block text-[13.5px] leading-snug group-hover:underline underline-offset-4">{g.place}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
