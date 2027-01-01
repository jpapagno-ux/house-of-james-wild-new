// Brand films for stay pages (James, 5 and 6 Nov 2026: "videos... in the headers versus the pictures in the heroes...
// full screen, best view... top performance only"). Each film is the brand's own, from its own site, credited to it.
// `hero: true` plays the film full screen behind the page header; the photograph shows first and stays where the film
// cannot play (reduced motion, Save-Data). YouTube Shorts from the Film Desk stay in films.json.
const CLD = "https://res.cloudinary.com/jhlnq5h5/video/upload";

export type WideFilm =
  | { kind: "mp4"; src: string; srcMobile: string; poster: string; title: string; credit: string; hero?: boolean; /** below 720p: the film plays on phones only and the photograph holds the hero on larger screens (James, 2 Dec 2026) */ phoneOnly?: boolean }
  | { kind: "vimeo"; id: string; title: string; credit: string; hero?: boolean };

export const STAY_FILMS: Record<string, WideFilm> = {
  // Monwana's own welcome film (30 s, 1080p) from monwana.com (James, 15 Dec 2026: "use video"; Monwana now independent of MORE).
  // Lion Sands Ivory Lodge's own hero film (13 s, 4K) from more.co.za (James, 15 Dec 2026: "go complete all").
  "lion-sands-ivory-lodge": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/lion-sands-ivory-lodge/film/ivory-lodge-hero.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/lion-sands-ivory-lodge/film/ivory-lodge-hero.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/lion-sands-ivory-lodge/film/ivory-lodge-hero.jpg`, title: "Ivory Lodge on the Sabie River", credit: "Film courtesy of Lion Sands Game Reserve, MORE", hero: true },
  "monwana-thornybush": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/monwana-thornybush/film/monwana-welcome-home.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/monwana-thornybush/film/monwana-welcome-home.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/monwana-thornybush/film/monwana-welcome-home.jpg`, title: "Coming home to the wild at Monwana", credit: "Film courtesy of Monwana Game Lodge", hero: true },
  // The brands' own films, from anantara.com, kaabaluum.com and singita.com (James, 27 Nov 2026: "use images and videos").
  "anantara-ubud-bali": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/anantara-ubud-bali/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/anantara-ubud-bali/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/anantara-ubud-bali/film.jpg`, title: "Anantara Ubud in the Payangan rainforest", credit: "Film courtesy of Anantara Ubud Bali Resort", hero: true },
  "kaaba-luum-mexico": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/kaaba-luum-mexico/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/kaaba-luum-mexico/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/kaaba-luum-mexico/film.jpg`, title: "Kaaba Luum in the jungle near Tulum", credit: "Film courtesy of Kaaba Luum", hero: true },
  // Great Plains Conservation's own camp films (720p) from greatplainsconservation.com, and Xigera's own film from xigera.com (James, 26 Nov 2026: "use videos for hero").
  "great-plains-duba-plains": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/great-plains/duba-plains/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/great-plains/duba-plains/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/great-plains/duba-plains/film.jpg`, title: "Duba Plains Camp in the Okavango Delta", credit: "Film courtesy of Great Plains Conservation", hero: true },
  "mara-plains-camp-by-great-plains": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/great-plains/mara-plains/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/great-plains/mara-plains/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/great-plains/mara-plains/film.jpg`, title: "Mara Plains Camp in the Olare Motorogi Conservancy", credit: "Film courtesy of Great Plains Conservation", hero: true },
  "mara-toto-tree-camp-by-great-plains": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/great-plains/mara-toto/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/great-plains/mara-toto/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/great-plains/mara-toto/film.jpg`, title: "Mara Toto Tree Camp in the Maasai Mara", credit: "Film courtesy of Great Plains Conservation", hero: true },
  "great-plains-selinda-main-camp": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/great-plains/selinda/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/great-plains/selinda/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/great-plains/selinda/film.jpg`, title: "Selinda Camp on the Selinda Spillway", credit: "Film courtesy of Great Plains Conservation", hero: true },
  "great-plains-zarafa-camp": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/great-plains/zarafa/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/great-plains/zarafa/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/great-plains/zarafa/film.jpg`, title: "Zarafa Camp on the Zibadianja Lagoon", credit: "Film courtesy of Great Plains Conservation", hero: true },
  "great-plains-zarafa-dhow-suite": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/great-plains/dhow-suite/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/great-plains/dhow-suite/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/great-plains/dhow-suite/film.jpg`, title: "The Dhow Suite at Zarafa", credit: "Film courtesy of Great Plains Conservation", hero: true },
  "xigera-safari-lodge": { kind: "vimeo", id: "569774036", title: "The Baobab Treehouse at Xigera", credit: "Film courtesy of Xigera Safari Lodge", hero: true },
  // Shipwreck Lodge's own header film (31 s, 1080p) from shipwrecklodge.com.na (James, 26 Nov 2026: "use video").
  "shipwreck-lodge-namibia": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/shipwreck-lodge/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/shipwreck-lodge/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/shipwreck-lodge/film.jpg`, title: "Shipwreck Lodge on the Skeleton Coast, Namibia", credit: "Film courtesy of Shipwreck Lodge", hero: true },
  // Tengile MalaMala Collection's own lodge films (10 to 16 s, 1080p) from tengilemalamala.com (James, 26 Nov 2026: "use video and images with credit").
  "tengile-mala-mala-kirkmans-kamp": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/tengile-malamala/kirkmans-kamp/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/tengile-malamala/kirkmans-kamp/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/tengile-malamala/kirkmans-kamp/film.jpg`, title: "Kirkman's Kamp, Tengile MalaMala Collection", credit: "Film courtesy of the Tengile MalaMala Collection", hero: true },
  "tengile-river-lodge-by-mala-mala": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/tengile-malamala/tengile-river-lodge/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/tengile-malamala/tengile-river-lodge/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/tengile-malamala/tengile-river-lodge/film.jpg`, title: "Tengile River Lodge, Tengile MalaMala Collection", credit: "Film courtesy of the Tengile MalaMala Collection", hero: true },
  "tengile-mala-mala-rattrays-lodge": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/tengile-malamala/rattrays-lodge/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/tengile-malamala/rattrays-lodge/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/tengile-malamala/rattrays-lodge/film.jpg`, title: "Rattray's Lodge, Tengile MalaMala Collection", credit: "Film courtesy of the Tengile MalaMala Collection", hero: true },
  "tengile-mala-mala-camp": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/tengile-malamala/malamala-camp/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/tengile-malamala/malamala-camp/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/tengile-malamala/malamala-camp/film.jpg`, title: "MalaMala Camp, Tengile MalaMala Collection", credit: "Film courtesy of the Tengile MalaMala Collection", hero: true },
  "tengile-mala-mala-sable-camp": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/tengile-malamala/sable-camp/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/tengile-malamala/sable-camp/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/tengile-malamala/sable-camp/film.jpg`, title: "Sable Camp, Tengile MalaMala Collection", credit: "Film courtesy of the Tengile MalaMala Collection", hero: true },
  // Hidden Valley Wilderness Lodge's own film (19 s, 1080p) from hiddenvalleyinn.com and St. George's Caye Resort's own
  // intro film (44 s) from st-georgesresort.com: house partners, credited (James, 21 Nov 2026: "videos on the stay page hero").
  "hidden-valley-lodge": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/hidden-valley-lodge/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/hidden-valley-lodge/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/hidden-valley-lodge/film.jpg`, title: "Hidden Valley Wilderness Lodge in the Mountain Pine Ridge", credit: "Film courtesy of Hidden Valley Wilderness Lodge", hero: true },
  // Matachica Resort & Spa's own home-page film (15 s, 1080p) from thelightercollection.com/matachica (James, 21 Nov 2026).
  "matachica-resort-and-spa": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/matachica-resort-and-spa/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/matachica-resort-and-spa/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/matachica-resort-and-spa/film.jpg`, title: "Matachica Resort & Spa on Ambergris Caye", credit: "Film courtesy of Matachica Resort & Spa", hero: true },
  // Gaïa Riverlodge's own home-page film (15 s, 1080p) from thelightercollection.com/gaia (James, 21 Nov 2026).
  "gaia-riverlodge": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/gaia-riverlodge/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/gaia-riverlodge/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/gaia-riverlodge/film.jpg`, title: "Gaïa Riverlodge above the Five Sisters Waterfalls", credit: "Film courtesy of Gaïa Riverlodge", hero: true },
  // The farm's own film (43 s) from moreias.com.br, as the stay hero with credit (James, 22 Nov 2026: partners credited).
  "fazenda-moreias": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/fazenda-moreias/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/fazenda-moreias/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/fazenda-moreias/film.jpg`, title: "Fazenda Moréias: river, mangrove and dunes on the coast of Ceará", credit: "Film courtesy of Fazenda Moréias", hero: true },
  "st-george-s-caye-resort": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/st-george-s-caye-resort/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/st-george-s-caye-resort/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/st-george-s-caye-resort/film.jpg`, title: "St. George's Caye Resort, off Belize City", credit: "Film courtesy of St. George's Caye Resort", hero: true },
  // Casali di Casole's own estate film (47 s, 1080p) from casalidicasole.com, full screen for James's presentation (12 Nov 2026).
  // Monasterio's own home-page film (10 s, 1080p) from belmond.com, a house partner (James, 24 Nov 2026: "use video with credit").
  "belmond-monasterio": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/peru/belmond-monasterio/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/peru/belmond-monasterio/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/peru/belmond-monasterio/film.jpg`, title: "Monasterio, A Belmond Hotel, in Cusco", credit: "Film courtesy of Belmond", hero: true },
  // Cap Juluca's own film (15 s, 1080p) from belmond.com, a house partner (James, 21 Nov 2026: "post video"), full screen.
  "belmond-cap-juluca": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/anguilla/belmond-cap-juluca/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/anguilla/belmond-cap-juluca/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/anguilla/belmond-cap-juluca/film.jpg`, title: "Cap Juluca, A Belmond Hotel, on Maundays Bay, Anguilla", credit: "Film courtesy of Belmond", hero: true },
  // Sugar Beach's own film (29 s, 1080p) from viceroyhotelsandresorts.com/sugar-beach (James, 21 Nov 2026: "use video"), full screen.
  "secret-bay-dominica": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/dominica/secret-bay/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/dominica/secret-bay/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/dominica/secret-bay/film.jpg`, title: "Secret Bay, villas on a rainforest clifftop, Dominica", credit: "Film courtesy of Secret Bay", hero: true },
  "sugar-beach-viceroy": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/st-lucia/sugar-beach-viceroy/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/st-lucia/sugar-beach-viceroy/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/st-lucia/sugar-beach-viceroy/film.jpg`, title: "Sugar Beach, A Viceroy Resort, between the Pitons, Saint Lucia", credit: "Film courtesy of Sugar Beach, A Viceroy Resort", hero: true },
  // Wymara's own resort film (97 s, 1080p) from wymara.com (13 Nov 2026).
  wymara: {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/wymara/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/wymara/film.mp4`,
    poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/wymara/film.jpg`,
    title: "Wymara Resort + Villas, Turks and Caicos",
    credit: "Film courtesy of Wymara Resort + Villas",
    // not on the hero: the film reads grainy full screen, so the photograph leads (James, 23 Nov 2026)
  },
  // Awasi Iguazú's own hero film (108 s, 4K) from awasi.com (James, 24 Nov 2026: "grab all you can"). Carries a small
  // Awasi signature in the corner.
  iguazu: {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/iguazu/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/iguazu/film.mp4`,
    poster: `${CLD}/so_4,q_auto,f_jpg,w_1920/jwco/stays/iguazu/film.jpg`,
    title: "Awasi Iguazú, Argentina",
    credit: "Film courtesy of Awasi",
    hero: true,
  },
  // Awasi's own lodge films from awasi.com, as the hero on each Awasi page (James, 2 Dec 2026: "use their videos for each
  // lodge as the hero versus the photo... with credit to them"). Awasi publishes Patagonia and Atacama at 540p only and
  // Mendoza and Santa Catarina at 720p; higher quality files are on the Awasi ask list.
  // Awasi Patagonia (94 s, 540p)
  "awasi-patagonia": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/awasi-patagonia/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/awasi-patagonia/film.mp4`,
    poster: `${CLD}/so_4,q_auto,f_jpg/jwco/stays/awasi-patagonia/film.jpg`,
    title: "Awasi Patagonia, Chile",
    credit: "Film courtesy of Awasi",
    hero: true,
    phoneOnly: true,
  },
  // Sirai House's own Safari Adventures film from the experiences page of siraihouse.com (6.7 s, 1280 wide, silent):
  // riders crossing the Borana hills from the air (James, 19 Dec 2026: "add this as hero").
  "sirai-house": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/sirai-house/film-safari.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/sirai-house/film-safari.mp4`,
    poster: `${CLD}/so_3,q_auto,f_jpg/jwco/stays/sirai-house/film-safari.jpg`,
    title: "Riding across the Borana Conservancy near Sirai House, Kenya",
    credit: "Film courtesy of Sirai House",
    hero: true,
  },
  // Sirai Beach's own film from the Sirai Beach page of siraihouse.com (101 s, 720p; sound off on the hero).
  "sirai-beach": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/sirai-beach/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/sirai-beach/film.mp4`,
    poster: `${CLD}/so_8,q_auto,f_jpg/jwco/stays/sirai-beach/film.jpg`,
    title: "Sirai Beach, Kilifi, Kenya",
    credit: "Film courtesy of Sirai Beach",
    hero: true,
  },
  // Awasi Atacama (87 s, 540p)
  "awasi-atacama": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/awasi-atacama/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/awasi-atacama/film.mp4`,
    poster: `${CLD}/so_4,q_auto,f_jpg/jwco/stays/awasi-atacama/film.jpg`,
    title: "Awasi Atacama, Chile",
    credit: "Film courtesy of Awasi",
    hero: true,
    phoneOnly: true,
  },
  // Awasi Mendoza (80 s, 720p)
  "awasi-mendoza": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/awasi-mendoza/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/awasi-mendoza/film.mp4`,
    poster: `${CLD}/so_4,q_auto,f_jpg/jwco/stays/awasi-mendoza/film.jpg`,
    title: "Awasi Mendoza, Argentina",
    credit: "Film courtesy of Awasi",
    hero: true,
  },
  // Awasi Santa Catarina (87 s, 720p)
  "awasi-santa-catarina": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/awasi-santa-catarina/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/awasi-santa-catarina/film.mp4`,
    poster: `${CLD}/so_4,q_auto,f_jpg/jwco/stays/awasi-santa-catarina/film.jpg`,
    title: "Awasi Santa Catarina, Brazil",
    credit: "Film courtesy of Awasi",
    hero: true,
  },
  // The brands' own films, 720p, from letoiny.com, casamusica.ag and ambergriscay.com (24 Dec 2026).
  "le-toiny": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1280/jwco/stays/le-toiny/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/le-toiny/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1280/jwco/stays/le-toiny/film.jpg`, title: "Le Toiny, St Barths", credit: "Film courtesy of Hotel Le Toiny", hero: true },
  "casa-musica": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1280/jwco/stays/casa-musica/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/casa-musica/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1280/jwco/stays/casa-musica/film.jpg`, title: "Casa Musica, Antigua", credit: "Film courtesy of Casa Musica", hero: true },
  // The Dunmore's own home-page film (2 min, 1080p; the first 30 s play) from dunmorebeach.com (24 Dec 2026).
  "the-dunmore": { kind: "mp4", src: `${CLD}/du_30,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/bahamas/the-dunmore/film.mp4`, srcMobile: `${CLD}/du_30,q_auto,vc_auto,ac_none,w_960/jwco/stays/bahamas/the-dunmore/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/bahamas/the-dunmore/film.jpg`, title: "The Dunmore, Harbour Island", credit: "Film courtesy of The Dunmore", hero: true },
  // Bahamas, the hotels' own home-page films (25 Dec 2026): French Leave (22 s, 540p, phones only), Abaco Inn (20 s, 720p). The Potlatch Club's film (Vimeo 999139853) answered 401 to a server check; try it in a browser before filing it.
  "french-leave-resort": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_960/jwco/stays/bahamas/french-leave-resort/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/bahamas/french-leave-resort/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_960/jwco/stays/bahamas/french-leave-resort/film.jpg`, title: "French Leave Resort, Eleuthera", credit: "Film courtesy of French Leave Resort", hero: true, phoneOnly: true },
  "abaco-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1280/jwco/stays/bahamas/abaco-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/bahamas/abaco-inn/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1280/jwco/stays/bahamas/abaco-inn/film.jpg`, title: "Abaco Inn, Elbow Cay", credit: "Film courtesy of Abaco Inn", hero: true },
  // The Buccaneer's own home-page film (27 s, 1366 x 640) from thebuccaneer.com (25 Dec 2026): under 720p, so phones only.
  "the-buccaneer": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/usvi/the-buccaneer/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/usvi/the-buccaneer/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/usvi/the-buccaneer/film.jpg`, title: "The Buccaneer, St. Croix", credit: "Film courtesy of The Buccaneer", hero: true, phoneOnly: true },
  // Saba Rock's own film (13 s, 1920 x 1080) from sabarock.com (25 Dec 2026).
  "saba-rock": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/bvi/saba-rock/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/bvi/saba-rock/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/bvi/saba-rock/film.jpg`, title: "Saba Rock, North Sound", credit: "Film courtesy of Saba Rock", hero: true },
  // Rosewood Little Dix Bay's own film (24 s, 1920 x 1080) from rosewoodhotels.com (25 Dec 2026).
  "rosewood-little-dix-bay": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/bvi/rosewood-little-dix-bay/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/bvi/rosewood-little-dix-bay/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/bvi/rosewood-little-dix-bay/film.jpg`, title: "Rosewood Little Dix Bay, Virgin Gorda", credit: "Film courtesy of Rosewood Little Dix Bay", hero: true },
  // 56 s, 3412 x 1920, from ocama.com (31 Dec 2026).
  "ocama": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/ocama/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/ocama/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/ocama/film.jpg`, title: "Ocama, Samaná Peninsula", credit: "Film courtesy of Ocama", hero: true },
  // 15 s, 1920 x 1080, from perma-serifos.com (31 Dec 2026).
  "perma-serifos": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/perma-serifos/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/perma-serifos/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/perma-serifos/film.jpg`, title: "Perma Serifos", credit: "Film courtesy of Perma Serifos", hero: true },
  // 20 s, 2048 x 858, from wickinn.com (31 Dec 2026).
  "wickaninnish-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/wickaninnish-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/wickaninnish-inn/film.mp4`, poster: `${CLD}/so_5,q_auto,f_jpg/jwco/stays/wickaninnish-inn/film.jpg`, title: "Wickaninnish Inn, Tofino", credit: "Film courtesy of the Wickaninnish Inn", hero: true },
  // 87 s, 1920 x 1080, from frenchriver.com; starts at 1 s, past the black frame (31 Dec 2026).
  "lodge-at-pine-cove": { kind: "mp4", src: `${CLD}/so_1,q_auto:good,vc_auto,ac_none/jwco/stays/lodge-at-pine-cove/film.mp4`, srcMobile: `${CLD}/so_1,q_auto,vc_auto,ac_none,w_960/jwco/stays/lodge-at-pine-cove/film.mp4`, poster: `${CLD}/so_3,q_auto,f_jpg/jwco/stays/lodge-at-pine-cove/film.jpg`, title: "Lodge at Pine Cove, French River", credit: "Film courtesy of Lodge at Pine Cove", hero: true },
  // 75 s, 1920 x 1080, from fogoislandinn.ca (31 Dec 2026).
  "fogo-island-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/fogo-island-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/fogo-island-inn/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/fogo-island-inn/film.jpg`, title: "Fogo Island Inn, Newfoundland", credit: "Film courtesy of Fogo Island Inn", hero: true },
  // 85 s, 1280 x 720, from littlearches.com (31 Dec 2026).
  "little-arches": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/barbados/little-arches/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/barbados/little-arches/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/barbados/little-arches/film.jpg`, title: "Little Arches, Barbados", credit: "Film courtesy of Little Arches", hero: true },
  // 35 s, 1280 x 720, from the-gasparilla-inn.com (31 Dec 2026).
  "gasparilla-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/florida/gasparilla-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/florida/gasparilla-inn/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/florida/gasparilla-inn/film.jpg`, title: "The Gasparilla Inn, Boca Grande", credit: "Film courtesy of The Gasparilla Inn", hero: true },
  // 54 s, 960 x 540, from littlepalmisland.com: phones only (31 Dec 2026).
  "little-palm-island": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/florida/little-palm-island/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/florida/little-palm-island/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/florida/little-palm-island/film.jpg`, title: "Little Palm Island, Florida Keys", credit: "Film courtesy of Little Palm Island Resort", hero: true, phoneOnly: true },
  // 18 s, upright 526 x 768, from thecollectorinn.com: phones only (31 Dec 2026).
  "the-collector-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/florida/the-collector-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/florida/the-collector-inn/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/florida/the-collector-inn/film.jpg`, title: "The Collector Inn, St. Augustine", credit: "Film courtesy of The Collector Inn", hero: true, phoneOnly: true },
  // Coconut Palm Inn's own film, 1080p; the opening black is trimmed.
  "coconut-palm-inn": { kind: "mp4", src: `${CLD}/so_1.5/q_auto:good,vc_auto,ac_none/jwco/stays/florida/coconut-palm-inn/film.mp4`, srcMobile: `${CLD}/so_1.5/q_auto,vc_auto,ac_none,w_960/jwco/stays/florida/coconut-palm-inn/film.mp4`, poster: `${CLD}/so_20,q_auto,f_jpg/jwco/stays/florida/coconut-palm-inn/film.jpg`, title: "Coconut Palm Inn, Key Largo", credit: "Film courtesy of Coconut Palm Inn", hero: true },
  // Camden Harbour Inn's own film, 1080p, a sail on the bay.
  "camden-harbour-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/maine/camden-harbour-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/maine/camden-harbour-inn/film.mp4`, poster: `${CLD}/so_1,q_auto,f_jpg/jwco/stays/maine/camden-harbour-inn/film.jpg`, title: "Under sail on Penobscot Bay", credit: "Film courtesy of Camden Harbour Inn", hero: true },
  // Castle Hill Inn's own film, 720p.
  "castle-hill-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/rhode-island/castle-hill-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/rhode-island/castle-hill-inn/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/rhode-island/castle-hill-inn/film.jpg`, title: "Castle Hill Inn, Newport", credit: "Film courtesy of Castle Hill Inn", hero: true },
  // Mayflower Inn and Spa's own film, 1080p.
  "mayflower-inn": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none/jwco/stays/connecticut/mayflower-inn/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/connecticut/mayflower-inn/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/connecticut/mayflower-inn/film.jpg`, title: "Mayflower Inn and Spa, Connecticut", credit: "Film courtesy of Mayflower Inn and Spa", hero: true },
  "ambergris-cay": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1280/jwco/stays/ambergris-cay/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/ambergris-cay/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1280/jwco/stays/ambergris-cay/film.jpg`, title: "Ambergris Cay, Turks and Caicos", credit: "Film courtesy of Ambergris Cay", hero: true },
  // Salterra's own resort film (20 s, 4K) from salterra.com (13 Nov 2026).
  salterra: {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/salterra/film-resort.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/salterra/film-resort.mp4`,
    poster: `${CLD}/so_1,q_auto,f_jpg,w_1920/jwco/stays/salterra/film-resort.jpg`,
    title: "Salterra Resort & Spa, South Caicos",
    credit: "Film courtesy of Salterra Resort & Spa",
    hero: true,
  },
  // The Lindis Group's own films from its trade and media page (house partner, James, 16 Nov 2026), full screen.
  "lindis-lodge": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/new-zealand/the-lindis/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/new-zealand/the-lindis/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/new-zealand/the-lindis/film.jpg`, title: "The Lindis in the Ahuriri Valley", credit: "Film courtesy of The Lindis Group", hero: true },
  "mt-isthmus-villa": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/new-zealand/mt-isthmus/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/new-zealand/mt-isthmus/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/new-zealand/mt-isthmus/film.jpg`, title: "Mt Isthmus Villa, between the lakes", credit: "Film courtesy of The Lindis Group", hero: true },
  "paroa-bay": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/new-zealand/paroa-bay/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/new-zealand/paroa-bay/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/new-zealand/paroa-bay/film.jpg`, title: "Paroa Bay above the Bay of Islands", credit: "Film courtesy of The Lindis Group", hero: true },
  "auko": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/vietnam/auko/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/vietnam/auko/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/vietnam/auko/film.jpg`, title: "Auko among the limestone peaks of Phong Nha", credit: "Film courtesy of Auko", hero: true },
  "siempang-forest-lodge": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/cambodia/siempang-forest-lodge/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/cambodia/siempang-forest-lodge/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/cambodia/siempang-forest-lodge/film.jpg`, title: "Siempang Forest Lodge in Siem Pang Wildlife Sanctuary", credit: "Film courtesy of Siempang Forest Lodge", hero: true },
  "song-saa-private-island": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/cambodia/song-saa/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/cambodia/song-saa/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/cambodia/song-saa/film.jpg`, title: "Song Saa Private Island in the Koh Rong archipelago", credit: "Film courtesy of Song Saa Private Island", hero: true },
  "casali-di-casole": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/casali-di-casole/film-estate.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/casali-di-casole/film-estate.mp4`,
    poster: `${CLD}/so_0,q_auto,f_jpg,w_1920/jwco/stays/casali-di-casole/film-estate.jpg`,
    title: "Casali di Casole, a Tuscan estate",
    credit: "Film courtesy of Casali di Casole",
    hero: true,
  },
  laucala: {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/fiji/laucala/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/fiji/laucala/film.mp4`,
    poster: `${CLD}/so_0,q_auto,f_jpg,w_1920/jwco/stays/fiji/laucala/film.jpg`,
    title: "Laucala, from the air and the water",
    credit: "Film courtesy of Laucala",
    hero: true,
  },
  // 4K brand film "To Wander" (80 s), played from Kokomo's own Vimeo in background mode (adaptive, so phones get a light stream).
  "matangi-island": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/fiji/matangi-island/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/fiji/matangi-island/film.mp4`, poster: `${CLD}/so_0,q_auto,f_jpg,w_1920/jwco/stays/fiji/matangi-island/film.jpg`, title: "Matangi Island from the air", credit: "Film courtesy of Matangi Private Island Resort", hero: true },
  // Viceroy's own resort film (59 s, 1920 x 816) from viceroybali.com, full screen behind the header (James, 12 Nov 2026).
  "viceroy-bali": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/viceroy-bali/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/viceroy-bali/film.mp4`,
    poster: `${CLD}/so_0,q_auto,f_jpg,w_1920/jwco/stays/viceroy-bali/film.jpg`,
    title: "Viceroy Bali, above the Petanu valley",
    credit: "Film courtesy of Viceroy Bali",
    hero: true,
  },
  // The Ungasan's homepage film (14 s, published at 720p), full screen at James's request (12 Nov 2026).
  "ungasan-clifftops": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto/jwco/stays/ungasan-clifftops/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/ungasan-clifftops/film.mp4`,
    poster: `${CLD}/so_0,q_auto,f_jpg/jwco/stays/ungasan-clifftops/film.jpg`,
    title: "The Ungasan, on the Uluwatu cliffs",
    credit: "Film courtesy of The Ungasan Clifftop Resort",
    hero: true,
  },
  // Soori's own resort film (172 s, 720p) from sooribali.com, full screen at James's request (12 Nov 2026).
  "soori-bali": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto/jwco/stays/soori-bali/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/soori-bali/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg/jwco/stays/soori-bali/film.jpg`, title: "Soori Bali, between the ocean and the rice fields", credit: "Film courtesy of Soori Bali", hero: true },
  "kokomo-private-island": {
    kind: "vimeo",
    id: "1128730742",
    title: "Kokomo, To Wander",
    credit: "Film courtesy of Kokomo Private Island Fiji",
    hero: true,
  },
  // The brands' own header films from jabulanisafari.com, krugershalati.com, lepogolodges.com and theroyalportfolio.com (James, 2 Dec 2026: "add videos to hero pages if you can").
  "jabulani": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1280/jwco/stays/jabulani/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/jabulani/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1280/jwco/stays/jabulani/film.jpg`, title: "Jabulani, Kapama Private Game Reserve", credit: "Film courtesy of Jabulani", hero: true },
  "kruger-shalati": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/kruger-shalati/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/kruger-shalati/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/kruger-shalati/film.jpg`, title: "Kruger Shalati, the Train on the Bridge", credit: "Film courtesy of Kruger Shalati", hero: true },
  "lepogo-lodges": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/lepogo-lodges/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/lepogo-lodges/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/lepogo-lodges/film.jpg`, title: "Noka Camp, Lepogo Lodges", credit: "Film courtesy of Lepogo Lodges", hero: true },
  "birkenhead-house": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/birkenhead-house/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/birkenhead-house/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1920/jwco/stays/birkenhead-house/film.jpg`, title: "Birkenhead House, Hermanus", credit: "Film courtesy of The Royal Portfolio", hero: true },
  "the-silo-hotel": { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1360/jwco/stays/the-silo-hotel/film.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/the-silo-hotel/film.mp4`, poster: `${CLD}/so_2,q_auto,f_jpg,w_1360/jwco/stays/the-silo-hotel/film.jpg`, title: "The Silo Hotel, Cape Town", credit: "Film courtesy of The Royal Portfolio", hero: true },
  // Africa backfill 2 (5 Dec 2026). Each film is the brand's own, from its own lodge page (andbeyond.com,
  // timeandtideafrica.com, miavana.com, capecadogan.com), copied to the house Cloudinary. James, 2 Dec 2026: "use the videos".
  // andBeyond Kichwa Tembo Tented Camp (77 s, 1080p; the opening title card is trimmed off)
  "beyond-kichwa-camp": {
    kind: "mp4",
    src: `${CLD}/so_8,eo_38,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/beyond-kichwa-camp/film.mp4`,
    srcMobile: `${CLD}/so_8,eo_38,q_auto,vc_auto,ac_none,w_960/jwco/stays/beyond-kichwa-camp/film.mp4`,
    poster: `${CLD}/so_10,q_auto,f_jpg,w_1920/jwco/stays/beyond-kichwa-camp/film.jpg`,
    title: "andBeyond Kichwa Tembo Tented Camp in the Masai Mara",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // andBeyond Phinda Homestead (127 s, 4K; the opening title card is trimmed off)
  "phinda-homestead-by-and-beyond": {
    kind: "mp4",
    src: `${CLD}/so_6,eo_36,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/phinda-homestead-by-and-beyond/film.mp4`,
    srcMobile: `${CLD}/so_6,eo_36,q_auto,vc_auto,ac_none,w_960/jwco/stays/phinda-homestead-by-and-beyond/film.mp4`,
    poster: `${CLD}/so_8,q_auto,f_jpg,w_1920/jwco/stays/phinda-homestead-by-and-beyond/film.jpg`,
    title: "andBeyond Phinda Homestead in the Phinda Private Game Reserve",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // andBeyond Mnemba Island (145 s, 4K; the opening title card is trimmed off)
  "beyond-mnemba-by-and-beyond": {
    kind: "mp4",
    src: `${CLD}/so_6,eo_36,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/beyond-mnemba-by-and-beyond/film.mp4`,
    srcMobile: `${CLD}/so_6,eo_36,q_auto,vc_auto,ac_none,w_960/jwco/stays/beyond-mnemba-by-and-beyond/film.mp4`,
    poster: `${CLD}/so_6,q_auto,f_jpg,w_1920/jwco/stays/beyond-mnemba-by-and-beyond/film.jpg`,
    title: "andBeyond Mnemba Island off Zanzibar",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // andBeyond Sossusvlei Desert Lodge (147 s, 404p: phones only until andBeyond sends a better file)
  "beyond-sussuvlei-desert-lodge": {
    kind: "mp4",
    src: `${CLD}/so_8,eo_38,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/beyond-sussuvlei-desert-lodge/film.mp4`,
    srcMobile: `${CLD}/so_8,eo_38,q_auto,vc_auto,ac_none,w_960/jwco/stays/beyond-sussuvlei-desert-lodge/film.mp4`,
    poster: `${CLD}/so_12,q_auto,f_jpg,w_1920/jwco/stays/beyond-sussuvlei-desert-lodge/film.jpg`,
    title: "andBeyond Sossusvlei Desert Lodge in the Namib",
    credit: "Film courtesy of andBeyond",
    hero: true,
    phoneOnly: true,
  },
  // andBeyond Benguerra Island (63 s, 1080p; the opening title card is trimmed off)
  "benguerra-island-by-and-beyond": {
    kind: "mp4",
    src: `${CLD}/so_7,eo_37,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/benguerra-island-by-and-beyond/film.mp4`,
    srcMobile: `${CLD}/so_7,eo_37,q_auto,vc_auto,ac_none,w_960/jwco/stays/benguerra-island-by-and-beyond/film.mp4`,
    poster: `${CLD}/so_8,q_auto,f_jpg,w_1920/jwco/stays/benguerra-island-by-and-beyond/film.jpg`,
    title: "andBeyond Benguerra Island in the Bazaruto Archipelago",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // andBeyond Grumeti Serengeti River Lodge (150 s, 1080p; the opening title card is trimmed off)
  "beyond-grumeti-safari-camp": {
    kind: "mp4",
    src: `${CLD}/so_7,eo_37,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/beyond-grumeti-safari-camp/film.mp4`,
    srcMobile: `${CLD}/so_7,eo_37,q_auto,vc_auto,ac_none,w_960/jwco/stays/beyond-grumeti-safari-camp/film.mp4`,
    poster: `${CLD}/so_8,q_auto,f_jpg,w_1920/jwco/stays/beyond-grumeti-safari-camp/film.jpg`,
    title: "andBeyond Grumeti Serengeti River Lodge",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // andBeyond Ngala Safari Lodge (1080p; the opening title card is trimmed off)
  "ngala-safari-lodge-by-beyond": {
    kind: "mp4",
    src: `${CLD}/so_7,eo_37,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/ngala-safari-lodge-by-beyond/film.mp4`,
    srcMobile: `${CLD}/so_7,eo_37,q_auto,vc_auto,ac_none,w_960/jwco/stays/ngala-safari-lodge-by-beyond/film.mp4`,
    poster: `${CLD}/so_12,q_auto,f_jpg,w_1920/jwco/stays/ngala-safari-lodge-by-beyond/film.jpg`,
    title: "andBeyond Ngala Safari Lodge in the Kruger",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // andBeyond Suyian Lodge (1080p; the opening title card is trimmed off)
  "suyian-lodge-by-and-beyond": {
    kind: "mp4",
    src: `${CLD}/so_6,eo_36,q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/suyian-lodge-by-and-beyond/film.mp4`,
    srcMobile: `${CLD}/so_6,eo_36,q_auto,vc_auto,ac_none,w_960/jwco/stays/suyian-lodge-by-and-beyond/film.mp4`,
    poster: `${CLD}/so_12,q_auto,f_jpg,w_1920/jwco/stays/suyian-lodge-by-and-beyond/film.jpg`,
    title: "andBeyond Suyian Lodge in Laikipia",
    credit: "Film courtesy of andBeyond",
    hero: true,
  },
  // Time + Tide Chinzombo (15 s, 1080p)
  "time-tide-chinzombo-2": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/time-tide-chinzombo-2/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/time-tide-chinzombo-2/film.mp4`,
    poster: `${CLD}/so_1,q_auto,f_jpg,w_1920/jwco/stays/time-tide-chinzombo-2/film.jpg`,
    title: "Time + Tide Chinzombo on the Luangwa River",
    credit: "Film courtesy of Time + Tide",
    hero: true,
  },
  // Time + Tide Mchenja (15 s, 1080p)
  "time-tide-mchenja": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/time-tide-mchenja/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/time-tide-mchenja/film.mp4`,
    poster: `${CLD}/so_8,q_auto,f_jpg,w_1920/jwco/stays/time-tide-mchenja/film.jpg`,
    title: "Time + Tide Mchenja on the Luangwa River",
    credit: "Film courtesy of Time + Tide",
    hero: true,
  },
  // Time + Tide Chongwe (16 s, 1080p)
  "time-tide-chongwe-2": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/time-tide-chongwe-2/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/time-tide-chongwe-2/film.mp4`,
    poster: `${CLD}/so_8,q_auto,f_jpg,w_1920/jwco/stays/time-tide-chongwe-2/film.jpg`,
    title: "Time + Tide Chongwe on the Lower Zambezi",
    credit: "Film courtesy of Time + Tide",
    hero: true,
  },
  // Miavana by Time + Tide (58 s, 720p)
  "miavana-by-time-tide": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/miavana-by-time-tide/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/miavana-by-time-tide/film.mp4`,
    poster: `${CLD}/so_1,q_auto,f_jpg,w_1920/jwco/stays/miavana-by-time-tide/film.jpg`,
    title: "Miavana by Time + Tide off northern Madagascar",
    credit: "Film courtesy of Time + Tide",
    hero: true,
  },
  // Cape Cadogan (8 s, 1080p)
  "cape-cadogan-boutique-hotel": {
    kind: "mp4",
    src: `${CLD}/q_auto:good,vc_auto,ac_none,w_1920/jwco/stays/cape-cadogan-boutique-hotel/film.mp4`,
    srcMobile: `${CLD}/q_auto,vc_auto,ac_none,w_960/jwco/stays/cape-cadogan-boutique-hotel/film.mp4`,
    poster: `${CLD}/so_1,q_auto,f_jpg,w_1920/jwco/stays/cape-cadogan-boutique-hotel/film.jpg`,
    title: "Cape Cadogan in Gardens, Cape Town",
    credit: "Film courtesy of Cape Cadogan",
    hero: true,
  },
};

/** Back-compat for the in-page film band (components/stay/AmbientFilm). */
export type AmbientFilm = Extract<WideFilm, { kind: "mp4" }>;

// A second film further down the page, where the brand has one of what you do there (James, 13 Nov 2026: "if you
// have a video, you can go ahead and embed it"). Muted, looping, below the overview; the hero film stays the estate.
export const STAY_CLIPS: Record<string, { film: Extract<WideFilm, { kind: "mp4" }>; line: string }> = {
  "casali-di-casole": {
    film: { kind: "mp4", src: `${CLD}/q_auto:good,vc_auto,w_1920/jwco/stays/casali-di-casole/clip-truffle-biking.mp4`, srcMobile: `${CLD}/q_auto,vc_auto,w_960/jwco/stays/casali-di-casole/clip-truffle-biking.mp4`, poster: `${CLD}/so_3,q_auto,f_jpg,w_1920/jwco/stays/casali-di-casole/clip-truffle-biking.jpg`, title: "Truffle hunting and biking on the Casali di Casole estate", credit: "Film courtesy of Casali di Casole" },
    line: "Truffle hunting and biking on the estate",
  },
};
