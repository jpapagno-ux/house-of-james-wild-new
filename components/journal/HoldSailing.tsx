"use client";
import { setTrip } from "@/lib/journal-style/bus";

// "Hold" on a sailing (James, 16 Dec 2026: "once they select date the calendar should default that day"): the sailing's
// own dates go into the request form below (the same shared answers the stay pages use), then the page moves to it.
export default function HoldSailing({ slug, from, to, label = "Hold", className = "" }: { slug: string; from: string; to: string; label?: string; className?: string }) {
  return (
    <a href="#reserve" className={className} onClick={() => setTrip(slug, { arrive: from, depart: to })}>{label}</a>
  );
}
