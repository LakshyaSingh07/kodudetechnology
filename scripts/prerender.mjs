// Prerenders every route to static HTML (real content + per-page <head>) and
// writes sitemap.xml. Runs after `vite build` and `vite build --ssr`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE_URL = "https://kodude.app";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const { render, routes } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
);

const renderPage = (url) => {
  const { html, head } = render(url);
  return template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
};

const outFile = (url) =>
  url === "/" ? path.join(dist, "index.html") : path.join(dist, `${url.replace(/^\//, "")}.html`);

let count = 0;
for (const route of routes) {
  const file = outFile(route.path);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, renderPage(route.path));
  count++;
}

// Real 404 page (served by Vercel with a 404 status for unknown URLs)
fs.writeFileSync(path.join(dist, "404.html"), renderPage("/__not-found__"));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === "/" ? "/" : r.path}</loc>
    <lastmod>${r.lastmod ?? today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
);

console.log(`✓ Prerendered ${count} routes + 404.html, wrote sitemap.xml (${routes.length} URLs)`);
