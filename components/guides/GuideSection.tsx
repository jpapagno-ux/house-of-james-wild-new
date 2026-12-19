import GuideOffer from "./GuideOffer";
import type { FieldGuide } from "@/lib/content/field-guides";

// The free field guide as a section of a page (James, 19 Dec 2026: "a sign up free download and email CTA site wide"):
// the guide that matches the page, free for an email address. Renders nothing when no guide matches, so a page
// never shows an empty band. One guide leads; a second sits beside it on wide screens.
export default function GuideSection({ guides, source, title = "A Free Field Guide for These Waters", className = "" }: { guides: FieldGuide[]; source: string; title?: string; className?: string }) {
  if (!guides.length) return null;
  return (
    <section className={`mt-12 md:mt-16 border-t ledger-rule pt-8 ${className}`} aria-labelledby="field-guide-h">
      <p className="ledger-eyebrow ledger-crimson">Free, for an email address</p>
      <h2 id="field-guide-h" className="ledger-display text-[1.75rem] md:text-4xl mt-2">{title}</h2>
      <div className={`mt-2 grid gap-6 ${guides.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {guides.slice(0, 2).map((g) => <GuideOffer key={g.key} guide={g} source={source} />)}
      </div>
    </section>
  );
}
