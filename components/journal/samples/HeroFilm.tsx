"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useSaveData } from "@/lib/useAmbientPlay";

// The locked stay hero's film, with the traveller's own control (James, 2 Dec 2026: "if people want to run them or
// turn them off, you can give user controls"). The film starts muted and looping once the page is in hand; "Pause
// film" holds it on its frame and "Play film" runs it on. The choice is remembered for that viewer only (a
// convenience: the page works the same without storage), so a traveller who turns films off sees the still on every
// stay. Reduced motion and Save-Data keep the still until the traveller presses Play film.
const FILMS_OFF = "jw-films-off";

type Film = { src: string; srcMobile: string; poster: string; title: string; phoneOnly?: boolean };

export default function HeroFilm({ film }: { film: Film }) {
  const reduce = useReducedMotionSafe();
  const save = useSaveData();
  const ref = useRef<HTMLVideoElement>(null);
  const [off, setOff] = useState<boolean | null>(null); // null until the viewer's choice is read
  useEffect(() => {
    let stored: string | null = null;
    try { stored = window.localStorage.getItem(FILMS_OFF); } catch { /* no storage: the default stands */ }
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const sd = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setOff(stored === "1" || (stored !== "0" && !!(mq || sd)));
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || off === null) return;
    if (off) v.pause(); else v.play().catch(() => setOff(true));
  }, [off]);
  const toggle = () => setOff((x) => { const next = !x; try { window.localStorage.setItem(FILMS_OFF, next ? "1" : "0"); } catch { /* fine */ } return next; });
  const phone = film.phoneOnly ? " md:hidden" : "";
  return (
    <>
      <video ref={ref} className={`absolute inset-0 h-full w-full object-cover${phone}`} muted loop playsInline preload={reduce || save ? "none" : "auto"} poster={film.poster} aria-label={film.title}>
        <source src={film.srcMobile} media="(max-width: 767px)" />
        {!film.phoneOnly && <source src={film.src} />}
      </video>
      {off !== null && (
        <button type="button" onClick={toggle} aria-pressed={off} aria-label={off ? `Play the film: ${film.title}` : `Pause the film: ${film.title}`}
          className={`absolute bottom-10 right-5 md:bottom-6 md:right-10 z-10 inline-flex items-center gap-1.5 border border-white/50 bg-[rgba(26,24,22,0.35)] px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white hover:border-white${phone}`}>
          <svg aria-hidden viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor">{off ? <path d="M3 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}</svg>
          {off ? "Play film" : "Pause film"}
        </button>
      )}
    </>
  );
}
