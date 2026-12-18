"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

// The refined photo scroll for Timeless Voyages (James, 16 Dec 2026: "a timeless voyage which needs a more refined image
// scrolling"). In place of the pinned chapters: one photograph at a time on the ink ground, its neighbours dimmed at the
// edges, a caption and a count beneath, a hairline that fills as you go, and two squared arrows. Swipe, drag, the arrow
// keys or the buttons. No autoplay; under reduced motion the track jumps instead of gliding.
export default function VoyageGallery({ shots, label, title }: { shots: { url: string; alt: string; ai?: boolean }[]; label: string; title: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i)); }, { root: el, threshold: 0.6 });
    el.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);
  const go = useCallback((i: number) => {
    const el = track.current;
    const li = el?.querySelectorAll("li")[Math.max(0, Math.min(shots.length - 1, i))] as HTMLElement | undefined;
    if (!el || !li) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: li.offsetLeft - (el.clientWidth - li.clientWidth) / 2, behavior: smooth ? "smooth" : "auto" });
  }, [shots.length]);
  if (shots.length < 2) return null;
  const n = (x: number) => String(x).padStart(2, "0");
  return (
    <section aria-label={title} className="relative bg-[linear-gradient(180deg,#1A1816,#2E2B28)] py-[72px] md:py-[120px] text-white">
      <div className="max-w-ledger mx-auto px-5 md:px-10 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-white/70">{label}</p>
          <h2 className="mt-3 font-display italic font-medium leading-[1.05] text-[30px] md:text-[44px]">{title}</h2>
        </div>
        <div className="hidden md:flex gap-2">
          <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous photograph" className="h-12 w-12 border border-white/40 text-[20px] disabled:opacity-30 hover:bg-white hover:text-[#1A1816] transition-colors">&larr;</button>
          <button type="button" onClick={() => go(at + 1)} disabled={at === shots.length - 1} aria-label="Next photograph" className="h-12 w-12 border border-white/40 text-[20px] disabled:opacity-30 hover:bg-white hover:text-[#1A1816] transition-colors">&rarr;</button>
        </div>
      </div>
      <ul ref={track} tabIndex={0} aria-roledescription="carousel" aria-label={`${title}, ${shots.length} photographs`}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); } }}
        className="mt-10 md:mt-14 flex snap-x snap-mandatory gap-3 md:gap-6 overflow-x-auto px-[7vw] md:px-[16vw] pb-2 [scrollbar-width:none] outline-none focus-visible:ring-1 focus-visible:ring-white/50">
        {shots.map((p, i) => (
          <li key={p.url} data-i={i} aria-label={`${n(i + 1)} of ${n(shots.length)}`} className="w-[86vw] md:w-[68vw] shrink-0 snap-center">
            <figure className={`relative aspect-[4/5] md:aspect-[16/9] overflow-hidden transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${i === at ? "opacity-100 scale-100" : "opacity-40 scale-[0.96]"}`}>
              <Image src={p.url} alt={p.alt} fill sizes="(min-width:768px) 68vw, 86vw" className="object-cover" />
              {/* an AI picture says so on the picture: white lettering, no box (James, 28 Nov 2026) */}
              {p.ai && <figcaption data-ai-picture className="absolute bottom-3 left-3 right-3 font-mono text-[11px] tracking-[0.24em] uppercase text-white [text-shadow:0_1px_2px_rgba(0,0,0,.85),0_0_10px_rgba(0,0,0,.6)]">Image coming soon · AI generated</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <div className="max-w-ledger mx-auto px-5 md:px-10 mt-8">
        <div className="h-px w-full bg-white/20"><div className="h-px bg-white transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${((at + 1) / shots.length) * 100}%` }} /></div>
        <div className="mt-5 flex items-baseline justify-between gap-6">
          <p aria-live="polite" className="max-w-[60ch] font-display italic text-[19px] md:text-[22px] leading-snug text-white/90">{shots[at]?.alt}</p>
          <p className="shrink-0 font-display text-[22px] tabular-nums text-white/80">{n(at + 1)}<span className="mx-2 text-white/40">/</span>{n(shots.length)}</p>
        </div>
      </div>
    </section>
  );
}
