#!/usr/bin/env node
/**
 * Technical SEO audit against a running server (usually `next start`).
 *
 *   npm run build && npx next start -p 3100 &
 *   SEO_BASE_URL=http://localhost:3100 node scripts/seo-audit.mjs
 *
 * SEO_BASE_URL  where requests are sent (default http://localhost:3000)
 * SEO_SITE_URL  origin expected in canonical / hreflang / sitemap URLs
 *               (default: same as SEO_BASE_URL; must match NEXT_PUBLIC_SITE_URL used for the build)
 * SEO_JSON=1    print the full per-page report as JSON
 *
 * Dependency-free: HTML is inspected with regular expressions, which is enough for
 * the server-rendered markup Next.js emits. Exit code 1 when any error is found.
 */

const BASE = (process.env.SEO_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const SITE = (process.env.SEO_SITE_URL || BASE).replace(/\/$/, "");
const LOCALES = ["ko", "en", "zh", "ja"];
const DEFAULT_LOCALE = "ko";
const BOT_UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const BROWSER_UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";

/** Pages that must exist but must not be indexed. */
const NOINDEX_PATHS = ["/admin", "/admin/users", "/privacy", "/terms"];
const isPrivatePath = (path) => /^\/(ko|en|zh|ja)\/(admin(\/|$)|privacy$|terms$)/.test(path);
/** Public paths (without locale) expected in the sitemap; also used when the sitemap is missing. */
const EXPECTED_PATHS = [
  "", "/about", "/about/doctors", "/about/doctors/doctor-1", "/about/doctors/doctor-2", "/about/doctors/doctor-3",
  "/about/faq", "/service", "/service/eyes", "/service/nose", "/service/contour", "/service/lifting", "/service/skin",
  "/service/body", "/service/cases", "/blog", "/blog/post-1", "/blog/post-2", "/blog/post-3", "/inquire",
];
/** URLs that must return 404 (hard, not soft). */
const MUST_404 = ["/ko/this-page-does-not-exist", "/ko/blog/post-999", "/ko/about/doctors/doctor-999", "/ko/service/unknown", "/xx/about"];

const errors = [];
const warnings = [];
const err = (scope, message) => errors.push(`${scope}: ${message}`);
const warn = (scope, message) => warnings.push(`${scope}: ${message}`);

const toBase = (url) => (url.startsWith(SITE) ? BASE + url.slice(SITE.length) : url);
const toSite = (url) => (url.startsWith(BASE) ? SITE + url.slice(BASE.length) : url);
const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

async function get(url, { ua = BOT_UA, headers = {} } = {}) {
  const response = await fetch(url, { redirect: "manual", headers: { "user-agent": ua, ...headers } });
  const body = response.status >= 300 && response.status < 400 ? "" : await response.text();
  return { status: response.status, headers: response.headers, body };
}

function attrs(tag) {
  const out = {};
  for (const match of tag.matchAll(/([a-zA-Z:-]+)(?:=("([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    out[match[1].toLowerCase()] = decode(match[3] ?? match[4] ?? match[5] ?? "");
  }
  return out;
}

function parse(html) {
  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const visible = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
  const metas = [...html.matchAll(/<meta\s[^>]*>/gi)].map((m) => attrs(m[0]));
  const links = [...html.matchAll(/<link\s[^>]*>/gi)].map((m) => attrs(m[0]));
  const meta = (name) => metas.find((m) => m.name === name || m.property === name)?.content;
  const headings = [...visible.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: m[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
  }));
  const titles = [...html.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => decode(m[1]).trim());
  return {
    lang: html.match(/<html[^>]*\slang="([^"]*)"/i)?.[1],
    titleInHead: /<title[^>]*>/i.test(head),
    title: titles[0],
    titleCount: titles.length,
    description: meta("description"),
    robots: meta("robots"),
    viewport: meta("viewport"),
    ogTitle: meta("og:title"),
    ogUrl: meta("og:url"),
    canonical: links.filter((l) => l.rel === "canonical").map((l) => l.href),
    alternates: links.filter((l) => l.rel === "alternate" && l.hreflang).map((l) => ({ lang: l.hreflang, href: l.href })),
    headings,
    images: [...visible.matchAll(/<img\s[^>]*>/gi)].map((m) => attrs(m[0])),
    anchors: [...visible.matchAll(/<a\s[^>]*>/gi)].map((m) => attrs(m[0]).href).filter((h) => h !== undefined),
    jsonLd,
    textLength: visible.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().length,
  };
}

function collectTypes(node, out = []) {
  if (Array.isArray(node)) node.forEach((child) => collectTypes(child, out));
  else if (node && typeof node === "object") {
    if (node["@type"]) out.push(...[].concat(node["@type"]));
    Object.values(node).forEach((child) => collectTypes(child, out));
  }
  return out;
}

function collectIds(node, out = { defined: new Set(), referenced: new Set() }) {
  if (Array.isArray(node)) node.forEach((child) => collectIds(child, out));
  else if (node && typeof node === "object") {
    const keys = Object.keys(node);
    if (node["@id"]) (keys.length === 1 ? out.referenced : out.defined).add(node["@id"]);
    Object.values(node).forEach((child) => collectIds(child, out));
  }
  return out;
}

async function auditRobots() {
  const res = await get(`${BASE}/robots.txt`);
  if (res.status !== 200) return err("robots.txt", `status ${res.status}`);
  if (!/text\/plain/.test(res.headers.get("content-type") || "")) err("robots.txt", "content-type is not text/plain");
  const groups = [];
  let current = null;
  let sitemapLine = null;
  for (const raw of res.body.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    if (!line) continue;
    const [field, ...rest] = line.split(":");
    const key = field.trim().toLowerCase();
    const value = rest.join(":").trim();
    if (key === "user-agent") {
      if (!current || current.rules.length) groups.push((current = { agents: [], rules: [] }));
      current.agents.push(value);
    } else if (key === "allow" || key === "disallow") {
      if (!current) err("robots.txt", `"${line}" appears before any User-Agent`);
      else current.rules.push({ key, value });
    } else if (key === "sitemap") sitemapLine = value;
    else if (key !== "host" && key !== "crawl-delay") warn("robots.txt", `unknown directive "${field}"`);
  }
  const star = groups.find((g) => g.agents.includes("*"));
  if (!star) err("robots.txt", "no User-Agent: * group");
  else {
    if (star.rules.some((r) => r.key === "disallow" && r.value === "/")) err("robots.txt", "User-Agent * disallows the whole site");
    // Admin must NOT be disallowed: crawlers have to fetch it to see its noindex.
    for (const locale of LOCALES) {
      if (star.rules.some((r) => r.key === "disallow" && `/${locale}/admin`.startsWith(r.value) && r.value)) warn("robots.txt", `/${locale}/admin is disallowed, so its noindex cannot be seen`);
    }
    for (const path of EXPECTED_PATHS) {
      const blocked = star.rules.find((r) => r.key === "disallow" && r.value && `/${DEFAULT_LOCALE}${path}`.startsWith(r.value));
      if (blocked) err("robots.txt", `public path /${DEFAULT_LOCALE}${path} blocked by "Disallow: ${blocked.value}"`);
    }
  }
  if (!sitemapLine) err("robots.txt", "no Sitemap line");
  else if (sitemapLine !== `${SITE}/sitemap.xml`) err("robots.txt", `Sitemap is ${sitemapLine}, expected ${SITE}/sitemap.xml`);
  return { groups, sitemapLine, raw: res.body };
}

async function auditSitemap() {
  const res = await get(`${BASE}/sitemap.xml`);
  if (res.status !== 200) {
    err("sitemap.xml", `status ${res.status}`);
    return [];
  }
  if (!/xml/.test(res.headers.get("content-type") || "")) err("sitemap.xml", "content-type is not XML");
  if (/<changefreq>|<priority>/.test(res.body)) warn("sitemap.xml", "contains changefreq/priority (ignored by Google)");
  const entries = [...res.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: decode(m[1].match(/<loc>([\s\S]*?)<\/loc>/)?.[1] ?? ""),
    lastmod: m[1].match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1],
    alternates: [...m[1].matchAll(/<xhtml:link\s[^>]*>/g)].map((l) => attrs(l[0])).map((a) => ({ lang: a.hreflang, href: a.href })),
  }));
  if (!entries.length) err("sitemap.xml", "no <url> entries");
  const seen = new Set();
  for (const entry of entries) {
    if (!entry.loc.startsWith(`${SITE}/`)) err("sitemap.xml", `${entry.loc} is outside ${SITE}`);
    if (seen.has(entry.loc)) err("sitemap.xml", `duplicate ${entry.loc}`);
    seen.add(entry.loc);
    if (entry.lastmod && Number.isNaN(Date.parse(entry.lastmod))) err("sitemap.xml", `${entry.loc} invalid lastmod ${entry.lastmod}`);
    if (entry.lastmod && Date.parse(entry.lastmod) > Date.now() + 86_400_000) err("sitemap.xml", `${entry.loc} lastmod is in the future`);
  }
  return entries;
}

