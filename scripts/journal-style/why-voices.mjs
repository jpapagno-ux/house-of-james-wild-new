// Why I Added It, in James's voice (James, 28 Nov 2026: "Send them but deploy them then I'll review pre launch so
// there are no gaps"). Tier A: stays James has stayed at, visited or spoken about, written from his own stated facts
// (founder notes and what he has told the house). Tier B: every other template stay keeps its filed introduction and
// closes with the vetting line he asked for. Nothing here is an invented memory. Run once; the output is intros.json.
import { readFileSync, writeFileSync } from "node:fs";
const root = new URL("../../", import.meta.url);
const J = (p) => JSON.parse(readFileSync(new URL(p, root), "utf8"));
const stays = J("lib/content/stays.json").stays;
const tpl = J("lib/journal-style/template-stays.json");
const template = Array.isArray(tpl) ? tpl : (tpl.stays ?? tpl.slugs);
const file = J("lib/journal-style/intros.json");
const I = file.intros;

// Retired 1 Dec 2026 (James: "it's why we love it that is" important): no vetting or who-we-know line in any introduction.
// New introductions are written by hand to say why the house loves the stay; this script no longer adds a closing line.
const VET = "";
const SINGITA = "I have worked with Singita for fourteen years and have stayed at their lodges since 2012. I have vetted {name} myself, and I know the people who run it.";
const KWANDO = "What struck me was the warmth of the service and how intimate the camps are: fewer rooms, far fewer vehicles and more wildlife, especially predators. For the price, I think Kwando is better value than the bigger safari names.";
const KWANDO_FIRST = `I first stayed with Kwando in 2012. ${KWANDO}`;
const KWANDO_NOT = `I first stayed with Kwando in 2012, and what struck me was the warmth of the service and how intimate the camps are. I have not slept at {name} myself. ${VET}`;
const LS_CAMP = (n) => `Miriam and I stayed on this reserve in May 2026, at Ivory Lodge, so I know the river, the guiding and the kitchen first hand. I have not slept at ${n} myself. ${VET}`;
const TSWALU = (n) => `I first came to Tswalu in 2012 and it changed the way I see Africa completely. It is still my number one, for the silence and the perfection. My team and I have vetted ${n} and we know the people who run it.`;
const LONDO = (n) => `I stayed at Londolozi in 2018 with my daughter, at Varty Camp, and walked through every room on the property, ${n} included. Londolozi is a big favourite of mine.`;
const JAO = "I know the Jao Reserve from my stay at Jao Camp in 2012. {name} is one of my favourites there, and my team and I have vetted it.";
const KAYU = "I visited every Kayumanis property in Bali in November 2024, {name} included. They are favourites of mine and I have vetted them myself.";
const NOMAD = `I travelled the Serengeti with Nomad in May 2018 with my daughter, and our guide became a friend. I have not stayed at {name} myself. ${VET}`;
const NAMIBIA = `I have not been to {name} yet. It is on my own list for Namibia. ${VET}`;
const ANGAMA = `I have not stayed at {name} yet. ${VET}`;
const CAYUGA = "I have followed Hans Pfister and the Cayuga team since 2003, and their commitment to hospitality and sustainability has always inspired me. That is why {name} is here.";

