// Static-export gate for CI: node scripts/verify-static-output.mjs  (run after `npm run build`)
// Checks the built pages in out/ without a browser: structure, anchors, images, SEO tags,
// booking/contact links and the self-hosted Zen Kaku Gothic New files (Yuge source blobs).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const out = path.resolve("out");
const failures = [];
const check = (name, ok, detail = "") => {
  if (!ok) failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
};
const gitBlobSha = (buf) =>
  crypto.createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");

const SECTION_IDS = [
  "hero", "philosophy", "about", "architecture", "town", "rooms", "common-space", "onsen",
  "kansoshitsu", "amenities", "facts", "stay-style", "precautions", "access", "reservation", "contact",
];
const pages = {
  ja: { file: "index.html", canonical: "https://miuraya.yuge-zao.com/", lang: "ja" },
  en: { file: "en/index.html", canonical: "https://miuraya.yuge-zao.com/en/", lang: "en" },
};

for (const [name, page] of Object.entries(pages)) {
  const html = fs.readFileSync(path.join(out, page.file), "utf8");
  const label = (m) => `${name}: ${m}`;

  const mainHtml = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const sections = [...mainHtml.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  check(label("16 sections in approved order"), JSON.stringify(sections) === JSON.stringify(SECTION_IDS), sections.join(","));

  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  check(label("no duplicate ids"), dup.length === 0, dup.join(","));
  const missingAnchors = [...new Set([...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))].filter((a) => !ids.includes(a));
  check(label("every in-page anchor has a target"), missingAnchors.length === 0, missingAnchors.join(","));

  const imgs = [...html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)].map((m) => m[1]);
  const missingImgs = imgs.filter((src) => !src.startsWith("data:") && !fs.existsSync(path.join(out, src.split("?")[0])));
  check(label("every <img> file exists"), imgs.length === 17 && missingImgs.length === 0, `${imgs.length} images; missing ${missingImgs.join(",")}`);
  check(label("every <img> has alt"), [...html.matchAll(/<img\b[^>]*>/g)].every((m) => /\balt="/.test(m[0])));

  check(label("no undefined/empty class names"), !/class="[^"]*\bundefined\b/.test(html) && !/class=""/.test(html));
  check(label("indexable (no robots meta)"), !/<meta[^>]+name="robots"/i.test(html));
  check(label("html lang"), new RegExp(`<html[^>]+lang="${page.lang}"`).test(html));
  check(label("canonical"), html.includes(`<link rel="canonical" href="${page.canonical}"`));
  check(label("hreflang ja+en"), html.includes('hrefLang="ja" href="https://miuraya.yuge-zao.com/"') && html.includes('hrefLang="en" href="https://miuraya.yuge-zao.com/en/"'));
  check(label("title/description/OG present"), /<title>[^<]+<\/title>/.test(html) && /name="description"/.test(html) && /property="og:title"/.test(html));

  const ld = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  let ldOk = false;
  try { ldOk = JSON.parse(ld[1])["@type"] === "LodgingBusiness"; } catch { /* reported below */ }
  check(label("JSON-LD LodgingBusiness"), ldOk);

  check(label("Jalan link"), html.includes('href="https://www.jalan.net/yad302145/"'));
  check(label("Booking.com link"), html.includes('href="https://www.booking.com/hotel/jp/japanese-hostel-miuraya.ja.html"'));
  check(label("mailto with subject/body + plain mailto"), /href="mailto:miurayazao@yuge-zao\.com\?subject=[^"]+&amp;body=/.test(html) && html.includes('href="mailto:miurayazao@yuge-zao.com"'));
  check(label("external links open noopener"), [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].every((m) => /noopener/.test(m[0]) && /noreferrer/.test(m[0])));
}

// No third-party font / CDN dependency in the shipped HTML or CSS.
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const textFiles = walk(out).filter((f) => /\.(html|css|js)$/.test(f));
const external = textFiles.filter((f) => /fonts\.(googleapis|gstatic)\.com|use\.typekit|cdnjs|jsdelivr|unpkg/.test(fs.readFileSync(f, "utf8")));
check("no external font/CDN reference", external.length === 0, external.join(","));

// Fonts: source files are the Yuge originals, and the built copies are byte-identical.
const approved = {
  "ZenKakuGothicNew-Medium.woff2": "688868810eba20127c15b4ba3ae7f509c303b7f9",
  "ZenKakuGothicNew-Bold.woff2": "29c056b2203b7323426f24dfb8539f8cd9a6ee85",
};
const media = fs.existsSync(path.join(out, "_next/static/media")) ? fs.readdirSync(path.join(out, "_next/static/media")) : [];
for (const [file, sha] of Object.entries(approved)) {
  const src = fs.readFileSync(path.join("app/fonts", file));
  check(`source font ${file} is the Yuge original`, gitBlobSha(src) === sha);
  const built = media.filter((m) => m.endsWith(".woff2")).map((m) => fs.readFileSync(path.join(out, "_next/static/media", m)));
  check(`built output ships ${file} byte-for-byte`, built.some((b) => b.equals(src)));
}
check("OFL licence shipped with fonts", fs.existsSync("app/fonts/ZenKakuGothicNew-OFL.txt"));

// Production assets / SEO files.
for (const f of ["robots.txt", "sitemap.xml", "favicon.ico"]) check(`out/${f} exists`, fs.existsSync(path.join(out, f)));

// Favicon: the Miuraya icon set is wired in, and the create-next-app default (Vercel triangle) is gone.
const DEFAULT_NEXT_FAVICON_SHA256 = "2b8ad2d33455a8f736fc3a8ebf8f0bdea8848ad4c0db48a2833bd0f9cd775932";
check("favicon.ico is not the create-next-app default", crypto.createHash("sha256").update(fs.readFileSync(path.join(out, "favicon.ico"))).digest("hex") !== DEFAULT_NEXT_FAVICON_SHA256);
for (const [name, page] of Object.entries(pages)) {
  const html = fs.readFileSync(path.join(out, page.file), "utf8");
  check(`${name}: <link rel=icon> for favicon.ico and icon.png`, /rel="icon"[^>]*href="\/favicon\.ico/.test(html) && /rel="icon"[^>]*href="\/icon\.[^"]+\.png/.test(html));
  check(`${name}: apple-touch-icon`, /rel="apple-touch-icon"[^>]*href="\/apple-icon\.[^"]+\.png/.test(html));
}
const sitemap = fs.readFileSync(path.join(out, "sitemap.xml"), "utf8");
check("sitemap lists / and /en/", sitemap.includes("<loc>https://miuraya.yuge-zao.com/</loc>") && sitemap.includes("<loc>https://miuraya.yuge-zao.com/en/</loc>"));

if (failures.length) {
  console.error(`verify-static-output: ${failures.length} failure(s)\n - ${failures.join("\n - ")}`);
  process.exit(1);
}
console.log("verify-static-output: all checks passed");
