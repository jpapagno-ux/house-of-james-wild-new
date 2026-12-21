import type { Guide } from "./guides";

// Machu Picchu place guide (James, 24 Nov 2026: "we should offer this for a big Machu Picchu section and a small guide
// what to expect"; 21 Dec 2026: "Build it"). The trains, what to expect, and the stays the house has in Cusco, the
// Sacred Valley and Machu Picchu Pueblo. Train facts come from PeruRail's own pages and Belmond's Hiram Bingham pages
// (read 20 and 21 Dec 2026); the citadel from UNESCO; seasons and altitude from Peru's tourism board (peru.travel).
// No fares are printed: neither railway prints a fixed fare, so fares are on request through the house. No outbound
// links: the trains and hotels are named, never linked; sources are kept as data. James stayed at Monasterio and at
// Inkaterra Machu Picchu Pueblo Hotel in May 2011 (his words, 24 Nov 2026). Timings are the railways' own and approximate.

type Month = "best" | "good" | "wet";
const M = (s: string) => s.split("").map((c) => (c === "B" ? "best" : c === "g" ? "good" : "wet")) as Month[];
const CLD = "https://res.cloudinary.com/jhlnq5h5/image/upload";
const img = (id: string) => `${CLD}/c_limit,w_2560/q_auto:good/f_jpg/${id}`;
const SRC = {
  perurail: "https://www.perurail.com/",
  hiram: "https://www.belmond.com/en/trains/south-america/peru/hiram-bingham",
  monasterio: "https://www.belmond.com/en/hotels/south-america/peru/monasterio-cusco",
  unesco: "https://whc.unesco.org/en/list/274/",
  peru: "https://www.peru.travel/",
};

