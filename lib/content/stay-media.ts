// Hand-picked imagery that overrides or adds to the Ledger export, kept here so
// a re-export of stays.json never loses it. Cloudinary URLs are delivered at up
// to 2560px; smaller originals go through Cloudinary's upscaler (e_upscale).

const CLD = "https://res.cloudinary.com/jhlnq5h5/image/upload";
const B44 = "https://media.base44.com/images/public/6a7932161e9318dca1f24474";
const LEEU = "wildco/south-africa/leeu-estates-franschhoek";
const big = (id: string, upscale = false) => `${CLD}/${upscale ? "e_upscale/" : ""}c_limit,w_2560/q_auto:good/f_jpg/${id}`;

import photos from "./stay-photos.json";
import stays from "./stays.json";
import credits from "./photo-credits.json";

// pos: CSS object-position, for photos whose subject sits off-centre.
export type FullFrame = { src: string; alt: string; caption: string; pos?: string };

// The library's Pacuare hero is 400×500, which pixelates as a full-screen
// slide; this is the lodge's canopy-suite aerial, upscaled.
export const HERO_OVERRIDE: Record<string, string> = {
  "pacuare-lodge": big("jwco/site/stays/pacuare-lodge-canopy-aerial", true),
  // the hero quality pass (James, 12 Nov 2026: "make sure they're quality, high res"): the stay's own sharper, wider
  // photograph in place of a hero under 1,600 px wide
  // Awasi's own photograph of a Cenit Villa below the Torres del Paine (awasi.com, 30 Nov 2026), in place of the
  // architect's rendering James had taken off the page on 24 Nov 2026
  "awasi-patagonia": big("jwco/stays/awasi-patagonia/rooms/cenit-villa-1"),
  "galapagos-safari-camp": big("jwco/stays/galapagos-safari-camp/g9", true),
  "pearl-resort-vahine-private-island": big("gatherings/vahine-private-island-tahaa/vh-05", true),
  "alila-ventana-big-sur": "https://media.base44.com/images/public/6a7932161e9318dca1f24474/ef40f3a77_4e70b316a_68e015831d1f143b6f7f1196_Alila_Ventana_Big_Sur_Dining2.avif",
};

const HAND: Record<string, FullFrame[]> = {
  "leeu-estates": [
    { src: big(`${LEEU}/leeu-estates-manor-house-morning`, true), alt: "Leeu Estates: the Manor House and gardens in morning light", caption: "The Manor House, first light" },
    { src: big(`${LEEU}/leeu-estates-manor-house-deck-sundowners`, true), alt: "Leeu Estates: sundowners on the Manor House deck", caption: "Sundowners on the deck", pos: "50% 80%" },
    { src: big(`${LEEU}/mullineux-leeu-wine-studio`, true), alt: "Leeu Estates: the Mullineux & Leeu wine studio", caption: "The way in to the wine studio" },
    { src: big(`${LEEU}/leeu-spa-lily-pond`, true), alt: "Leeu Estates: the spa lily pond above the valley", caption: "The spa, over the valley" },
  ],
  "aguas-claras": [
    { src: `${B44}/5615363d9_960a62e41_6835e605544aed8e2c19bce5_Beach_0060.jpg`, alt: "Aguas Claras: the beach on Costa Rica's south Caribbean coast", caption: "The beach on the south Caribbean coast" },
    { src: `${B44}/8745303d9_e9e810600_6835e7103e72084545ff7a02_Coral_0049.jpg`, alt: "Aguas Claras on Costa Rica's south Caribbean coast", caption: "Colour on the Caribbean coast" },
    { src: `${B44}/40f2b52ce_6103400fc_6835e297ff2e3b864f9ddef7_Beach_0030.jpg`, alt: "Aguas Claras: the beach and the forest behind it", caption: "Beach in front, forest behind" },
    { src: `${B44}/a713a2463_6a72a5f07_6835dc42a179c63790ead1c0_Beach_0025.jpg`, alt: "Aguas Claras: the shoreline in front of the hotel", caption: "The shoreline out front" },
  ],
};

// Hand-written sets above win; every other stay with photos picked in
// stay-photos.json gets its full frames from there.
export const FULL_FRAME: Record<string, FullFrame[]> = {
  ...Object.fromEntries(Object.entries(photos.stays as Record<string, { frames: FullFrame[] }>).filter(([, v]) => v.frames.length).map(([k, v]) => [k, v.frames])),
  ...HAND,
};

// Who owns each stay's photographs (stay-photos.json "credit"). Printed under the
// full frames and written into every image's structured data.
// Wilderness supplies the photographs for every Wilderness camp (James, 30 Oct
// 2026), so each "wilderness-" stay is credited to Wilderness, and each
// "singita-" stay to Singita (1 Nov 2026), unless its own entry names someone else.
export const PHOTO_CREDIT: Record<string, string> = {
  ...Object.fromEntries((stays.stays as { slug: string }[]).filter((x) => x.slug.startsWith("wilderness-")).map((x) => [x.slug, "Wilderness"])),
  ...Object.fromEntries((stays.stays as { slug: string }[]).filter((x) => x.slug.endsWith("-ted-turner-reserve")).map((x) => [x.slug, "Ted Turner Reserves"])),
  // Singita supplies the photographs for every Singita lodge and villa (James, 1 Nov 2026).
  ...Object.fromEntries((stays.stays as { slug: string }[]).filter((x) => x.slug.startsWith("singita-")).map((x) => [x.slug, "Singita"])),
  // Property-supplied heroes (photo-credits.json).
  ...Object.fromEntries(Object.entries(credits as Record<string, string>).filter(([k]) => !k.startsWith("_"))),
  ...Object.fromEntries(
    Object.entries(photos.stays as Record<string, { credit?: string }>).filter(([, v]) => v.credit).map(([k, v]) => [k, v.credit as string]),
  ),
};