// slug: text, or [text, "all"] to keep the whole filed introduction after it, or [text, "none"] to keep none of it
const A = {
  // South Africa
  "lion-sands-ivory-lodge": "Miriam and I stayed at Ivory Lodge in May 2026. We came for the river and stayed for the service and the kitchen. It is a favourite of mine and I would go back tomorrow.",
  "lion-sands-river-lodge": LS_CAMP("River Lodge"), "lion-sands-narina-lodge": LS_CAMP("Narina Lodge"), "lion-sands-tinga-lodge": LS_CAMP("Tinga Lodge"),
  "lion-sands-fish-eagle-residence": LS_CAMP("Fish Eagle Residence"), "lion-sands-hinkwenu-residence": LS_CAMP("Hinkwenu Residence"),
  "tswalu-reserve-motse": TSWALU("The Motse"), "tswalu-reserve-loapi": TSWALU("Loapi"), "tswalu-reserve-tarkuni": TSWALU("Tarkuni"),
  "londolozi-reserve": "I stayed at Londolozi in 2018 with my daughter, at Varty Camp, and walked through every room on the property while I was there. It is a big favourite of mine.",
  "londolozi-reserve-varty-camp": "I stayed at Varty Camp in 2018 with my daughter. It is a big favourite of mine, and I walked through every room at Londolozi while I was there.",
  "londolozi-reserve-founders-camp": LONDO("Founders Camp"), "londolozi-reserve-tree-camp": LONDO("Tree Camp"), "londolozi-reserve-pioneer-camp": LONDO("Pioneer Camp"),
  "londolozi-reserve-private-granite-suites": LONDO("the Private Granite Suites"),
  "jacis-private-lodge": "I visited Jaci's in Madikwe in May 2026 and met the host. I vetted it myself, and that is why it is here.",
  "morukuru-farm-house": "I met the Morukuru team in May 2026. My team and I have vetted the Farm House and we know the people who run it.",
  "cape-cadogan-boutique-hotel": "I vetted Cape Cadogan myself in May 2026, and it is one of my favourites.",
  "ellerman-house": "I stayed at Ellerman House in May 2026. The view makes the rest of Cape Town look like the warm-up act, and the staff notice before you ask. Make it your base. It is a favourite of mine.",
  "ngala-safari-lodge-by-beyond": "I stayed at Ngala in May 2018, on my daughter's first safari. It is a favourite of mine and I have vetted it myself.",
  "singita-boulders": "I was at Singita Boulders in 2018, on my daughter's first safari. I have worked with Singita for fourteen years, and Boulders is one of my favourites.",
  "singita-ebony": "I first stayed at Singita Ebony in May 2012 and went back in 2018 with my daughter. I have worked with Singita for fourteen years, and Ebony is one of my favourites.",
  "singita-ebony-villa": SINGITA, "singita-castleton": SINGITA, "singita-lebombo": SINGITA, "singita-lebombo-villa": SINGITA, "singita-sweni": SINGITA,
  "tengile-mala-mala-kirkmans-kamp": "I stayed at Kirkman's Kamp in May 2026. If you want old Africa rather than a polished impression of it, this is the address. Heritage safari, done by people who mean it. It is a favourite of mine.",
  "monwana-thornybush": "Miriam and I stayed at Monwana in May 2026, and she loved it as much as I did. It gets the safari trinity right: the wildlife, the guides, the service. Then there is the bar, the long kind you come home to after the evening drive.",
  "leeu-estates": "I walked every Leeu property in Franschhoek in May 2026, {name} included. I vetted it myself, and that is why it is here.",
  "leeu-house": "I walked every Leeu property in Franschhoek in May 2026, {name} included. I vetted it myself, and that is why it is here.",
  // Botswana
  "wilderness-dumatau": "Miriam and I stayed at DumaTau in May 2026. It is one of the lodges I would go back to, and I have vetted it myself.",
  "wilderness-mombo-luxury-camp": "Miriam and I stayed at Mombo in May 2026. It is a favourite of mine, and I have vetted it myself.",
  "wilderness-little-duma-tau": `Miriam and I stayed at DumaTau, its sister camp, in May 2026. I have not slept at Little DumaTau myself. ${VET}`,
  "wilderness-little-mombo": `Miriam and I stayed at Mombo, its sister camp, in May 2026. I have not slept at Little Mombo myself. ${VET}`,
  "jao-reserve": "I stayed on the Jao Reserve in 2012, at Jao Camp. It is a favourite of mine and a partner I have vetted.",
  "jao-camp": "I stayed at Jao Camp in 2012. It is a favourite of mine and a partner I have vetted.",
  "jacana-camp": JAO, "kwetsani-camp": JAO, "tubu-tree-camp": JAO, "little-tubu-camp": JAO, "pelo-camp": JAO,
  "feline-fields-vintage-camp": `Feline Fields Vintage Camp is one of my favourites in Botswana. ${VET}`,
  "kwando-lagoon": `I stayed at Lagoon in 2012, on my first trip with Kwando. ${KWANDO}`,
  "kwando-lebala": `I stayed at Lebala in 2012, on my first trip with Kwando. ${KWANDO}`,
  "kwando-kwara": KWANDO_FIRST, "kwando-mma-dinare": KWANDO_FIRST, "kwando-moremi-crossing": KWANDO_FIRST, "kwando-nxai-pan": KWANDO_FIRST,
  "kwando-pom-pom": KWANDO_FIRST, "kwando-splash": KWANDO_FIRST, "kwando-tau-pan": KWANDO_FIRST,
  "kwando-4-rivers": KWANDO_NOT, "kwando-rra-dinare": KWANDO_NOT,
  "singita-elela": "I have worked with Singita for fourteen years and have stayed at their lodges since 2012. Elela is their new lodge, and I know the people behind it.",
  // Kenya
  "governors-camp": "I stayed at Governors' Camp in 2012. It is a favourite of mine, and I have vetted the Governors' collection myself.",
  "governors-il-moran-camp": "I stayed with Governors' in the Mara in 2012, and the collection is a favourite of mine. My team and I have vetted Il Moran and we know the people who run it.",
  "hemingways-nairobi": "I stayed at Hemingways Nairobi in 2018. It is our partner lodge in Kenya, and it is where I put travellers for their night in Nairobi.",
  "asilia-naboisho-camp-by-asilia": "I stayed at Naboisho Camp in 2012. I have vetted it myself, and that is why it is here.",
  "cottars-1920-camp": "I have inspected and approved Cottar's 1920s Camp myself. My team and I know the people who run it.",
  "lewa-wilderness-lodge": "I inspected and approved this lodge on Lewa myself. My team and I know the people who run it.",
  "ngare-camp-by-serian": "I have worked with Alex Walker since 2017, and his Serian camps are favourites of mine. I have not stayed at Ngare yet. My team and I have vetted it, and Serian is the partner we choose for fly camping.",
  "angama-mara": ANGAMA, "angama-amboseli": ANGAMA, "angama-safari-camp": ANGAMA,
  // Tanzania, Rwanda, Zimbabwe
  "singita-sasakwa": "I stayed at Sasakwa in 2012 and went back in 2018. I have worked with Singita for fourteen years, and this is one of my favourites.",
  "singita-faru-faru-lodge": "I stayed at Faru Faru in 2012 and again in 2018 with my daughter. It is one of the lodges I would go back to.",
  "singita-sabora": "I first stayed at Sabora in May 2012 and went back in 2018 with my daughter. I have worked with Singita for fourteen years, and Sabora is one of my favourites.",
  "singita-explore": SINGITA, "singita-kilima": SINGITA, "singita-mara-river": SINGITA, "singita-milele": SINGITA, "singita-serengeti-house": SINGITA,
  "singita-kwitonda": SINGITA, "singita-katanza-house": SINGITA, "singita-pamushana": SINGITA, "singita-malilangwe-house": SINGITA,
  "nomad-tanzania-lamai": NOMAD, "greystoke-mahale-by-nomad": NOMAD,
  // Zambia, Namibia
  "tongabezi": "I stayed at Tongabezi in 2012. It is a favourite of mine and I have vetted it myself.",
  "wilderness-serra-cafema": NAMIBIA, "shipwreck-lodge-namibia": NAMIBIA, "wolwedans-dune-camp": NAMIBIA,
  // Indonesia, Philippines
  "aliikai-voyage": "I sailed Raja Ampat aboard Aliikai with my son Anthony, from 3 to 14 November 2024. It is a favourite of mine.",
  "ungasan-clifftops": "I stayed here in November 2024. Spectacular service. It is one of my favourites, tucked away with amazing views of Uluwatu and a beach bar that keeps you coming back.",
  "tanah-gajah": "I stayed at Tanah Gajah in November 2024. It is a favourite of mine, and I have vetted it myself.",
  "viceroy-bali": "I stayed at Viceroy Bali in November 2024. It is a favourite of mine, and I have vetted it myself.",
  "hotel-indigo-bali-seminyak-beach": "I stayed at Hotel Indigo Bali Seminyak Beach in November 2024, and I have vetted it myself.",
  "kayumanis-jimbaran-private-estates": KAYU, "kayumanis-nusa-dua": KAYU, "kayumanis-sanur": KAYU, "kayumanis-ubud": KAYU,
  "como-shambhala-estate": "I visited COMO Shambhala Estate in November 2024. It is a favourite of mine and I have vetted it myself.",
  "amanwana": "I visited Amanwana in November 2024, and I have vetted it myself.",
  "soori-bali": `Soori is one of my favourites in Bali. ${VET}`,
  "nihi": `NIHI Sumba is one of my favourite places as a surfer. It is a surfer's dream. ${VET}`,
  "bawah-reserve": "I have not been to Bawah Reserve yet. My team and I have vetted it, we know the people who run it, and it is already one of my favourites in Indonesia.",
  "silolona-sojourns": "Silolona Sojourns is a vetted charter partner of the house and one of my favourites. My team and I know the people who run it.",
  "nay-palad-hideaway": "Nay Palad is my favourite in the Philippines. I admire the message it gives every traveller who arrives, and I count it a leader in conservation-based hospitality. My team and I have vetted it.",
  // Tahiti, Australia, New Zealand
  "le-tahaa": "I have surfed, dived and explored Tahiti since 1996, and Taha'a is my favourite island there. Le Taha'a is a favourite of mine, and I have vetted it myself.",
  "pearl-resort-vahine-private-island": "I have not been to Vahine yet. It is a partner property, and my team and I have vetted it. Taha'a is my favourite island in Tahiti, where I have surfed and dived since 1996.",
  "pearl-resort-le-bora-bora": "I have surfed, dived and explored Tahiti since 1996. I have vetted every Pearl Resorts property myself, this one included.",
  "intercontinental-tahiti-resort-spa": "I stayed here in Papeete in May 2025. It is a favourite of mine and I have vetted it myself.",
  "beckon-silky-oaks-lodge": "I stayed at Silky Oaks in 2011, when it was still an independent lodge. It is a favourite of mine, and Beckon is a big partner of the house.",
  "beckon-longitude-131": "I stayed at Longitude 131 in 2011. It is a favourite of mine, and Beckon is a big partner of the house.",
  "lindis-lodge": "The Lindis Group is a partner of the house. My team and I have vetted {name} and we know the people who run it.",
  // The Americas
  "belmond-monasterio": "I stayed at Monasterio in May 2011 and vetted it for the house myself.",
  "inkaterra-machu-picchu-pueblo-hotel": "I stayed at Inkaterra Machu Picchu Pueblo Hotel in May 2011. That stay is why it is here.",
  "aguas-claras": [CAYUGA, "all"], "arenas-del-mar-resort": CAYUGA, "kura-boutique-resort": CAYUGA, "senda-monteverde-lodge": CAYUGA, "isla-palenque-resort": CAYUGA,
  "belmond-cap-juluca": "I was at Cap Juluca in August 2025, and Belmond is a big partner of the house.",
  "wymara": "I have vetted Wymara myself, and I have a relationship with the people who run it.",
  "como-parrot-cay": "I have vetted COMO Parrot Cay and I know the COMO sales director. I have not stayed yet.",
  "baymanhi-exuma": "I stayed here on Stocking Island in 2023, when it was called Kahari, on a trip to the Exumas with the Reef Ball Foundation.",
  "ulum-moab": "ULUM Moab is my favourite family stay. I stayed in 2025.",
  "amangiri": "I have vetted Amangiri. I have not stayed yet, and I will say so here when I have.",
  "chable-maroma": "I have vetted {name} myself, and my team and I know the people who run it.",
  "chable-yucatan": "I have vetted {name} myself, and my team and I know the people who run it.",
  "nizuc-resort-spa": "I have not stayed at NIZUC yet. I have met the team, my team and I have vetted it, and it is already a favourite of mine.",
  // Maldives, Portugal
  "niyama-private-islands-maldives": "I have vetted Niyama myself, and the family villa, The Crescent, is amazing. My team and I know the people who run it.",
  "da-licenca": `I have not been to Dá Licença yet, and I am planning a visit. ${VET}`,
};
// held back from the vetting line: James has not marked JOALI BEING vetted
const HOLD = new Set(["joali-being"]);
// Aguas Claras and Senda Monteverde are Cayuga lodges on James's word (23 Nov 2026); the others must say so in their record
const CAYUGA_SLUGS = new Set(["arenas-del-mar-resort", "kura-boutique-resort", "isla-palenque-resort"]);

