// andBeyond: read the public lodge pages on andbeyond.com (the lodge page and its Accommodation,
// Experiences and Gallery pages) and write what they show, in page order, to
// scripts/data/andbeyond/raw.json: headings, paragraphs and photographs (address and description).
// Source rule (James, 31 Oct 2026): a property's facts and photographs come only from its own brand site.
// The pages to read are listed in scripts/data/andbeyond/pages.json. Nothing here is printed as a link.
import { readFileSync, writeFileSync } from "node:fs";

const DIR = "scripts/data/andbeyond";
const pages = JSON.parse(readFileSync(`${DIR}/pages.json`, "utf8"));
const SUB = ["", "about/", "accommodation/", "experiences/", "gallery/"];

const get = async (url) => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { accept: "text/html", "user-agent": "Mozilla/5.0 (James Wild & Co partner sync)" } }).catch(() => null);
    if (r?.ok) return r.text();
    if (r && r.status === 404) return null;
    await new Promise((s) => setTimeout(s, 2000 * (i + 1)));
  }
  return null;
};

const clean = (s) =>
  s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&#8217;|&rsquo;/g, "'").replace(/&#8211;|&ndash;/g, "-")
    .replace(/&#038;/g, "&").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, "i")) || [])[1] || "";
// One address per photograph: drop the size and format steps Cloudinary adds between /upload/ and the version.
const base = (u) => u.replace(/\/upload\/(?:[^/]+\/)*?(v\d+\/)/, "/upload/$1").split("?")[0];

const read = (html) => {
  const main = (html.match(/<main[\s\S]*<\/main>/i) || [html])[0].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, "");
  const out = [];
  const re = /<(h[1-5])\b[^>]*>([\s\S]*?)<\/\1>|<p\b[^>]*>([\s\S]*?)<\/p>|<img\b[^>]*>|<source\b[^>]*>|<a\b[^>]*href=["']([^"']+\.(?:mp4|pdf)[^"']*)["']|\s:[a-z-]+='([\[{][^']*)'/gi;
  let m;
  while ((m = re.exec(main))) {
    if (m[1]) { const t = clean(m[2]); if (t) out.push({ t: m[1].toLowerCase(), text: t }); continue; }
    if (m[3] !== undefined) { const t = clean(m[3]); if (t && t.length > 1) out.push({ t: "p", text: t }); continue; }
    if (m[4]) { out.push({ t: "file", src: m[4] }); continue; }
    if (m[5]) {
      // The site's own gallery components carry their photographs as a list in the tag.
      let data = null;
      try { data = JSON.parse(m[5].replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&amp;/g, "&")); } catch { continue; }
      const walk = (o) => {
        if (!o || typeof o !== "object") return;
        if (typeof o.src === "string" && /\/wp-content\/uploads\/.+\.(?:jpe?g|png|webp)$/i.test(o.src)) {
          if (!out.some((x) => x.t === "img" && x.src === o.src && x.at === out.filter((y) => y.t !== "img").length)) out.push({ t: "img", src: o.src, alt: clean(String(o.alt || "")), w: o.width, h: o.height, at: out.filter((y) => y.t !== "img").length });
          return;
        }
        for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v);
      };
      walk(data);
      continue;
    }
    const tag = m[0];
    const cands = [attr(tag, "data-src"), attr(tag, "data-lazy-src"), attr(tag, "src"), ...(attr(tag, "data-srcset") || attr(tag, "srcset")).split(",").map((x) => x.trim().split(" ")[0])]
      .filter((u) => /^https?:\/\/assets\.andbeyond\.com\//.test(u));
    if (!cands.length) continue;
    const src = base(cands[0]);
    const last = out[out.length - 1];
    if (last && last.t === "img" && last.src === src) { if (!last.alt) last.alt = clean(attr(tag, "alt")); continue; }
    out.push({ t: "img", src, alt: clean(attr(tag, "alt")) });
  }
  return out;
};

const raw = { fetched: new Date().toISOString().slice(0, 10), stays: {}, lodgeLinks: [] };
delete raw.debug;
for (const [slug, where] of Object.entries(pages.stays)) {
  // one address, or several to try in order: the first that answers is the lodge's page
  let url = null;
  for (const u of [].concat(where)) if (await get(u)) { url = u; break; }
  if (!url) { console.log("no page found", slug); raw.stays[slug] = { source: null, tried: [].concat(where), pages: {} }; continue; }
  raw.stays[slug] = { source: url, pages: {} };
  for (const sub of SUB) {
    const html = await get(url + sub);
    if (!html) { console.log("missing", url + sub); continue; }
    raw.stays[slug].pages[sub || "home"] = read(html);
    if (process.env.DEBUG_HTML && sub === "accommodation/") {
      const i = html.indexOf(">Cabana<");
      raw.debug = { around: html.slice(Math.max(0, i - 6000), i + 500), figures: [...html.matchAll(/<figure[\s\S]{0,700}/g)].slice(0, 6).map((x) => x[0]), hosts: [...new Set([...html.matchAll(/https?:\/\/[a-z0-9.-]+\/[^"'\s)]+\.(?:jpe?g|png|webp|avif)/gi)].map((x) => x[0]))].slice(0, 60) };
    }
    console.log(slug, sub || "home", raw.stays[slug].pages[sub || "home"].length);
  }
}
if (pages.index) {
  // every lodge page the site links from its lodge index, so each house stay can be matched to its own page
  const html = await get(pages.index);
  const all = html ? [...new Set([...html.matchAll(/https:(?:\\?\/){2}www\.andbeyond\.com(?:\\?\/[a-z0-9-]+)+\\?\/?/gi)].map((x) => x[0].replace(/\\/g, "")))] : [];
  raw.lodgeLinks = all.filter((u) => /sossusvlei|chobe-under|grumeti|kichwa|klein|bateleur|manyara|mnemba|ngala|phinda|suyian|lodge-editorial/i.test(u)).sort();
  console.log("links", all.length, "lodge links", raw.lodgeLinks.length);
}
if (pages.offers) {
  // andBeyond's own offers: the index, then each offer page it links (title, dates, terms as the page words them)
  const html = await get(pages.offers);
  const links = html ? [...new Set([...html.matchAll(/https:(?:\\?\/){2}www\.andbeyond\.com\\?\/offers\\?\/[a-z0-9-]+\\?\/?/gi)].map((x) => x[0].replace(/\\/g, "").replace(/\/?$/, "/")))].filter((u) => u !== pages.offers).sort() : [];
  raw.offers = {};
  // the index fills its list in the browser, so the offer pages known so far are also listed in pages.json
  for (const u of [...new Set([...links, ...(pages.offerPages ?? [])])].filter((x) => !/\/feed\/$/.test(x))) { const h = await get(u); if (h) raw.offers[u] = read(h).filter((x) => x.t !== "img" && x.t !== "file"); }
  console.log("offers", links.length, Object.keys(raw.offers).length);
}
writeFileSync(`${DIR}/raw.json`, JSON.stringify(raw, null, 1) + "\n");