export const PERU_GUIDES: Record<string, Guide> = {
  "machu-picchu": {
    slug: "machu-picchu", region: "south-america", country: "peru", parent: "peru", name: "Machu Picchu",
    path: "/destinations/south-america/peru/machu-picchu",
    theme: "stays",
    stays: [
      "belmond-monasterio", "inkaterra-la-casona", "inkaterra-hacienda-urubamba", "explora-sacred-valley",
      "inkaterra-machu-picchu-pueblo-hotel", "el-mapi-byinkaterra",
    ],
    proofEyebrow: "Vetted in person · the founder's testimony",
    seo: {
      title: "Machu Picchu Guide: The Trains, What to Expect and Where to Stay",
      description: "How to reach Machu Picchu from Cusco and the Sacred Valley: the Hiram Bingham, Vistadome Observatory, Vistadome and Expedition trains compared, tickets and altitude explained, the best months, and the hotels the house has vetted in Cusco, the valley and Machu Picchu Pueblo.",
      keywords: ["Machu Picchu travel guide", "train to Machu Picchu", "Hiram Bingham train", "PeruRail Vistadome Observatory", "Cusco to Machu Picchu train", "Ollantaytambo to Machu Picchu", "best time to visit Machu Picchu", "Machu Picchu tickets and circuits", "Machu Picchu altitude", "where to stay near Machu Picchu", "luxury hotels Cusco", "Sacred Valley hotels"],
    },
    eyebrow: "Destinations · South America · Peru",
    h1: "Machu Picchu",
    tagline: "The Inca citadel above the Urubamba, reached by train from Cusco and the Sacred Valley",
    slides: [
      { url: img("GettyImages-642318296"), alt: "Machu Picchu under dramatic storm light, Peru" },
      { url: img("GettyImages-520467166"), alt: "A llama grazing on the terraces above the ruins of Machu Picchu, Peru" },
      { url: img("GettyImages-1410796651"), alt: "A couple in ponchos looking out over the ruins of Machu Picchu, Peru" },
      { url: img("jwco/stays/peru/belmond-monasterio/hero"), alt: "The stone arcades of the cloister at Monasterio with the rooftops of Cusco behind", credit: "Photograph courtesy of Belmond" },
    ],
    answer: "Machu Picchu is a fifteenth century Inca citadel at 2,430 metres on the eastern slopes of the Andes, a UNESCO World Heritage Site since 1983. There is no road to it. You fly from Lima to Cusco in about 90 minutes, then take a train to Machu Picchu Pueblo, about three and a half hours from Poroy station outside Cusco or about an hour and a half from Ollantaytambo in the Sacred Valley, and a bus climbs the last 20 minutes to the entrance. Four trains make the journey, from the Expedition to the Hiram Bingham, A Belmond Train. The dry season, April to October, is the best time. Entrance tickets are sold separately from the train, for a set date, circuit and entry time, and the house arranges both. Allow five or six nights for Cusco, the Sacred Valley and the citadel together.",
    facts: [
      ["Where", "Cusco region, Peru, on the eastern slopes of the Andes above the Urubamba River"],
      ["Protected", "Historic Sanctuary of Machu Picchu · UNESCO World Heritage Site since 1983, for culture and nature"],
      ["Altitude", "The citadel is at 2,430 metres; Cusco is higher, above 3,300 metres"],
      ["Best time", "April to October, the dry season; November to March is the rainy season"],
      ["Fly into", "Cusco (CUZ), about 90 minutes from Lima"],
      ["The last leg", "By train to Machu Picchu Pueblo, then 20 minutes by bus to the entrance"],
      ["Tickets", "Sold for a set date, circuit and entry time; not included in any train fare"],
      ["How long", "Five or six nights across Cusco, the Sacred Valley and the citadel"],
    ],
    proof: "James stayed at Monasterio in Cusco and at Inkaterra Machu Picchu Pueblo Hotel in May 2011. Both are in the Ledger because he has slept in them.",
    months: [
      { area: "Cusco and Machu Picchu", note: "Dry April to October, about 20°C by day and 10°C at night · rain November to March · mist or a shower in any month", months: M("wwwBBBBBBBww") },
    ],
    airports: [
      ["Cusco (CUZ)", "Alejandro Velasco Astete Airport, about 90 minutes by air from Lima and a 20 minute drive from the centre of Cusco"],
      ["Lima (LIM)", "Peru's international gateway and the connection for Cusco"],
    ],
    transfers: [
      ["Lima → Cusco", "About 90 minutes by air"],
      ["Cusco → Poroy station", "About 40 minutes by road from the centre of Cusco"],
      ["Poroy → Machu Picchu Pueblo", "About three and a half hours by train"],
      ["Ollantaytambo → Machu Picchu Pueblo", "About an hour and a half to two hours by train"],
      ["Machu Picchu Pueblo → the citadel", "About 20 minutes by bus to the entrance, or about two hours on foot"],
    ],
    highlights: [
      { title: "The citadel", line: "Fifteenth century, 2,430 metres", body: "The Incas built Machu Picchu in the fifteenth century and left it after the Spanish conquest in the sixteenth. It was made known to the outside world in 1911. It stands where the high Andes meet the upper Amazon basin, which is why the stonework rises out of cloud forest." },
      { title: "Huayna Picchu", line: "The peak behind the postcard", body: "The mountain that stands over the citadel in every photograph reaches 2,720 metres. Only 200 people a day may climb it, on Circuit 4, and the place is booked with the entrance ticket. Tell the house early if you want it." },
      { title: "The train", line: "The journey is part of it", body: "The railway follows the Urubamba River down from the Sacred Valley into the cloud forest. On a clear day the glaciers of Salcantay, Chicon and Veronica show from the carriage windows, and the daytime services from Cusco pause at Huaypo Lagoon when weather allows." },
      { title: "Cusco", line: "The Inca capital", body: "The Incas called Cusco the navel of the world. Qorikancha and the palace of Pachacutec are in the city, and the fortress of Sacsayhuaman stands nearby. Give it two nights before the citadel, not a single afternoon." },
      { title: "The Sacred Valley", line: "Between Cusco and the citadel", body: "The valley of the Urubamba lies between Cusco and Machu Picchu, with Ollantaytambo and its station at the lower end. Staying here shortens the train to about an hour and a half and puts markets, farms and quiet trails on the doorstep." },
      { title: "Machu Picchu Pueblo", line: "The night before", body: "The village at the foot of the mountain, once called Aguas Calientes, is where every train ends. Sleeping here means the first buses of the morning and a second, slower look at the citadel if you want one." },
      { title: "Inti Raymi", line: "Cusco in festival", body: "Inti Raymi, Cusco's festival of the sun, is among the city celebrations that Monasterio, the house's hotel in a 1595 monastery, marks with its guests." },
    ],
    firstTime: {
      eyebrow: "What to expect", nav: "Expect",
      title: "Before You Go Up",
      intro: "Machu Picchu rewards a little planning. These are the things first-time visitors most often wish they had known, each one taken from the railways, UNESCO or Peru's tourism board.",
      points: [
        ["Altitude comes first", "Cusco stands above 3,300 metres, and the citadel is lower, at 2,430. Peru's tourism board advises giving yourself time to acclimatise before anything demanding, so plan a gentle first day."],
        ["There is no road", "Every visitor arrives by train at Machu Picchu Pueblo, or on foot along the Inca Trail. From the village a bus climbs to the entrance in about 20 minutes; walking up takes about two hours."],
        ["Your ticket has a time on it", "Entrance tickets are sold for a specific date, circuit and entry time. They are personal and cannot be passed to someone else, and no train fare includes them. The house books them with your train."],
        ["Bring your passport", "The railway asks every traveller for valid official identification on the day of travel, in the name on the ticket."],
        ["Know your station", "Trains leave from Wanchaq, San Pedro or Poroy in Cusco, or from Ollantaytambo in the Sacred Valley, depending on the service and the season. Your station is confirmed when the train is booked."],
        ["From Cusco it may be bus then train", "Many services from Cusco run as a coach to the valley followed by the train, about four hours in all. From Ollantaytambo it is the train alone."],
        ["Travel light on the train", "Carry-on luggage rides with you at no extra cost. Pack a small bag for the night in the village, and ask the house about the rest."],
        ["Pack for sun and rain", "April to October is dry, with warm days and cold nights. November to March brings rain, and mist or a shower can come in any month. A light waterproof and layers cover all of it."],
        ["Give it a full day, or a night", "Allow at least one full day. Many travellers sleep a night in Machu Picchu Pueblo and go up early."],
      ],
    },
    suits: [
      { who: "Cusco, in a monastery", line: "A 1595 monastery on Inca foundations, with a gilded chapel and a 300 year old cedar in the courtyard.", href: "/stays/belmond-monasterio", label: "Monasterio, A Belmond Hotel" },
      { who: "Cusco, in a manor house", line: "A restored colonial manor on the same square.", href: "/stays/inkaterra-la-casona", label: "Inkaterra La Casona" },
      { who: "The Sacred Valley, on a hacienda", line: "An Andean hacienda in the valley between Cusco and Machu Picchu.", href: "/stays/inkaterra-hacienda-urubamba", label: "Inkaterra Hacienda Urubamba" },
      { who: "The Sacred Valley, on foot", line: "Guided explorations through the valley and up to the citadel.", href: "/stays/explora-sacred-valley", label: "Explora Sacred Valley" },
      { who: "At the foot of the citadel", line: "A hotel in a living cloud forest beside Machu Picchu Pueblo, where James stayed in 2011.", href: "/stays/inkaterra-machu-picchu-pueblo-hotel", label: "Inkaterra Machu Picchu Pueblo Hotel" },
      { who: "A simple base in the village", line: "A contemporary hotel in Machu Picchu Pueblo for an early start.", href: "/stays/el-mapi-byinkaterra", label: "El MaPi by Inkaterra" },
    ],
    howTo: {
      title: "The Trains to Machu Picchu",
      intro: "Four trains run to Machu Picchu Pueblo. They share the same track and the same river; what changes is the carriage, the table and how the day is hosted. Fares are on request, and the house books the train with your entrance ticket.",
      options: [
        { name: "Hiram Bingham, A Belmond Train", body: "The grand way up. 84 seats, an observatory carriage, a bar car with live music, and Peruvian fine dining with wines. It leaves Poroy station at about 9am and reaches Machu Picchu Pueblo around 12.25pm, with brunch on board, a guided visit to the citadel and tea at Sanctuary Lodge before dinner on the way back; the return leaves about 5.50pm. It also boards at Pachar in the Sacred Valley, and in season from the private station at Rio Sagrado." },
        { name: "Vistadome Observatory", body: "PeruRail's most open train. An observatory carriage with an open-air balcony, a panoramic carriage, and a bar car with Andean music and dance. Snacks made with Andean ingredients and drinks are served. About an hour and a half from Ollantaytambo." },
        { name: "Vistadome", body: "Panoramic windows in the roof and along the sides, snacks made with local ingredients, and an audio guide to the valley. On the way back from Machu Picchu there is live music and traditional dance. About an hour and a half to two hours from Ollantaytambo." },
        { name: "Expedition", body: "The straightforward train. Panoramic windows, large seats and Inca-inspired interiors, with snacks and drinks to buy on board. About an hour and a half to two hours from Ollantaytambo." },
        { name: "Onward by rail", body: "The railway does not stop at Machu Picchu. PeruRail's Titicaca train crosses the high plain from Cusco to Puno on Lake Titicaca in a full day, with breakfast, lunch and live music, and the Andean Explorer, A Belmond Train, runs longer journeys across the Andes." },
        { name: "Plan it with James", body: "Tell the house your dates and where you would like to sleep, and it will set the train, the entrance tickets and the hotels as one journey.", href: "/plan?place=Machu%20Picchu", label: "Plan Machu Picchu with James" },
      ],
    },
    onwardEyebrow: "Continue through Peru",
    onward: [
      { name: "Peru", href: "/destinations/south-america/peru", line: "Every Peru stay in the Ledger, from Cusco to the Amazon and the northern coast" },
    ],
    voyageWaters: [],
    faqs: [
      { q: "How do you get to Machu Picchu?", a: "Fly from Lima to Cusco, about 90 minutes, then take a train to Machu Picchu Pueblo: about three and a half hours from Poroy station near Cusco, or about an hour and a half from Ollantaytambo in the Sacred Valley. A bus climbs from the village to the entrance in about 20 minutes. There is no road to Machu Picchu." },
      { q: "Which train is best for Machu Picchu?", a: "It depends on how you want the day to feel. The Hiram Bingham, A Belmond Train, has 84 seats, fine dining, live music and an observatory carriage. PeruRail's Vistadome Observatory has an open-air balcony and a bar car; the Vistadome has panoramic roof and side windows; the Expedition is the simplest. All four arrive at Machu Picchu Pueblo." },
      { q: "How long is the train from Cusco to Machu Picchu?", a: "About three and a half hours from Poroy station, outside Cusco. Many services from Cusco run as a coach followed by the train, about four hours in all. From Ollantaytambo the train takes about an hour and a half to two hours." },
      { q: "When is the best time to visit Machu Picchu?", a: "April to October, the dry season in the Cusco region, with days of about 20°C and nights of about 10°C. November to March is the rainy season, with fewer visitors; mist or showers can come in any month." },
      { q: "Do I need a ticket for Machu Picchu, and is it included with the train?", a: "Yes, and no. Entrance tickets are sold separately from every train, for a specific date, circuit and entry time, and they are personal and non-transferable. The house books them together with your train." },
      { q: "How high is Machu Picchu, and will I feel the altitude?", a: "The citadel stands at 2,430 metres. Cusco is higher, above 3,300 metres, so most travellers feel the altitude there first. Peru's tourism board advises allowing time to acclimatise before anything demanding." },
      { q: "Can I climb Huayna Picchu?", a: "Yes, with a place booked in advance. Huayna Picchu admits 200 people a day on Circuit 4, and the place is bought together with the Machu Picchu entrance ticket." },
      { q: "Where should I stay for Machu Picchu?", a: "In Cusco, Monasterio, A Belmond Hotel, or Inkaterra La Casona. In the Sacred Valley, Inkaterra Hacienda Urubamba or Explora Sacred Valley. At the foot of the citadel, Inkaterra Machu Picchu Pueblo Hotel or El MaPi by Inkaterra. Many travellers sleep in two of the three." },
      { q: "How many days do you need for Machu Picchu?", a: "Allow at least one full day for the citadel itself, and many travellers spend a night in Machu Picchu Pueblo. With Cusco and the Sacred Valley, five or six nights is right." },
      { q: "What should I bring on the train to Machu Picchu?", a: "Your passport, which the railway asks to see on the day of travel, your entrance ticket, a light waterproof and layers. Carry-on luggage travels with you at no extra cost." },
    ],
    geo: { lat: -13.1631, lng: -72.545 },
    sources: [
      { title: "PeruRail: Expedition, Vistadome, Vistadome Observatory and Titicaca trains; Machu Picchu, stations, tickets and the bus to the citadel", url: SRC.perurail },
      { title: "Belmond: Hiram Bingham, A Belmond Train, journeys and timings", url: SRC.hiram },
      { title: "Belmond: Monasterio, Cusco (airport, Poroy station and flight times)", url: SRC.monasterio },
      { title: "UNESCO World Heritage: Historic Sanctuary of Machu Picchu", url: SRC.unesco },
      { title: "Peru's tourism board (peru.travel): seasons, altitude, Huayna Picchu and Cusco", url: SRC.peru },
      { title: "Monasterio, A Belmond Hotel, Cusco in the Ledger", url: "/stays/belmond-monasterio" },
      { title: "Inkaterra Machu Picchu Pueblo Hotel in the Ledger", url: "/stays/inkaterra-machu-picchu-pueblo-hotel" },
    ],
  },
};
