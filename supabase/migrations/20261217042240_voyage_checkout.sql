-- Voyage checkout (James, 16 Dec 2026: "full payment online"). A voyage paid for in full at checkout is a booking like
-- any other: the ship is its property, the cabin its room type, the sailing its dates. Two additions:
--   * a booking may now come from the traveller's own checkout (source 'traveler_checkout');
--   * the booking keeps what the checkout chose (sailing, cabin, price lines, guests, requested extras) as JSON.
alter table public.bookings drop constraint if exists bookings_source_check;
alter table public.bookings add constraint bookings_source_check check (source in ('traveler_quote', 'advisor', 'traveler_checkout'));
alter table public.bookings add column if not exists details jsonb;
