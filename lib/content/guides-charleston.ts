import type { Guide } from "./guides";

// Charleston place guide (James, 6 Dec 2026: "let's write the guide and include places to dine visit and enjoy
// Charleston with a few hidden secrets along the way"). The first Around the Corner place (JW-ATC-001 Addendum A).
// Every recommendation, walking time and secret comes from the three Charming Inns' own Charleston guides
// (fultonlaneinn.com, kingscourtyardinn.com, johnrutledgehouseinn.com: 15-minute walk, dining, history and hidden
// places, outdoors, romantic and seasonal guides, read 6 Dec 2026). No outbound links: restaurants, museums and the
// inns are named, never linked; sources are kept as data. James has not yet stayed at the inns; the page says so.

type Month = "best" | "good" | "wet";
const M = (s: string) => s.split("").map((c) => (c === "B" ? "best" : c === "g" ? "good" : "wet")) as Month[];
const CLD = "https://res.cloudinary.com/jhlnq5h5/image/upload";
const img = (id: string) => `${CLD}/c_limit,w_2400/q_auto/f_auto/${id}`;
const INNS = {
  fulton: "https://fultonlaneinn.com/",
  kings: "https://kingscourtyardinn.com/",
  rutledge: "https://johnrutledgehouseinn.com/",
};

