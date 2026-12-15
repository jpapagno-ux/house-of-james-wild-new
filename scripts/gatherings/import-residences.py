#!/usr/bin/env python3
"""Gatherings residences into the house site (James, 9 Dec 2026: "build all for best display using the same style of
current design for gathering layout ... content and offer specific to gatherings and keep pathways").

usage: import-residences.py RESIDENCES.json
RESIDENCES.json is the Wild & Co Gatherings site's own residence data (wildco-gatherings-/wildcogather/lib/sample-*.ts,
James-approved lines, dumped with `npx tsx` from that repository). Writes lib/content/gatherings/residences.json:
one row per house, dashes taken out of the copy (house rule), "[confirm" values dropped, photographs as Cloudinary
addresses (one library for every site), each house tied to its parent stay in the Ledger where one is filed, so the
page takes the stay's Wild Pathway, map pin and Ledger ID. Status: a founder mark only where James's own Gatherings
ledger records an inspection or a return; every other house prints House vetted.
"""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
CLOUD = "https://res.cloudinary.com/jhlnq5h5/image/upload/f_auto,q_auto"
src = json.load(open(sys.argv[1]))
stays = json.load(open(ROOT / "lib/content/stays.json")); stays = stays["stays"] if isinstance(stays, dict) else stays
S = {s["slug"]: s for s in stays}
PARENT = {
 "como-shambhala-estate": "como-shambhala-estate", "como-uma-canggu": "como-uma-canggu", "como-parrot-cay": "como-parrot-cay",
 "the-lindis-ahuriri-valley": "lindis-lodge", "vahine-private-island-tahaa": "pearl-resort-vahine-private-island",
 "galapagos-safari-camp-santa-cruz": "galapagos-safari-camp", "vermejo-ted-turner-reserve": "vermejo-ted-turner-reserve",
 "ladder-ted-turner-reserve": "ladder-ted-turner-reserve", "armendaris-ted-turner-reserve": "armendaris-ted-turner-reserve",
 "sierra-grande-ted-turner-reserve": "sierra-grande-ted-turner-reserve", "fish-eagle-villa-lion-sands": "lion-sands",
 "hinkwenu-villa-lion-sands": "lion-sands", "monwana-villa-thornybush": "monwana-thornybush", "marataba-villa-marakele": "marataba",
 "cape-cadogan-villa-cape-town": "cape-cadogan-boutique-hotel", "pioneer-camp-londolozi": "londolozi-reserve",
 "private-granite-suites-londolozi": "londolozi-reserve", "lekkerwater-de-hoop": "lekkerwater-dehoop",
 "gwegwe-beach-lodge-wild-coast": "gwe-gwe-beach-lodge", "jacis-madikwe-house": "jacis-private-lodge",
 "morukuru-farm-house-madikwe": "morukuru-farm-house", "morukuru-river-house-madikwe": "morukuru-farm-house",
 "leeu-estates-franschhoek": "leeu-estates", "ulum-moab": "ulum-moab", "cottars-bush-villa-maasai-mara": "cottars-1920-camp",
 "lengishu-borana": "lengishu-kenya", "baymahni-exuma": "baymanhi-exuma",
}
# Houses with no stay filed yet: their own country and region.
PLACE = {
 "lone-mountain-ranch": ("montana", "usa-canada", "Montana"), "fort-house-kwandwe": ("south-africa", "africa", "South Africa"),
 "melton-manor-kwandwe": ("south-africa", "africa", "South Africa"), "uplands-homestead-kwandwe": ("south-africa", "africa", "South Africa"),
 "here-somewhere-nowhere-maldives": ("maldives", "asia", "Maldives"), "villa-ardore-tuscany": ("italy", "europe", "Italy"),
 "lewa-house-kenya": ("kenya", "africa", "Kenya"),
}
FOUNDER = {"Founder inspected & approved": "founder_vetted", "Gathering verified": "founder_vetted", "Founder favorite": "founder_returned"}

def undash(t):
    t = re.sub(r"(\d)\s*[–—]\s*(\d)", r"\1 to \2", t)
    t = re.sub(r"\s+[–—]\s+", ", ", t)
    t = re.sub(r"[–—]", ", ", t)
    return t.replace(", ,", ",").replace(",.", ".")
def clean(x):
    if isinstance(x, str): return undash(x.strip())
    if isinstance(x, list): return [clean(v) for v in x if not (isinstance(v, str) and ("[confirm" in v or not v.strip()))]
    if isinstance(x, dict): return {k: clean(v) for k, v in x.items() if not (isinstance(v, str) and "[confirm" in v)}
    return x
