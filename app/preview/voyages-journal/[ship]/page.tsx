import { permanentRedirect } from "next/navigation";
import { shipPath } from "@/lib/content/ships";
import { VOYAGE_PILOTS } from "@/lib/journal-style/voyage";

// The pilot previews (16 Dec 2026) are live now (James approved, 16 Dec 2026): the preview address sends to the live page.
export const dynamicParams = false;
export function generateStaticParams() { return VOYAGE_PILOTS.map((ship) => ({ ship })); }
type P = { params: Promise<{ ship: string }> };
export default async function Page({ params }: P) { permanentRedirect(shipPath((await params).ship)); }
