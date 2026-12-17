import { STAYS } from "@/lib/content/stays";
import type { ShipItinerary } from "@/lib/content/ships/types";
import type { PortStays } from "./checkout-price";

// Nights before and after (James, 17 Dec 2026: "nights before use embarkation port only and after disembarkation port
// only and if we have stays use these first or state: Custom Build Itinerary W Advisor"): the house's own stays within
// PORT_KM of the port where the voyage begins or ends, nearest first. The port is the itinerary's first or last day.
const PORT_KM = 70;
const km = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};
function near(day: { place: string; lat?: number | null; lng?: number | null } | undefined): PortStays {
  if (!day || typeof day.lat !== "number" || typeof day.lng !== "number") return { port: day?.place ?? null, stays: [] };
  const at = { lat: day.lat, lng: day.lng };
  const stays = STAYS.filter((s) => s.coords).map((s) => ({ name: s.name, slug: s.slug, km: Math.round(km(at, s.coords!)) }))
    .filter((s) => s.km <= PORT_KM).sort((a, b) => a.km - b.km).slice(0, 4);
  return { port: day.place.split(/[,(]/)[0].trim(), stays };
}
export const portsOf = (it: ShipItinerary | undefined) => {
  const days = (it?.days ?? []).filter((d) => typeof d.lat === "number");
  return { embark: near(days[0] ?? it?.days[0]), disembark: near(days[days.length - 1] ?? it?.days[it.days.length - 1]) };
};