function expectedAlternates(url) {
  const path = new URL(url).pathname;
  const rest = path.replace(/^\/(ko|en|zh|ja)(?=\/|$)/, "");
  const langs = Object.fromEntries(LOCALES.map((l) => [l, `${SITE}/${l}${rest}`]));
  langs["x-default"] = `${SITE}/${DEFAULT_LOCALE}${rest}`;
  return langs;
}

async function auditPage(url, { expectIndexable }) {
  const scope = new URL(url).pathname;
  const res = await get(toBase(url));
  const report = { url, status: res.status, xRobots: res.headers.get("x-robots-tag") };
  if (res.status !== 200) {
    err(scope, `status ${res.status}${res.headers.get("location") ? ` → ${res.headers.get("location")}` : ""}`);
    return report;
  }
  const page = parse(res.body);
  Object.assign(report, page);
  const noindex = /noindex/i.test(page.robots || "") || /noindex/i.test(report.xRobots || "");

  if (!page.lang) err(scope, "<html> has no lang");
  if (!page.viewport || !/width=device-width/.test(page.viewport)) err(scope, "missing viewport meta");
  if (!page.title) err(scope, "missing <title>");
  if (page.titleCount > 1) err(scope, `${page.titleCount} <title> elements`);
  if (!page.titleInHead) warn(scope, "<title> is not inside <head>");
  if (!page.description) err(scope, "missing meta description");
  else if (page.description.length > 200) warn(scope, `meta description is ${page.description.length} chars`);

  const h1s = page.headings.filter((h) => h.level === 1);
  if (h1s.length !== 1) err(scope, `${h1s.length} <h1> elements`);
  let previous = 0;
  for (const heading of page.headings) {
    if (previous && heading.level > previous + 1) warn(scope, `heading jumps h${previous} → h${heading.level} ("${heading.text.slice(0, 40)}")`);
    previous = heading.level;
  }
  if (!page.headings.length || page.headings[0].level !== 1) warn(scope, `first heading is h${page.headings[0]?.level ?? "-"}`);

  for (const img of page.images) {
    if (img.alt === undefined) err(scope, `<img src="${img.src}"> has no alt attribute`);
  }
  if (page.textLength < 400) warn(scope, `only ${page.textLength} characters of server-rendered text`);

  for (const raw of page.jsonLd) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (error) {
      err(scope, `invalid JSON-LD: ${error.message}`);
      continue;
    }
    if (data["@context"] !== "https://schema.org") err(scope, "JSON-LD @context is not https://schema.org");
    report.jsonLdTypes = [...(report.jsonLdTypes || []), ...collectTypes(data)];
    const ids = collectIds(data);
    report.jsonLdIds = [...(report.jsonLdIds || []), ...ids.defined];
    for (const id of [...ids.defined, ...ids.referenced]) {
      if (!id.startsWith(SITE)) err(scope, `JSON-LD @id ${id} is not under ${SITE}`);
    }
  }

  if (expectIndexable) {
    if (noindex) err(scope, `indexable page carries noindex (${page.robots || report.xRobots})`);
    if (page.canonical.length !== 1) err(scope, `${page.canonical.length} canonical links`);
    else if (page.canonical[0] !== url) err(scope, `canonical ${page.canonical[0]} ≠ ${url}`);
    if (page.ogUrl && page.ogUrl !== url) err(scope, `og:url ${page.ogUrl} ≠ ${url}`);
    const expected = expectedAlternates(url);
    const actual = Object.fromEntries(page.alternates.map((a) => [a.lang, a.href]));
    for (const [lang, href] of Object.entries(expected)) {
      if (actual[lang] !== href) err(scope, `hreflang ${lang} is ${actual[lang] ?? "missing"}, expected ${href}`);
    }
  } else {
    if (!noindex) err(scope, "page that must stay private is indexable");
    if (/\/admin(\/|$)/.test(scope) && !/noindex/i.test(report.xRobots || "")) err(scope, "admin page has no X-Robots-Tag: noindex header");
  }

  return report;
}

