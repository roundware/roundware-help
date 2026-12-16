// Writes dist/_headers with the site's Content Security Policy. Runs after
// `astro build` (see package.json), so the policy always matches the build.
//
// Starlight puts a few small scripts inline in every page (the light/dark
// theme, the sidebar, the table of contents). Rather than allow any inline
// script, the policy lists each one by the hash of its contents; this reads
// them from the built pages. If Starlight changes one, the next build lists
// the new hash. Netlify serves dist/_headers along with netlify.toml's headers.
//
// What the pages load, and so what the policy allows:
//   scripts       this site, plus the inline ones listed by hash; search
//                 runs WebAssembly ('wasm-unsafe-eval') in a worker from here
//   styles        this site and inline: Starlight sets many style="…"
//                 attributes, which can't be listed by hash
//   images        this site (posters, logo) and data: URLs
//   video         the roundware-saas Space's CDN (src/components/Video.astro)
//   captions      this site (public/videos/*.vtt)
//   everything else: nothing
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const VIDEO_CDN = "https://roundware-saas.nyc3.cdn.digitaloceanspaces.com";

const pages = readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith(".html"));
const hashes = new Set();
for (const page of pages) {
  const html = readFileSync(join(DIST, page), "utf8");
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attrs) || /application\/(ld\+)?json/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
  }
  if (/\son[a-z]+="/.test(html)) throw new Error(`${page} has an inline event handler, which the policy would block`);
}

const policy = [
  "default-src 'none'",
  `script-src 'self' 'wasm-unsafe-eval' ${[...hashes].sort().join(" ")}`,
  "worker-src 'self'",
  "connect-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `media-src 'self' ${VIDEO_CDN}`,
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

writeFileSync(join(DIST, "_headers"), `/*\n  Content-Security-Policy: ${policy}\n`);
console.log(`CSP: ${pages.length} pages, ${hashes.size} inline scripts listed by hash.`);