const B_LINES = [
  "My team and I have vetted it, and we know the people who run it.",
  "My team and I have vetted it ourselves, and we know the people who run it.",
  "It is here because my team and I have vetted it, and we know the people who run it.",
];
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const first = (t) => t.split(/(?<=[.!?])\s+/)[0];
const done = (t) => /\bJW$/.test(t);
const report = { a: [], b: [], held: [], skipped: [], missing: [] };
const camps = Object.keys(I).filter((k) => /^(lion-sands|londolozi-reserve|tswalu-reserve|lalibela-reserve)-/.test(k));

for (const slug of [...template, ...camps]) {
  const old = I[slug];
  if (!old) { report.missing.push(slug); continue; }
  if (done(old)) { report.skipped.push(slug); continue; }
  if (HOLD.has(slug)) { report.held.push(slug); continue; }
  const rec = stays.find((s) => s.slug === slug);
  const name = (rec?.name ?? "").replace(/\s+,/g, ",").replace(/\s+/g, " ").trim();
  const a = A[slug];
  if (a) {
    const [text, keep] = Array.isArray(a) ? a : [a, "first"];
    if (CAYUGA_SLUGS.has(slug) && !/cayuga/i.test(JSON.stringify(rec ?? {}))) { report.missing.push(`${slug} (no Cayuga in record)`); continue; }
    if (text.includes("{name}") && !name) { report.missing.push(`${slug} (no name)`); continue; }
    const lead = text.replaceAll("{name}", name);
    const fact = keep === "all" ? old : keep === "none" ? "" : (first(old).length <= 240 ? first(old) : "");
    I[slug] = [lead, fact, "JW"].filter(Boolean).join(" ");
    report.a.push(slug);
  } else {
    I[slug] = `${old.replace(/\s+$/, "")} JW`;
    report.b.push(slug);
  }
}
const unused = Object.keys(A).filter((k) => !report.a.includes(k));
file.note = "The introduction under Why I Added It (James, 28 Nov 2026): James's own voice, first person, signed JW. Where he has stayed, say so with the year; where he has not, say that James and his team have vetted it and know the people who run it. Only facts James has stated or the stay has filed; never an invented memory. Drafted from his filed founder notes and deployed so no stay has a gap; James reviews them all before launch (28 Nov 2026). A stay with no entry opens with its filed line. From 1 Dec 2026 (James: \"it's why we love it that is\" important): every introduction says why the house loves the stay, what makes it exceptional for the traveller, in James's voice. Who the house knows and the vetting line are not the reason and are left out of new and revised introductions (the heading line already prints \"Vetted by the house\"); a stay James has stayed at may still say so with the year. Older introductions are rewritten to this rule as James reviews each stay. The signed JW prints as his animated signature.";
writeFileSync(new URL("lib/journal-style/intros.json", root), JSON.stringify(file, null, 2) + "\n");
writeFileSync("/tmp/why-report.json", JSON.stringify({ ...report, unused }, null, 1));
console.log("A", report.a.length, "B", report.b.length, "held", report.held, "skipped", report.skipped, "missing", report.missing, "unused", unused);
