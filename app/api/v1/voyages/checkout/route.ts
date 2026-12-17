import { withTraveler, ok, error, dbError } from "@/lib/booking-live/api";
import { supabaseAdmin } from "@/lib/booking-live/supabase/admin";
import { gateway } from "@/lib/booking-live/payments/gateway";
import { originOf } from "@/lib/booking-live/notify/send";
import { voyageCtx } from "@/lib/journal-style/voyage";
import { shipSheet } from "@/lib/voyages/checkout";
import { priceCabin, schedule, toMinor } from "@/lib/voyages/checkout-price";

// POST /api/v1/voyages/checkout: pay for a voyage (James, 16 Dec 2026: "full payment online"; 17 Dec: "if deposits are
// accepted travelers pay that and get reminder emails about balances due").
// The browser sends only its choices (ship, sailing, cabin, adults, extras). The price is worked out here again from
// the ship's filed fares (lib/voyages/checkout.ts); nothing priced is taken from the request. A booking and a pending
// payment are written first, then Stripe Checkout opens for exactly that amount; the Stripe webhook settles it
// (settle_payment). Extras are requests the house quotes; they are filed on the booking and never charged here.
export const dynamic = "force-dynamic";

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");
const code = (x: string) => x.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "cabin";

export const POST = withTraveler("payments", async ({ req, user, requestId }) => {
  const gw = gateway();
  if (!gw) return error("feature_off", "Online payment isn't switched on yet; send the request and the house will reply", requestId);
  const admin = supabaseAdmin();
  if (!admin) return error("server_error", "Not configured (server key missing)", requestId);

  let body: unknown;
  try { body = await req.json(); } catch { return error("invalid_input", "Body must be JSON", requestId); }
  if (!isObj(body)) return error("invalid_input", "Body must be a JSON object", requestId);
  const ship = text(body.ship, 80), date = text(body.sailing, 10), cabinType = text(body.cabin, 120);
  const adults = typeof body.adults === "number" && Number.isInteger(body.adults) ? body.adults : 0;
  if (body.acceptTerms !== true) return error("invalid_input", "Please accept the operator's terms", requestId);

  const sheet = shipSheet(ship);
  if (!sheet) return error("not_found", "This voyage can't be paid for online yet", requestId);
  const sailing = sheet.sailings.find((s) => s.date === date);
  if (!sailing) return error("not_found", "That sailing isn't open", requestId);
  const cabin = sailing.cabins.find((c) => c.type === cabinType);
  if (!cabin) return error("not_found", "That cabin isn't priced on this sailing", requestId);
  if (cabin.left === 0) return error("conflict", "That cabin is full on this sailing", requestId);
  const priced = priceCabin(sheet, cabin, adults);
  if (!priced) return error("invalid_input", `This cabin takes 1 to ${cabin.maxAdults} adults`, requestId);

  const ex = isObj(body.extras) ? body.extras : {};
  const extras = {
    nightsBefore: text(ex.nightsBefore, 120) || null, nightsAfter: text(ex.nightsAfter, 120) || null,
    flights: ex.flights === true ? text(ex.flightsFrom, 120) || "yes" : null, insurance: ex.insurance === true,
    addOns: Array.isArray(ex.addOns) ? ex.addOns.map((x) => text(x, 120)).filter((x) => sheet.addOns.includes(x)) : [],
    note: text(ex.note, 1000) || null,
  };
  const guests = Array.isArray(body.guests) ? body.guests.map((g) => text(g, 120)).filter(Boolean).slice(0, adults) : [];

  // the ship and the cabin as Booking Live records, so the booking, the traveller's trips and the ops desk all see it
  const ledger = voyageCtx(ship)?.ship.ledgerId;
  if (!ledger || !/^[A-Z]{3}-\d{4}-\d{6}$/.test(ledger)) return error("server_error", "This ship has no Ledger ID on file", requestId);
  const { data: prop, error: pe } = await admin.from("properties").upsert({ legacy_cms_id: ledger, name: sheet.name, slug: ship, category: "voyage", default_currency: "USD", booking_mode: "live" }, { onConflict: "slug" }).select("id").single();
  if (pe || !prop) return dbError(pe, requestId);
  const { data: room, error: re } = await admin.from("room_types").upsert({ property_id: prop.id, code: code(cabin.type), name: cabin.type, max_adults: cabin.maxAdults, max_occupancy: cabin.maxAdults }, { onConflict: "property_id,code" }).select("id").single();
  if (re || !room) return dbError(re, requestId);

  const total = toMinor(priced.total);
  // the operator's deposit where it accepts one; the balance reminder emails come from the daily balance-due job
  const plan = schedule(sheet, cabin.type, sailing.date, priced.total, new Date().toISOString().slice(0, 10));
  const payNow = toMinor(plan.payNow);
  const { data: b, error: be } = await admin.from("bookings").insert({
    traveler_user_id: user.id, property_id: prop.id, room_type_id: room.id, source: "traveler_checkout",
    arrival_date: sailing.date, departure_date: sailing.dateTo, adults, children: 0, currency: "USD",
    grand_total_minor: total, deposit_due_minor: plan.kind === "deposit" ? payNow : 0, balance_due_date: plan.balanceDue, status: "confirmed",
    details: { kind: "voyage", ship, sailing: sailing.date, itinerary: sailing.itinerary, direction: sailing.direction, nights: sailing.nights, cabin: cabin.type, adults, solo: adults === 1, lines: priced.lines, guests, extras, operator: sheet.operator, payment: plan },
  }).select("id, public_reference").single();
  if (be || !b) return dbError(be, requestId);
  const { data: p, error: pye } = await admin.from("payments").insert({ booking_id: b.id, traveler_user_id: user.id, kind: plan.kind === "deposit" ? "deposit" : "balance", amount_minor: payNow, currency: "USD", provider: gw.name, note: plan.kind === "deposit" ? `Voyage deposit at checkout; balance due ${plan.balanceDue}` : "Voyage paid in full at checkout" }).select("id").single();
  if (pye || !p) return dbError(pye, requestId);

  const origin = originOf(req);
  try {
    const session = await gw.createCheckout({
      paymentId: p.id, bookingReference: b.public_reference, propertyName: `${sheet.name}, ${sailing.itinerary}, ${sailing.date}, ${cabin.type}`, kind: plan.kind === "deposit" ? "deposit" : "balance",
      amountMinor: payNow, currency: "USD", travelerEmail: user.email ?? null,
      successUrl: `${origin}/account/trips?paid=${b.public_reference}`, cancelUrl: `${origin}/voyages/checkout?ship=${encodeURIComponent(ship)}&sailing=${sailing.date}&cabin=${encodeURIComponent(cabin.type)}`,
    });
    await admin.from("payments").update({ provider_reference: session.providerReference }).eq("id", p.id);
    return ok({ url: session.url, reference: b.public_reference }, requestId);
  } catch (e) {
    await admin.from("payments").update({ status: "failed", note: String((e as Error).message).slice(0, 500) }).eq("id", p.id);
    await admin.from("bookings").update({ status: "cancelled" }).eq("id", b.id);
    return error("server_error", "The payment page couldn't open; nothing was charged. Please try again", requestId);
  }
});