async function main() {
  console.log(`SEO audit — requests: ${BASE}  canonical origin: ${SITE}\n`);
  await auditRobots();
  const entries = await auditSitemap();
  const sitemapUrls = new Set(entries.map((e) => e.loc));
  const expectedUrls = LOCALES.flatMap((l) => EXPECTED_PATHS.map((p) => `${SITE}/${l}${p}`));
  for (const url of expectedUrls) if (entries.length && !sitemapUrls.has(url)) err("sitemap.xml", `missing ${url}`);
  if (!entries.length) {
    warn("sitemap.xml", "falling back to the built-in path list");
    expectedUrls.forEach((url) => sitemapUrls.add(url));
  }

  // Sitemap hreflang annotations must match what each page declares.
  for (const entry of entries) {
    const expected = expectedAlternates(entry.loc);
    const actual = Object.fromEntries(entry.alternates.map((a) => [a.lang, a.href]));
    for (const [lang, href] of Object.entries(expected)) {
      if (actual[lang] !== href) err(`sitemap ${new URL(entry.loc).pathname}`, `xhtml:link ${lang} is ${actual[lang] ?? "missing"}`);
    }
  }

  const reports = [];
  for (const url of sitemapUrls) reports.push(await auditPage(url, { expectIndexable: true }));

  // Every sitemap locale must cover the same paths.
  for (const locale of LOCALES) {
    const count = [...sitemapUrls].filter((u) => new URL(u).pathname.split("/")[1] === locale).length;
    if (count !== sitemapUrls.size / LOCALES.length) err("sitemap.xml", `${locale} has ${count} URLs, expected ${sitemapUrls.size / LOCALES.length}`);
  }

  // Private pages: reachable but noindex, and absent from the sitemap.
  for (const locale of LOCALES) {
    for (const path of NOINDEX_PATHS) {
      const url = `${SITE}/${locale}${path}`;
      if (sitemapUrls.has(url)) err("sitemap.xml", `lists noindex page ${url}`);
      if (locale === DEFAULT_LOCALE || path === "/admin") reports.push(await auditPage(url, { expectIndexable: false }));
    }
  }

  // Duplicate titles / descriptions among indexable pages.
  const indexable = reports.filter((r) => sitemapUrls.has(r.url) && r.status === 200);
  for (const field of ["title", "description"]) {
    const byValue = new Map();
    for (const r of indexable) byValue.set(r[field], [...(byValue.get(r[field]) || []), new URL(r.url).pathname]);
    for (const [value, paths] of byValue) if (value && paths.length > 1) err(`duplicate ${field}`, `"${value.slice(0, 60)}" on ${paths.join(", ")}`);
  }

  // Internal links: must resolve with 200, keep a locale prefix, and point at sitemap URLs (or known noindex pages).
  const linkTargets = new Map();
  for (const r of reports.filter((x) => x.status === 200)) {
    for (const href of r.anchors) {
      if (!href || href === "#") {
        err(new URL(r.url).pathname, `<a> with empty or "#" href`);
        continue;
      }
      if (/^(mailto:|tel:|https?:\/\/(?!localhost))/.test(href) && !href.startsWith(SITE)) continue;
      const target = new URL(href, r.url);
      if (target.hash && target.pathname === new URL(r.url).pathname) continue;
      target.hash = "";
      const key = toSite(target.href);
      if (!linkTargets.has(key)) linkTargets.set(key, new Set());
      linkTargets.get(key).add(new URL(r.url).pathname);
    }
  }
  for (const [target, from] of linkTargets) {
    const path = new URL(target).pathname;
    const sample = [...from].slice(0, 2).join(", ");
    if (!/^\/(ko|en|zh|ja)(\/|$)/.test(path)) err("internal link", `${path} has no locale prefix (from ${sample})`);
    const res = await get(toBase(target));
    if (res.status !== 200) err("internal link", `${path} → ${res.status} (from ${sample})`);
    if (!sitemapUrls.has(target) && !isPrivatePath(path)) err("internal link", `${path} is linked but not in the sitemap (from ${sample})`);
  }

  // Hard 404s.
  for (const path of MUST_404) {
    let res = await get(`${BASE}${path}`, { headers: { "accept-language": "" } });
    // Unknown locale prefixes are redirected to /ko/... first; the final response must be 404.
    if ([307, 308].includes(res.status)) res = await get(new URL(res.headers.get("location"), BASE).href);
    if (res.status !== 404) err("404", `${path} returned ${res.status}`);
    else if (!/noindex/.test(res.body) && !res.headers.get("x-robots-tag")) warn("404", `${path} has no noindex (fine: 404 is not indexed)`);
  }

  // Unprefixed paths redirect to a locale.
  for (const path of ["/", "/about"]) {
    const res = await get(`${BASE}${path}`, { headers: { "accept-language": "" } });
    const location = res.headers.get("location") || "";
    if (![301, 302, 307, 308].includes(res.status)) err("redirect", `${path} returned ${res.status}`);
    else if (!new URL(location, BASE).pathname.startsWith(`/${DEFAULT_LOCALE}`)) err("redirect", `${path} → ${location}`);
  }

  // Regular browsers also get metadata in <head> (not only crawlers).
  const browser = parse((await get(`${BASE}/${DEFAULT_LOCALE}/about`, { ua: BROWSER_UA })).body);
  if (!browser.titleInHead) warn("streaming metadata", "<title> for non-bot user agents is outside <head>");

  // Summary.
  const rows = indexable.map((r) => ({
    path: new URL(r.url).pathname,
    h1: r.headings.filter((h) => h.level === 1).length,
    imgs: r.images.length,
    jsonLd: [...new Set(r.jsonLdTypes || [])].join(","),
    title: (r.title || "").slice(0, 48),
  }));
  if (process.env.SEO_JSON) console.log(JSON.stringify(reports, null, 2));
  else console.table(rows.filter((row) => row.path.startsWith(`/${DEFAULT_LOCALE}`)));

  console.log(`\nSitemap URLs: ${sitemapUrls.size}  internal link targets: ${linkTargets.size}`);
  console.log(`\nWarnings (${warnings.length})`);
  for (const w of warnings) console.log(`  ! ${w}`);
  console.log(`\nErrors (${errors.length})`);
  for (const e of errors) console.log(`  ✗ ${e}`);
  process.exit(errors.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
