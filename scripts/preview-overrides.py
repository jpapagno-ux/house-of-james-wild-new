#!/usr/bin/env python3
"""Preview overrides: lets a review branch show Library records that production keeps back.

Reads scripts/data/preview-overrides.json: "destinations_live" (ledger ids shown live), "destination_fields"
(ledger id -> fields to replace, the reviewed copy) and "destination_faqs_prepend" (ledger id -> FAQs placed
ahead of the record's own), and applies them to data/library/destinations.json for this build only. The Library itself is
not changed, so main keeps them held. Remove the entries (and set the records live in the Library)
when James approves the preview. With no file, or an empty list, nothing changes.
"""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
P = ROOT / "scripts/data/preview-overrides.json"
if P.exists():
    o = json.load(open(P))
    ids = set(o.get("destinations_live") or []); fields = o.get("destination_fields") or {}; pre = o.get("destination_faqs_prepend") or {}
    if ids or fields or pre:
        f = ROOT / "data/library/destinations.json"; d = json.load(open(f)); n = m = 0
        for x in d["entities"]:
            lid = x.get("ledger_id")
            if lid in ids and x.get("site_status") != "live":
                x["site_status"] = "live"; n += 1
            if lid in fields: x.update(fields[lid]); m += 1
            if lid in pre:
                have = {q.get("question") for q in pre[lid]}
                x["faq_blocks"] = pre[lid] + [q for q in (x.get("faq_blocks") or []) if q.get("question") not in have]
        json.dump(d, open(f, "w"), ensure_ascii=False)
        print(f"preview overrides: {n} destinations shown live, {m} with reviewed copy, for this build")
