import { permanentRedirect } from "next/navigation";
import { itinPath, voyagePages } from "@/lib/journal-style/voyage";

// The pilot previews (16 Dec 2026) are live now (James approved, 16 Dec 2026): the preview address sends to the live page.
export const dynamicParams = false;
export function generateStaticParams() { return voyagePages(); }
type P = { params: Promise<{ ship: string; itinerary: string }> };
export default async function Page({ params }: P) { const { ship, itinerary } = await params; permanentRedirect(itinPath(ship, itinerary)); }
