/**
 * SEO provjera pokrenute stranice. Bez ovisnosti; Node 22.18+ čita TypeScript izravno.
 *
 *   npm run build && npm start            # u jednom terminalu
 *   npm run seo:audit                     # http://localhost:3000
 *   npm run seo:audit -- https://www.dumancic.dev
 *
 * Izlazni kod 1 ako ima grešaka; upozorenja ne ruše provjeru.
 */
const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const errors: string[] = [];
const warnings: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
const warn = (where: string, msg: string) => warnings.push(`${where}: ${msg}`);

type Page = { url: string; path: string; html: string };

const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) out[m[1].toLowerCase()] = decode(m[2] ?? "");
  return out;
}
const tags = (html: string, name: string) => [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, "gi"))].map((m) => attrs(m[1]));

const get = (path: string, init: RequestInit = {}) =>
  fetch(path.startsWith("http") ? path : BASE + path, { redirect: "manual", signal: AbortSignal.timeout(20_000), ...init });

async function pool<T>(items: T[], fn: (x: T) => Promise<unknown>, size = 8) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()!); }));
}

/* ---------- robots + sitemap ---------- */
const robotsRes = await get("/robots.txt");
const robots = await robotsRes.text();
if (robotsRes.status !== 200) err("robots.txt", `status ${robotsRes.status}`);
const sitemapUrl = robots.match(/^sitemap:\s*(\S+)/im)?.[1];
if (!sitemapUrl) err("robots.txt", "no Sitemap line");
const ORIGIN = sitemapUrl ? new URL(sitemapUrl).origin : BASE;
if (!ORIGIN.startsWith("https://")) err("robots.txt", `sitemap is not https: ${sitemapUrl}`);
const starGroup = robots.split(/\n\s*\n/).find((g) => /user-agent:\s*\*/i.test(g)) ?? "";
if (/^disallow:\s*\/\s*$/im.test(starGroup)) err("robots.txt", "blocks the whole site for all crawlers");

const smRes = await get("/sitemap.xml");
const sm = await smRes.text();
if (smRes.status !== 200) err("sitemap.xml", `status ${smRes.status}`);
if (!sm.trimStart().startsWith("<?xml")) err("sitemap.xml", "not XML");
const entries = [...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: decode(m[1].match(/<loc>(.*?)<\/loc>/)![1]),
  lastmod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
}));
const locs = entries.map((e) => e.loc);
if (new Set(locs).size !== locs.length) err("sitemap.xml", "duplicate URLs");
for (const e of entries) {
  if (!e.loc.startsWith(ORIGIN)) err("sitemap.xml", `foreign origin ${e.loc}`);
  if (/\/api\/|localhost|vercel\.app/.test(e.loc)) err("sitemap.xml", `should not be listed: ${e.loc}`);
  if (e.lastmod && Date.parse(e.lastmod) > Date.now() + 86_400_000) err("sitemap.xml", `future lastmod on ${e.loc}`);
}

/* ---------- stranice ---------- */
const pages: Page[] = [];
await pool(locs, async (url) => {
  const path = url.slice(ORIGIN.length) || "/";
  const res = await get(path);
  if (res.status !== 200) return err(path, `status ${res.status}`);
  if (/noindex/i.test(res.headers.get("x-robots-tag") ?? "")) err(path, "X-Robots-Tag noindex");
  pages.push({ url, path, html: await res.text() });
});

const titles = new Map<string, string>();
const descriptions = new Map<string, string>();
const alternates = new Map<string, Map<string, string>>();
const internal = new Map<string, Set<string>>();
const ids = new Map<string, Set<string>>();
const assets = new Set<string>();
const external = new Set<string>();

