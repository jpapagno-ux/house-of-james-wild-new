import { notFound } from "next/navigation";
import JournalStayPage from "@/components/journal/JournalStayPage";
import { GATHERINGS, gatheringBySlug, gatheringPath, gatheringRecord, sleepsLine } from "@/lib/content/gatherings";
import { buildMetadata, fitTitle } from "@/lib/seo";

// /gatherings/<residence>: Volume III, a house for a family or a group of friends (James, 9 Dec 2026). The locked stay
// template in gathering mode: the same flow and design as a stay, the offer told for a group. Static.
export const dynamicParams = false;
export function generateStaticParams() { return GATHERINGS.filter((g) => gatheringRecord(g).hero).map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = gatheringBySlug((await params).slug);
  if (!g) return {};
  const sleeps = sleepsLine(g);
  const hero = gatheringRecord(g).hero;
  return buildMetadata({
    title: fitTitle([`${g.name}${g.country ? `, ${g.country}` : ""}: Family and Group Residence${sleeps ? `, ${sleeps}` : ""}`, `${g.name}: Family and Group Residence`, g.name]),
    description: (g.metaDescription ?? `${g.name}${g.country ? ` in ${g.country}` : ""}: ${g.line ?? "a residence for families and groups"}`).slice(0, 300),
    path: gatheringPath(g),
    image: hero ? { url: hero, alt: `${g.name}${g.country ? `, ${g.country}` : ""}` } : undefined,
  });
}

export default async function GatheringRoute({ params }: { params: Promise<{ slug: string }> }) {
  const g = gatheringBySlug((await params).slug);
  if (!g) notFound();
  return <JournalStayPage slug={g.slug} sample="d" gathering={g} />;
}
