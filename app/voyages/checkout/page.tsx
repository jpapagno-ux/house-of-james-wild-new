import { notFound } from "next/navigation";
import SiteHeader from "@/components/ledger/SiteHeader";
import VoyageCheckout from "@/components/voyages/VoyageCheckout";
import { shipPath } from "@/lib/content/ships";
import { FLAGS } from "@/lib/booking-live/flags";
import { paymentsEnabled } from "@/lib/booking-live/payments/gateway";
import { voyageCtx, voyagePairs } from "@/lib/journal-style/voyage";
import { shipSheet } from "@/lib/voyages/checkout";
import { buildMetadata } from "@/lib/seo";

// /voyages/checkout: choose the sailing, the cabin, who travels and any extras, then pay in full (James, 16 Dec 2026).
// Every figure comes from the ship's filed fares (lib/voyages/checkout.ts); the server recomputes it before charging.
// Until payments are switched on in Vercel, the last step sends the same booking to the house as a request.
export const dynamic = "force-dynamic";
type P = { searchParams: Promise<{ ship?: string; sailing?: string; cabin?: string }> };

export async function generateMetadata({ searchParams }: P) {
  const sheet = shipSheet((await searchParams).ship ?? "");
  return buildMetadata({ title: sheet ? `Book ${sheet.name}` : "Book a voyage", description: "Choose your sailing and cabin and book with James Wild & Co.", path: "/voyages/checkout", noindex: true });
}

export default async function Page({ searchParams }: P) {
  const sp = await searchParams;
  const sheet = shipSheet(sp.ship ?? "");
  const ctx = sheet ? voyageCtx(sheet.ship) : null;
  if (!sheet || !ctx || !sheet.sailings.length) notFound();
  const pairs = voyagePairs(ctx);
  const stays = [...(pairs?.before ?? []).map((s) => ({ name: s.name, when: "before" as const })), ...(pairs?.after ?? []).map((s) => ({ name: s.name, when: "after" as const }))];
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-white">
        <VoyageCheckout sheet={sheet} sailing={sp.sailing ?? null} cabin={sp.cabin ?? null} shipHref={shipPath(sheet.ship)} hero={{ url: ctx.ship.hero.url, alt: ctx.ship.hero.alt }}
          canPay={FLAGS.payments && paymentsEnabled()} accounts={FLAGS.accounts} stays={stays} />
      </main>
    </>
  );
}