export const CHARLESTON_GUIDES: Record<string, Guide> = {
  charleston: {
    slug: "charleston", region: "usa-canada", country: "south-carolina", parent: "south-carolina", name: "Charleston",
    path: "/destinations/usa-canada/south-carolina/charleston",
    theme: "stays",
    stays: ["john-rutledge-house-inn", "kings-courtyard-inn", "fulton-lane-inn"],
    proofEyebrow: "Filed by the house · inns not yet founder-visited",
    seo: {
      title: "Charleston, SC Guide: Where to Stay, Eat and Walk, Plus a Few Secrets",
      description: "Charleston's historic district on foot: three family-owned inns on King Street and Broad Street, where to eat from oysters to Lowcountry tasting menus, the houses, steeples and waterfront to see, and the hidden alleys, gardens and stories most visitors walk past.",
      keywords: ["Charleston SC travel guide", "where to stay in Charleston historic district", "best inns in Charleston SC", "best restaurants in Charleston SC", "things to do in Charleston SC", "hidden places in Charleston", "Charleston alleys", "Gateway Walk Charleston", "Charleston she-crab soup history", "romantic weekend in Charleston", "best time to visit Charleston"],
    },
    eyebrow: "Destinations · USA & Canada · South Carolina",
    h1: "Charleston",
    tagline: "South Carolina's historic district, walked from a small inn: steeples, courtyards, oysters and a few secrets",
    slides: [
      { url: img("jwco/stays/john-rutledge-house-inn/hero"), alt: "The 1763 John Rutledge House and its ironwork balconies on Broad Street, Charleston", credit: "Photograph courtesy of John Rutledge House Inn" },
      { url: img("jwco/stays/kings-courtyard-inn/hero"), alt: "An ivy-covered courtyard off King Street at Kings Courtyard Inn, Charleston", credit: "Photograph courtesy of Kings Courtyard Inn" },
      { url: img("jwco/stays/fulton-lane-inn/g3"), alt: "A planted brick lane just off King Street, Charleston", credit: "Photograph courtesy of Fulton Lane Inn" },
    ],
    answer: "Charleston, South Carolina, is one of the most walkable historic cities in America. From an inn on King Street or Broad Street, the Gibbes Museum of Art, the Charleston City Market, Rainbow Row, Waterfront Park and the Battery are all within about fifteen minutes on foot. Fly into Charleston International Airport (CHS), which has nonstop flights from dozens of US cities and the UK. Spring and fall are the most comfortable months for walking; summer is warm and humid, and winter is mild and quiet. Three or four nights is right. The house has selected three family-owned Charming Inns in the historic district: John Rutledge House Inn, Kings Courtyard Inn and Fulton Lane Inn.",
    facts: [
      ["Where", "South Carolina's Lowcountry coast, on a peninsula between the Ashley and Cooper rivers"],
      ["Fly into", "Charleston International (CHS): nonstop from dozens of US cities and the UK; connections via Atlanta and Charlotte"],
      ["Best time", "Spring and fall for walking; winter for quiet; summer for early mornings and the beaches"],
      ["How long", "Three or four nights"],
      ["Getting around", "On foot. The historic district, the waterfront and the Battery are within about fifteen minutes of the inns"],
      ["Stay", "Three family-owned inns in the historic district, on King Street and Broad Street"],
      ["Collection", "Around the Corner: historic American cities, close to home"],
    ],
    proof: "James hasn't slept at the three Charleston inns yet, and the page says so. The house selected them for what their own pages show, and every recommendation here comes from the people who run them and live in the city.",
    months: [
      { area: "Charleston", note: "Spring and fall most comfortable · summer warm and humid with afternoon storms · winter mild", months: M("ggBBBgwwBBBg") },
    ],
    airports: [
      ["Charleston International (CHS)", "Daily nonstop flights to dozens of US cities and the UK, with connections through Atlanta and Charlotte; a short drive to the historic district"],
    ],
    transfers: [
      ["CHS → the historic district", "A short drive by car or taxi; the house arranges a driver on request"],
      ["The inns → everything", "On foot. Leave the car behind; Fulton Lane Inn offers off-street parking for a fee if you drive in"],
    ],
    highlights: [
      { title: "South of Broad and the Battery", line: "The walk", body: "From Broad Street, wander south through the residential streets toward the Battery and White Point Garden. Iron gates open onto private gardens, steeples rise over the rooftops, and the harbor waits at the end. Go early, or at dusk when the gas lanterns are lit." },
      { title: "Rainbow Row and Waterfront Park", line: "The postcard", body: "The pastel houses of Rainbow Row on East Bay Street, then the harbor: lawns, gardens, the Pineapple Fountain and a pier of wooden swings. About ten to fourteen minutes from any of the three inns." },
      { title: "The Holy City's steeples", line: "Look up", body: "St. Michael's Church, from the 1750s, stands at the Four Corners of Law on Broad Street, steps from John Rutledge House Inn. St. Philip's rises over Church Street, and the Gothic Revival French Huguenot Church is nearby." },
      { title: "Historic houses", line: "Choose one, and go slowly", body: "The Nathaniel Russell House and its three-storey cantilevered staircase; the Heyward-Washington House, where George Washington stayed; the Edmondston-Alston House on the Battery. The Aiken-Rhett House is kept as found, including the rooms where enslaved people lived and worked." },
      { title: "The Old Slave Mart Museum", line: "The history that matters", body: "Built in 1859 on Chalmers Street, the last surviving slave auction gallery in South Carolina. A solemn, essential hour, about ten minutes on foot from King Street." },
      { title: "The Gibbes Museum of Art", line: "Southern art", body: "Southern art and culture in a Beaux Arts building on Meeting Street, four to six minutes from the inns. Pair it with the galleries of the French Quarter on Queen, Church and Broad streets." },
      { title: "The gardens up the Ashley", line: "An afternoon out", body: "Magnolia Plantation and Gardens, a romantic landscape of paths, bridges and old trees, and Middleton Place, with America's oldest landscaped gardens above the river. Both carry histories that are part of the visit." },
      { title: "The beaches", line: "When the ocean calls", body: "Sullivan's Island for a quiet, residential shore; Folly Beach for surf and a laid-back town; Isle of Palms for seven miles of wide beach. On Johns Island, the Angel Oak is a live oak some 300 to 400 years old." },
    ],
    firstTime: {
      eyebrow: "A few secrets along the way", nav: "Secrets",
      title: "What Most Visitors Walk Past",
      intro: "Charleston keeps its best corners behind gates and down passages barely wider than a doorway. These are the ones the innkeepers point their own guests toward.",
      points: [
        ["The alleys", "Philadelphia Alley runs one block between Church and State streets. Stoll's Alley narrows to a few feet, with wrought-iron gates and greenery along the way, and Longitude Lane and Bedon's Alley wind through some of the oldest streets in the city. Turn down one when you find it."],
        ["The Gateway Walk", "A path laid out by the Garden Club of Charleston in 1930, partly designed by the landscape architect Loutrel Briggs, through churchyards and gardens in the heart of downtown. Iron gates open onto shaded corners; you are still in the city, and it disappears."],
        ["She-crab soup began on Broad Street", "Charleston's signature soup was first made at 116 Broad Street, now John Rutledge House Inn. In the early 1900s William Deas, butler to Mayor Robert Goodwyn Rhett, enriched a crab soup with the roe of female blue crabs for President William Howard Taft."],
        ["Hutson Alley", "A narrow pedestrian passage just off King Street, with restaurants and places to gather tucked into old brick. An easy detour on the way to dinner."],
        ["A courtyard behind the pub", "Blind Tiger Pub on Broad Street has a tucked-away courtyard that most people never find from the street. Kudu Coffee, just off King Street on Vanderhorst Street, has a shaded one of its own."],
        ["Two adjectives", "At The Gin Joint on East Bay Street, order the Bartender's Choice: give two adjectives and the bar builds a cocktail around them."],
        ["Wine until 2 a.m.", "Bin 152 on King Street, a French Quarter wine and cheese bar, pours more than 30 wines by the glass and stays open every night until 2 a.m., three minutes from Kings Courtyard Inn."],
        ["Coffee with a purpose", "Bitty & Beau's on Church Street exists to employ people with intellectual and developmental disabilities. Start a morning there."],
        ["The Old City Jail", "A striking building on Magazine Street that once held pirates and Civil War prisoners, now open on guided visits, about seven minutes from King Street."],
      ],
    },
    suits: [
      { who: "History", line: "Sleep in the 1763 home of a signer of the Constitution, a few steps from St. Michael's Church.", href: "/stays/john-rutledge-house-inn", label: "John Rutledge House Inn" },
      { who: "Families, friends and dogs", line: "Three courtyards on King Street, Two Bedroom Suites, and the dog is welcome.", href: "/stays/kings-courtyard-inn", label: "Kings Courtyard Inn" },
      { who: "A romantic weekend", line: "A quiet lane off King Street, breakfast to the room, and a Cathedral Suite.", href: "/stays/fulton-lane-inn", label: "Fulton Lane Inn" },
      { who: "Food lovers", line: "Oysters at lunch, a Lowcountry tasting menu at dinner, and all of it on foot." },
    ],
    howTo: {
      title: "Where to Eat and Drink",
      intro: "Charleston is a city made for eating well, and nearly all of it is within walking distance of the inns. These are the places the innkeepers send their own guests.",
      options: [
        { name: "Breakfast and coffee", body: "Millers All Day on King Street, with its antique corn mill in the window; Sorelle Mercato on Broad Street for Italian coffee and pastries; Harken Café, tucked into the French Quarter on Queen Street; Babas on Wentworth, a European-style café." },
        { name: "Oysters and seafood", body: "167 Raw on King Street, one minute from Fulton Lane Inn, and worth the line; The Ordinary, an oyster hall in a former bank on Upper King; Amen Street, steps from the City Market; Hank's on Hayne Street; Darling Oyster Bar on King Street." },
        { name: "Lowcountry classics", body: "Magnolias and Slightly North of Broad (S.N.O.B.) on East Bay Street; Husk, in a historic house on Queen Street; 82 Queen and its courtyard, known for she-crab soup; FIG on Meeting Street; The Establishment on Broad Street; High Cotton, with live jazz." },
        { name: "A special night", body: "Circa 1886, in the original carriage house of sister inn Wentworth Mansion, with seasonal Lowcountry tasting menus from Chef Marc Collins; Peninsula Grill on North Market Street; Halls Chophouse on King Street." },
        { name: "Cocktails and wine", body: "The Gin Joint on East Bay; The Cocktail Club and its rooftop terrace on Upper King; Seahorse, a small supper club on Coming Street; Felix Cocktails et Cuisine; Bin 152 for wine and cheese late." },
        { name: "Plan it with James", body: "Tell the house which inn, when, and what you want to eat, and it will hold the tables and set the days.", href: "/plan?place=Charleston", label: "Plan Charleston with James" },
      ],
    },
    onwardEyebrow: "Continue through South Carolina",
    onward: [
      { name: "South Carolina", href: "/destinations/usa-canada/south-carolina", line: "Every South Carolina stay in the Ledger" },
      { name: "Around the Corner: three historic inns", href: "/journal/charleston-historic-inns-around-the-corner", line: "The field note on the three Charleston inns" },
    ],
    voyageWaters: [],
    faqs: [
      { q: "Where should I stay in Charleston's historic district?", a: "The house has selected three family-owned Charming Inns: John Rutledge House Inn on Broad Street, the 1763 home of a signer of the Constitution; Kings Courtyard Inn, an 1853 King Street landmark built around three courtyards; and Fulton Lane Inn, on a quiet lane just off King Street." },
      { q: "When is the best time to visit Charleston, SC?", a: "Spring and fall are the most comfortable months for walking the historic district and dining outdoors. Summer is warm and humid with afternoon storms, best for early mornings and the beaches. Winter is mild and quieter, with daytime highs usually in the mid-50s to low-60s °F." },
      { q: "How many days do you need in Charleston?", a: "Three or four nights. That leaves time for the historic district on foot, a historic house or two, an afternoon at the gardens or the beach, and a different restaurant every night without rushing." },
      { q: "Is Charleston walkable?", a: "Yes. From the inns on King Street and Broad Street, the Gibbes Museum of Art, the City Market, Rainbow Row, Waterfront Park and the Battery are all within about fifteen minutes on foot." },
      { q: "What are some hidden places in Charleston?", a: "Philadelphia Alley, Stoll's Alley, Longitude Lane and Bedon's Alley; the Gateway Walk through churchyards and gardens, laid out in 1930; Hutson Alley off King Street; and the courtyard behind Blind Tiger Pub on Broad Street." },
      { q: "Where did she-crab soup come from?", a: "From 116 Broad Street, now John Rutledge House Inn. In the early 1900s William Deas, butler to Mayor Robert Goodwyn Rhett, created it for President William Howard Taft by adding the roe of female blue crabs to a traditional crab soup." },
      { q: "What are the best restaurants in Charleston for a special night?", a: "Circa 1886 at Wentworth Mansion for a seasonal Lowcountry tasting menu, Peninsula Grill, Husk, FIG and Magnolias are among the restaurants the inns recommend most. For oysters, 167 Raw and The Ordinary." },
      { q: "How do you get to Charleston?", a: "Fly into Charleston International Airport (CHS), which has daily nonstop flights to dozens of US cities and the UK, with connections through Atlanta and Charlotte. The historic district is a short drive from the airport." },
      { q: "Which Charleston beaches are closest to downtown?", a: "Sullivan's Island for a quiet beach, Folly Beach for surf and a lively small town, and Isle of Palms for seven miles of wide beach with restaurants and shops near Front Beach. All are within driving distance of downtown." },
    ],
    geo: { lat: 32.7797621, lng: -79.9328039 },
    sources: [
      { title: "Fulton Lane Inn: Charleston within a 15-minute walk; food and drink; history and hidden places; parks, beaches and outdoors; getting here", url: INNS.fulton },
      { title: "Kings Courtyard Inn: 15 minutes from your door; food and drink; historic homes and churches", url: INNS.kings },
      { title: "John Rutledge House Inn: 15 minutes from your door; a food lover's guide; romantic Charleston; seasonal guides", url: INNS.rutledge },
      { title: "John Rutledge House Inn in the Ledger", url: "/stays/john-rutledge-house-inn" },
      { title: "Kings Courtyard Inn in the Ledger", url: "/stays/kings-courtyard-inn" },
      { title: "Fulton Lane Inn in the Ledger", url: "/stays/fulton-lane-inn" },
    ],
  },
};