for (const { url, path, html } of pages) {
  const head = html.slice(0, html.indexOf("</head>"));
  const meta = tags(html, "meta");
  const links = tags(html, "link");
  const metaOf = (k: string) => meta.find((m) => m.name === k || m.property === k)?.content;

  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").trim();
  if (!title) err(path, "missing <title>");
  else if (titles.has(title)) err(path, `duplicate title with ${titles.get(title)}`);
  else titles.set(title, path);
  if (title.length > 75) warn(path, `title is ${title.length} characters`);

  const description = metaOf("description")?.trim() ?? "";
  if (!description) err(path, "missing meta description");
  else if (descriptions.has(description)) err(path, `duplicate description with ${descriptions.get(description)}`);
  else descriptions.set(description, path);
  if (description && (description.length < 60 || description.length > 175)) warn(path, `description is ${description.length} characters`);

  if (/noindex/i.test(metaOf("robots") ?? "")) err(path, "meta robots noindex");

  const canonicals = links.filter((l) => l.rel === "canonical");
  if (canonicals.length !== 1) err(path, `${canonicals.length} canonical tags`);
  else if (canonicals[0].href !== url) err(path, `canonical ${canonicals[0].href} is not self-referencing`);
  if (head.indexOf('rel="canonical"') < 0) err(path, "canonical is outside <head>");

  const lang = html.match(/<html[^>]*\blang="([^"]+)"/)?.[1];
  const expected = path.match(/^\/(hr|de)(\/|$)/)?.[1] ?? "en";
  if (lang !== expected) err(path, `html lang="${lang}", expected "${expected}"`);

  alternates.set(url, new Map(links.filter((l) => l.rel === "alternate" && l.hreflang).map((l) => [l.hreflang, l.href])));

  for (const k of ["og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:title"]) if (!metaOf(k)) err(path, `missing ${k}`);
  if (metaOf("og:url") && metaOf("og:url") !== url) err(path, `og:url ${metaOf("og:url")} differs from canonical`);
  if (metaOf("og:image")) assets.add(metaOf("og:image")!.replace(ORIGIN, ""));

  const h1 = (html.match(/<h1\b/g) ?? []).length;
  if (h1 !== 1) err(path, `${h1} <h1> elements`);
  let last = 0;
  const body = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
  for (const m of body.matchAll(/<h([1-6])\b/g)) {
    if (last && Number(m[1]) > last + 1) { warn(path, `heading jumps from h${last} to h${m[1]}`); break; }
    last = Number(m[1]);
  }

  for (const img of tags(body, "img")) {
    if (!("alt" in img)) err(path, `image without alt: ${img.src}`);
    if (img.src?.startsWith("/")) assets.add(img.src);
  }

  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!lds.length) err(path, "no structured data");
  for (const m of lds) {
    try {
      const data = JSON.parse(m[1]);
      const nodes: Record<string, unknown>[] = data["@graph"] ?? [data];
      const defined = new Set(nodes.map((n) => n["@id"]));
      if (data["@context"] !== "https://schema.org") err(path, "JSON-LD without schema.org context");
      for (const n of nodes) if (!n["@type"]) err(path, "JSON-LD node without @type");
      const walk = (v: unknown) => {
        if (Array.isArray(v)) v.forEach(walk);
        else if (v && typeof v === "object") {
          const keys = Object.keys(v);
          const id = (v as Record<string, unknown>)["@id"];
          if (keys.length === 1 && id && !defined.has(id)) err(path, `JSON-LD reference to undefined ${id}`);
          for (const k of keys) {
            if (/^(aggregateRating|review)$/.test(k)) err(path, `JSON-LD contains ${k}`);
            walk((v as Record<string, unknown>)[k]);
          }
        }
      };
      walk(nodes);
    } catch {
      err(path, "invalid JSON-LD");
    }
  }

  ids.set(path, new Set([...body.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));
  for (const a of tags(body, "a")) {
    const href = a.href ?? "";
    if (/^https?:/.test(href) && !href.startsWith(ORIGIN)) external.add(href);
    if (!href || !(href.startsWith("/") || href.startsWith("#") || href.startsWith(ORIGIN))) continue;
    const target = href.startsWith("#") ? path + href : href.replace(ORIGIN, "") || "/";
    if (!internal.has(target)) internal.set(target, new Set());
    internal.get(target)!.add(path);
  }

  const text = decode(body.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " "));
  if (/lorem ipsum|\bTODO\b|\bTBD\b|\bundefined\b|\[object Object\]/i.test(text)) err(path, "placeholder content");
  if (/(?:sk|re|ghp|pk)_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY/.test(html)) err(path, "possible secret in HTML");
  if (text.split(/\s+/).length < 250) warn(path, "less than 250 words in server HTML");
}

