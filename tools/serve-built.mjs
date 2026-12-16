// Serves the built site (dist/) with the headers Netlify will add from
// dist/_headers, so the Content Security Policy can be tried locally:
//   npm run build && node tools/serve-built.mjs     → http://localhost:4332
// `astro preview` doesn't apply _headers, so it can't show what the policy
// blocks. Errors from a blocked script, style or video show in the browser's
// console.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const PORT = Number(process.env.PORT || 4332);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript",
  ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".ico": "image/x-icon", ".vtt": "text/vtt", ".wasm": "application/wasm",
  ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain",
};

// Only "/*" rules, which is all tools/csp.mjs writes.
const headers = {};
for (const line of readFileSync(join(DIST, "_headers"), "utf8").split("\n").slice(1)) {
  const i = line.indexOf(":");
  if (i > 0) headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
}

createServer((req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  let file = join(DIST, path);
  if (!file.startsWith(DIST)) return res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const status = existsSync(file) ? 200 : 404;
  if (status === 404) file = join(DIST, "404.html");
  res.writeHead(status, { ...headers, "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(PORT, () => console.log(`Built site with its headers: http://localhost:${PORT}`));
