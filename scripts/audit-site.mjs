import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

const baseUrl = process.env.AUDIT_BASE_URL ?? "http://localhost:3100";
const siteUrl = "https://www.alnujoomalmasiya.com";
const manifest = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8"));
const routes = Object.keys(manifest.routes).filter((route) => /^\/(en|ar|ru)(\/|$)/.test(route));
const knownRoutes = new Set(routes);
const assets = new Set((await readdir("public", { recursive: true })).map((file) => "/" + file.replaceAll("\\", "/")));
const failures = [];
const internalLinks = new Set();
const checkedImages = new Set();

function checkAsset(url, route) {
  if (!url?.startsWith("/images/")) return;
  assert(assets.has(decodeURIComponent(url)), `${route}: missing or incorrectly cased image ${url}`);
  checkedImages.add(url);
}

async function auditPage(route) {
  const response = await fetch(baseUrl + route);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  const locale = route.split("/")[1];
  assert(html.includes(`<html lang="${locale}"`), `${route}: document language`);
  assert.equal((html.match(/<main[\s>]/g) ?? []).length, 1, `${route}: main landmark`);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${route}: page heading`);
  assert(html.includes(`rel="canonical" href="${siteUrl}${route}"`), `${route}: canonical`);
  assert(/<meta name="description" content="[^"]+"/.test(html), `${route}: description`);
  for (const language of ["en", "ar", "ru", "x-default"]) {
    assert(html.includes(`hrefLang="${language}"`), `${route}: missing alternate ${language}`);
  }
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(match[1]);
  }
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (href.startsWith("/") && !href.startsWith("//")) {
      internalLinks.add(new URL(href, baseUrl).pathname);
    }
  }
  for (const match of html.matchAll(/<img\b[^>]*src="([^"]*)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), baseUrl);
    assert.notEqual(url.pathname, "/_next/image", route + ": remote image optimization");
    checkAsset(url.pathname, route);
  }
  for (const match of html.matchAll(/<(?:img|source)\b[^>]*srcSet="([^"]*)"/gi)) {
    for (const candidate of match[1].split(",")) checkAsset(candidate.trim().split(/\s+/)[0], route);
  }
  if (route.includes("/countries/")) {
    const entries = [...html.matchAll(/<article class="place-item">([\s\S]*?)<\/article>/g)];
    assert(entries.length, route + ": missing guide entries");
    const photos = new Set();
    for (const [, entry] of entries) {
      const photo = entry.match(/<img\b[^>]*>/)?.[0] ?? "";
      const src = photo.match(/\bsrc="([^"]+)"/)?.[1];
      assert(src && photo.match(/\balt="([^"]*)"/)?.[1].trim(), route + ": missing guide photo or caption");
      assert(!photos.has(src), route + ": repeated guide photo " + src);
      photos.add(src);
    }
  }
  if (route.includes("/airLinesBrief/")) {
    const table = html.match(/<table\b[\s\S]*?<\/table>/)?.[0] ?? "";
    assert(table.includes('scope="row"'), route + ": missing row labels");
    assert.equal((table.match(/href="https:\/\//g) ?? []).length, 1, route + ": airline site link");
    assert(!table.includes('href="tel:+971545866066"'), route + ": agency number in airline table");
    assert(html.includes('class="agency-contact"'), route + ": agency booking contact");
  }
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", route);
}

const search = await fetch(baseUrl + "/search-index.json", { redirect: "error" });
assert.equal(search.status, 200);
const indexed = new Set();
for (const item of await search.json()) {
  for (const lang of ["ar", "en", "ru"]) {
    const route = "/" + lang + item.href;
    assert(item[lang]?.trim(), "Missing search title for " + route);
    assert(!indexed.has(route), "Duplicate search entry for " + route);
    indexed.add(route);
  }
}
assert.deepEqual(indexed, knownRoutes);

const queue = [...routes];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const route = queue.shift();
    try {
      await auditPage(route);
    } catch (error) {
      failures.push(error.message);
    }
  }
}));

for (const route of internalLinks) {
  if (route !== "/" && !knownRoutes.has(route) && !assets.has(route)) failures.push("Unknown internal link: " + route);
}

for (const [path, headers, status, destination] of [
  ["/", { "Accept-Language": "ar" }, 307, "/ar"],
  ["/", { Cookie: "NEXT_LOCALE=ru", "Accept-Language": "ar" }, 307, "/ru"],
  ["/ar/airLinesBrief/ChamWingsAirlines", {}, 308, "/ar/airLinesBrief/FlyChamAirlines"],
  ["/sitemap-0.xml", {}, 308, "/sitemap.xml"],
  ["/en/__audit_missing_page", {}, 404, null],
]) {
  const response = await fetch(baseUrl + path, { headers, redirect: "manual" });
  if (response.status !== status) failures.push(`${path}: expected ${status}, got ${response.status}`);
  if (destination && new URL(response.headers.get("location"), baseUrl).pathname !== destination) failures.push(path + ": incorrect redirect");
}

const sitemapResponse = await fetch(baseUrl + "/sitemap.xml");
const sitemap = await sitemapResponse.text();
if (sitemapResponse.status !== 200 || !sitemapResponse.headers.get("content-type")?.includes("xml")) failures.push("Sitemap response is not XML");
if ((sitemap.match(/<loc>/g) ?? []).length !== routes.length) failures.push("Sitemap has duplicate or unexpected routes");
for (const route of routes) {
  if (!sitemap.includes(`<loc>${siteUrl}${route}</loc>`)) failures.push("Missing sitemap route: " + route);
  const suffix = route.replace(/^\/(en|ar|ru)/, "");
  const entry = sitemap.split("<url>").find((entry) => entry.includes(`<loc>${siteUrl}${route}</loc>`));
  for (const lang of ["en", "ar", "ru", "x-default"]) {
    if (!entry?.includes(`hreflang="${lang}" href="${siteUrl}/${lang === "x-default" ? "en" : lang}${suffix}"`)) failures.push(`Missing sitemap alternate ${lang}: ${route}`);
  }
}
const robotsResponse = await fetch(baseUrl + "/robots.txt");
const robots = await robotsResponse.text();
if (robotsResponse.status !== 200 || !robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`) || /Disallow:\s*\/(?:\s|$)/.test(robots)) failures.push("Incorrect robots directives");
for (const file of ["/images/logo-256.webp", "/images/travel/960/maldives.webp", "/images/travel/maldives.webp"]) {
  const response = await fetch(baseUrl + file);
  if (!response.ok || response.headers.get("content-type") !== "image/webp") failures.push("Missing static image: " + file);
}

console.log(JSON.stringify({ routes: routes.length, imagePaths: checkedImages.size, internalLinks: internalLinks.size, failures }, null, 2));
if (failures.length) process.exitCode = 1;
