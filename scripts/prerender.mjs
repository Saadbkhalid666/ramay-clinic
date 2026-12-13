// Post-build: per-doctor static HTML (title/meta/JSON-LD), sitemap.xml, robots.txt
import { createServer, loadEnv } from "vite";
import fs from "node:fs";
import path from "node:path";

const SITE = (process.env.VITE_SITE_URL || loadEnv("production", process.cwd(), "VITE_").VITE_SITE_URL || "").replace(/\/$/, "");
if (!SITE) {
  console.error("VITE_SITE_URL is not set (e.g. https://yourdomain.com). Set it and rebuild.");
  process.exit(1);
}
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { DOCS } = await vite.ssrLoadModule("/src/data/index.js");
const { docSeo, docLd } = await vite.ssrLoadModule("/src/seo.js");
await vite.close();

const dist = path.resolve("dist");
const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const d of DOCS) {
  const seo = docSeo(d);
  const url = SITE + seo.path;
  let h = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(seo.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(seo.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(seo.description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${esc(seo.title)}"`)
    .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${esc(seo.description)}"`)
    .replace("</head>", `<script id="route-ld" type="application/ld+json">${JSON.stringify(docLd(d, SITE)).replace(/</g, "\\u003c")}</script></head>`);
  const dir = path.join(dist, "doctors", d.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h);
}

const urls = ["/", ...DOCS.map((d) => `/doctors/${d.id}`)];
fs.writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`prerendered ${DOCS.length} doctor pages + sitemap + robots`);
