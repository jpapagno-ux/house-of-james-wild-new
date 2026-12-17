"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// "Why Cruise This Way" (James, 17 Dec 2026: "Timeless voyages needs a face lift, more wow or scrolling effects and
// compelling why you should cruise"). One photograph holds the screen while the reasons rise over it one by one; as each
// reason reaches the middle of the screen, the photograph behind it changes. Every reason is a fact filed on one of the
// collection's ships, named under it. Under reduced motion the photographs simply sit beside their reasons.
export type WhyBeat = { kicker: string; title: string; body: string; ship: string; image: { url: string; alt: string; ai?: boolean } };

export default function TimelessWhy({ beats }: { beats: WhyBeat[] }) {
  const [at, setAt] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i)); }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  if (!beats.length) return null;
  return (
    <section aria-label="Why cruise this way" className="jw-tv-why relative bg-[#0c1a24] text-[#F1E9DA]">
      <style>{`
        .jw-tv-why .frame { transition: opacity 1.1s ease, transform 6s ease; }
        @media (prefers-reduced-motion: reduce) { .jw-tv-why .frame { transition: none; } .jw-tv-why .sticky-wrap { display: none; } .jw-tv-why .inline-shot { display: block !important; } }
      `}</style>
      {/* the photograph that holds the screen */}
      <div className="sticky-wrap sticky top-0 h-[100svh] overflow-hidden" aria-hidden="true">
        {beats.map((b, i) => (
          <div key={b.image.url} className={`frame absolute inset-0 ${i === at ? "opacity-100 scale-100" : "opacity-0 scale-[1.06]"}`}>
            <Image src={b.image.url} alt="" fill sizes="100vw" className="object-cover" priority={i === 0} />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,26,36,.35),rgba(12,26,36,.15)_40%,rgba(12,26,36,.85))]" />
        <div className="absolute left-5 md:left-10 top-24 md:top-28">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#E0B978]">Why cruise this way</p>
          <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-white/70">{String(at + 1).padStart(2, "0")} / {String(beats.length).padStart(2, "0")}</p>
        </div>
        {beats[at]?.image.ai && <p className="absolute bottom-4 right-5 font-mono text-[10px] tracking-[0.2em] uppercase text-white [text-shadow:0_1px_2px_rgba(0,0,0,.85)]">Image coming soon · AI generated</p>}
      </div>
      {/* the reasons, rising over it */}
      <div className="relative -mt-[100svh]">
        <div className="h-[55svh]" />
        {beats.map((b, i) => (
          <article key={b.title} data-i={i} ref={(el) => { refs.current[i] = el; }} className="mx-auto flex min-h-[90svh] max-w-ledger items-center px-5 md:px-10">
            <div className="max-w-xl bg-[#0c1a24]/80 p-6 md:p-10 backdrop-blur-[2px]">
              <div className="inline-shot relative mb-5 hidden aspect-[4/3] overflow-hidden"><Image src={b.image.url} alt={b.image.alt} fill sizes="(min-width:768px) 36rem, 90vw" className="object-cover" /></div>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#E0B978]">{String(i + 1).padStart(2, "0")} · {b.kicker}</p>
              <h3 className="mt-3 font-display text-[32px] md:text-[48px] leading-[1.02]">{b.title}</h3>
              <p className="mt-4 text-[17px] md:text-[19px] leading-relaxed text-[#F1E9DA]/90">{b.body}</p>
              <p className="mt-5 font-mono text-[11px] tracking-[0.2em] uppercase text-white/60">{b.ship}</p>
            </div>
          </article>
        ))}
        <div className="h-[30svh]" />
      </div>
    </section>
  );
}