/* ---------- hreflang uzajamnost ---------- */
for (const [url, set] of alternates) {
  const path = url.slice(ORIGIN.length) || "/";
  if (!set.size) continue;
  if (![...set.values()].includes(url)) err(path, "hreflang set has no self reference");
  if (!set.has("x-default")) err(path, "hreflang without x-default");
  for (const [lang, target] of set) {
    const back = alternates.get(target);
    if (!back) err(path, `hreflang ${lang} points outside the sitemap: ${target}`);
    else if (![...back.values()].includes(url)) err(path, `hreflang ${lang} is not reciprocal: ${target}`);
  }
}

/* ---------- interni linkovi, sidra, siročad ---------- */
const targets = new Map<string, number>();
await pool([...new Set([...internal.keys()].map((t) => t.split("#")[0] || "/"))], async (t) => {
  const res = await get(t);
  await res.arrayBuffer();
  targets.set(t, res.status);
  if (res.status !== 200) err(t, `internal link returns ${res.status} (from ${[...internal].find(([k]) => k.split("#")[0] === t)?.[1].values().next().value})`);
});
for (const [t, from] of internal) {
  const [p, hash] = t.split("#");
  if (hash && ids.has(p || "/") && !ids.get(p || "/")!.has(hash)) err(from.values().next().value!, `anchor #${hash} does not exist on ${p}`);
}
for (const { path } of pages) {
  const from = [...internal].filter(([t]) => t.split("#")[0] === path).flatMap(([, f]) => [...f]).filter((f) => f !== path);
  if (!from.length) err(path, "orphan page: no internal links");
}

await pool([...assets], async (a) => {
  const res = await get(a);
  await res.arrayBuffer();
  if (res.status !== 200) err(a, `image returns ${res.status}`);
});

/* ---------- jezik se ne smije promijeniti klikom na običan link ---------- */
const langOf = (p: string) => p.match(/^\/(hr|de)([/#?]|$)/)?.[1] ?? "en";
for (const { path, html } of pages) {
  const lang = langOf(path);
  for (const a of tags(html.replace(/<script\b[\s\S]*?<\/script>/g, ""), "a")) {
    if (a.href?.startsWith("/") && !a.hreflang && langOf(a.href) !== lang) err(path, `link leaves the language: ${a.href}`);
  }
}

/* ---------- preusmjeravanja i 404 ---------- */
for (const [from, to] of [
  ["/blog", "/"],
  ["/blog/cryptap-non-custodial-placanja-od-pos-a-do-ecommercea", "/work/cryptap"],
]) {
  const res = await get(from);
  const loc = new URL(res.headers.get("location") ?? "", BASE).pathname;
  if (res.status !== 308 || loc !== to) err(from, `expected 308 to ${to}, got ${res.status} ${loc}`);
}
for (const p of ["/does-not-exist", "/hr/does-not-exist", "/de/does-not-exist", "/services/does-not-exist", "/work/does-not-exist", "/hr/projekti/does-not-exist", "/de/projekte/does-not-exist"]) {
  const res = await get(p);
  const html = await res.text();
  if (res.status !== 404) err(p, `expected 404, got ${res.status}`);
  else if (!/noindex/.test(html)) err(p, "404 page without noindex");
}

/* ---------- vanjski linkovi (samo s --external) ---------- */
if (process.argv.includes("--external")) {
  await pool([...external], async (u) => {
    try {
      const res = await fetch(u, { signal: AbortSignal.timeout(12_000), headers: { "User-Agent": "Mozilla/5.0" } });
      if (res.status >= 400 && ![403, 405, 429, 999].includes(res.status)) warn(u, `external link returns ${res.status}`);
    } catch {
      warn(u, "external link does not respond");
    }
  });
}

console.log(`Checked ${pages.length} pages, ${targets.size} internal targets, ${assets.size} images on ${BASE}`);
for (const w of warnings.sort()) console.log(`  warn   ${w}`);
for (const e of errors.sort()) console.log(`  ERROR  ${e}`);
console.log(errors.length ? `\n${errors.length} errors, ${warnings.length} warnings` : `\nNo errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);

export {};
