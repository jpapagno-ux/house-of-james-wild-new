import { notFound } from "next/navigation";
import Link from "next/link";
import SiteHeader from "@/components/ledger/SiteHeader";
import { shipBySlug, shipPath } from "@/lib/content/ships";
import { OPERATOR_POLICIES } from "@/lib/content/operators/policies";
import { buildMetadata } from "@/lib/seo";

// /voyages/terms/<operator>: the operator's terms and how booking with the house works (James, 17 Dec 2026: "link to the
// policies once stored, View Terms"). From lib/content/operators/policies.ts and the ship's filed terms; the operator's
// own page is kept as data, never linked (outbound-link freeze).
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(OPERATOR_POLICIES).map((operator) => ({ operator })); }
type P = { params: Promise<{ operator: string }> };
const undash = (t: string) => t.replace(/\s*[\u2013\u2014]\s*/g, ", ");

export async function generateMetadata({ params }: P) {
  const p = OPERATOR_POLICIES[(await params).operator];
  return p ? buildMetadata({ title: `${p.name}: terms and booking`, description: `How booking a ${p.name} voyage with James Wild & Co works: payment, the operator's terms and cancellation.`, path: `/voyages/terms/${p.slug}`, noindex: true }) : {};
}

export default async function Page({ params }: P) {
  const p = OPERATOR_POLICIES[(await params).operator];
  if (!p) notFound();
  const ship = shipBySlug(p.termsShip)?.data;
  const terms = (ship?.terms ?? []).map(undash);
  const L = "font-mono text-[11px] tracking-[0.24em] uppercase text-stone-text";
  const H2 = "font-display font-medium text-[30px] md:text-[38px] leading-[1.05] text-graphite";
  const B = "text-[16px] md:text-[17px] leading-relaxed text-graphite";
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-white">
        <article className="max-w-3xl mx-auto px-5 md:px-10 py-12 md:py-20">
          <p className={L}>Voyages · Terms and booking</p>
          <h1 className="font-display italic text-[40px] md:text-[56px] leading-[1.05] text-graphite mt-3">{p.name}</h1>
          <p className={`${B} mt-5 text-stone-text`}>How booking a {p.name} voyage with James Wild &amp; Co works, and the operator&rsquo;s own terms{p.read ? `, as ${p.name} publishes them (read ${p.read})` : ""}.</p>

          <section className="mt-12 border-t border-[color:var(--jw-keyline)] pt-8">
            <h2 className={H2}>Paying for Your Voyage</h2>
            <ul className={`${B} mt-5 space-y-3`}>
              {p.deposit ? <>
                <li>A deposit of {p.deposit.pct}% of the fare is paid when you book.</li>
                <li>The balance is due {p.deposit.finalDays.default === Math.min(...Object.values(p.deposit.finalDays)) ? `${p.deposit.finalDays.default} days` : `${Math.min(...Object.values(p.deposit.finalDays))} or ${p.deposit.finalDays.default} days, depending on the suite,`} before the voyage. We email you a reminder before it is due, and you pay it from your Trips.</li>
                <li>Inside that window, the full fare is paid when you book.</li>
              </> : <li>The voyage is paid in full when you book.</li>}
              {p.notes.map((n) => <li key={n}>{undash(n)}</li>)}
            </ul>
          </section>

          <section className="mt-12 border-t border-[color:var(--jw-keyline)] pt-8">
            <h2 className={H2}>Booking with the House</h2>
            <ol className={`${B} mt-5 space-y-3 list-decimal pl-5`}>
              <li>Choose your sailing, your {ship?.fareUnit === "suite" ? "suite" : "cabin"}, who travels and any extras.</li>
              <li>Pay securely online{p.deposit ? ", the deposit or the full fare," : ""} by card through Stripe.</li>
              <li>The house confirms your {ship?.fareUnit === "suite" ? "suite" : "cabin"} with {p.name} within one business day; if it can&rsquo;t be confirmed, your payment is refunded in full.</li>
              <li>Your voyage lives in your Trips, with every payment and what is still due.</li>
              <li>The house quotes the extras you asked for, the nights either side, flights and transfers and insurance, separately.</li>
            </ol>
          </section>

          {terms.length > 0 && <section className="mt-12 border-t border-[color:var(--jw-keyline)] pt-8">
            <h2 className={H2}>{p.name}&rsquo;s Terms</h2>
            <ul className={`${B} mt-5 space-y-4`}>{terms.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className={`${B} mt-6 text-stone-text`}>{p.name}&rsquo;s full terms apply to your voyage; the house sends them with your confirmation.</p>
          </section>}
          {ship && <p className="mt-12"><Link href={shipPath(p.termsShip)} className="ledger-btn-ghost">Back to {ship.name}</Link></p>}
        </article>
      </main>
    </>
  );
}