img = lambda i: {"url": f"{CLOUD}/{i['publicId']}", "alt": i.get("alt") or ""} if i and i.get("publicId") else None

out = []
for r in src:
    p = S.get(PARENT.get(r["slug"], ""))
    cs, rs, cn = (p["countrySlug"], p["regionSlug"], p["country"]) if p else PLACE.get(r["slug"], (None, None, r.get("country")))
    b = r.get("booking") or {}
    rec = {
        "slug": r["slug"], "entry": r["entryNo"], "name": r["name"], "place": r.get("place"), "country": cn, "countrySlug": cs, "regionSlug": rs,
        "parent": p["slug"] if p else None, "ledgerId": p.get("ledgerId") if p else None,
        "status": FOUNDER.get(r.get("stamp")), "setting": r.get("setting"),
        "sleeps": r.get("sleeps"), "bedrooms": r.get("bedrooms"), "units": r.get("units"),
        "line": r.get("line"), "verdict": r.get("verdict") or [], "bestFor": r.get("bestFor"), "notFor": r.get("notFor"),
        "kids": {"program": r.get("kidsProgram"), "ages": r.get("kidsAges")}, "water": r.get("water"), "seasons": r.get("seasons") or [],
        "bestSeason": (r.get("notes") or {}).get("bestSeason"), "airport": r.get("airport"),
        "coords": {"lat": r["lat"], "lng": r["lng"]} if r.get("lat") and r.get("lng") else (p.get("coords") if p else None),
        "partner": (r.get("partner") or {}).get("name"), "vip": (r.get("vip") or {}).get("collection"),
        "formula": r.get("formula") or [], "fieldNotes": r.get("fieldNotes") or [],
        "rooms": r.get("rooms") or [],
        "experiences": [{"name": e["name"], "category": e.get("category"), "ages": e.get("ages") or [], "seasons": e.get("seasons") or [], "description": e.get("description"), "image": img(e.get("image"))} for e in r.get("experiences") or []],
        "faqs": [{"q": f["question"], "a": f["answer"]} for f in r.get("faqs") or []],
        "images": [x for x in (img(i) for i in r.get("images") or []) if x],
        "booking": {k: b.get(k) for k in ("plan", "wholeHouse", "minStay", "checkIn", "checkOut", "children", "rateBasis", "included", "excluded", "checked")} if b else None,
        "rateFrom": r.get("rateFrom"), "rateUnit": r.get("rateUnit"),
        "film": next(({"provider": v["provider"], "id": v["id"], "title": v.get("title"), "credit": v.get("credit")} for v in r.get("videos") or []), None),
        "credit": r.get("credit"), "seoTitle": r.get("seoTitle"), "metaDescription": r.get("metaDescription"),
    }
    out.append(clean(rec))
# Houses the house filed itself, from the brand's own site (James, 10 Dec 2026: "complete the good life").
extra = json.load(open(ROOT / "scripts/gatherings/added-houses.json"))
out += [x for x in extra if x["slug"] not in {o["slug"] for o in out}]
# AI pictures for setting-only cards with no brand photograph (James, 13 Dec 2026: "go").
for pic in json.load(open(ROOT / "scripts/gatherings/ai-pictures.json")):
    for o in out:
        if o["slug"] == pic["slug"]:
            for e in o["experiences"]:
                if e["name"] == pic["experience"] and not e.get("image"):
                    e["image"] = pic["image"]
# Monwana left the MORE Collection and runs on its own (James, 15 Dec 2026): no MORE or Lion Sands ties on its villa.
PATCH = {"monwana-villa-thornybush": {"partner": "Monwana Game Lodge", "vip": None, "credit": "Photograph courtesy of Monwana Game Lodge"}}
for o in out:
    for k, v in PATCH.get(o["slug"], {}).items():
        o[k] = v
    if o["slug"] == "monwana-villa-thornybush":
        o["fieldNotes"] = [n for n in (o.get("fieldNotes") or []) if "Lion Sands" not in n]
json.dump({"_note": "Generated by scripts/gatherings/import-residences.py from the Wild & Co Gatherings site's residence data (James-approved lines). Edit there, or in the Library once residences are filed, and re-run.", "residences": out},
          open(ROOT / "lib/content/gatherings/residences.json", "w"), indent=1, ensure_ascii=False)
print(len(out), "residences;", sum(1 for x in out if x["parent"]), "tied to a stay;", sum(1 for x in out if x["images"]), "with their own photographs")
