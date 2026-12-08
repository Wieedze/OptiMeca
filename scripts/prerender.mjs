// Pré-rendu statique : génère un vrai HTML (contenu + balises SEO + JSON-LD) pour chaque page,
// lisible par Google et par les robots des IA qui n'exécutent pas le JavaScript.
// Lancé par `npm run build` après `vite build` (client) et `vite build --ssr` (serveur).
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const SITE_URL = "https://optimeca.org";

const { render, routes } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = readFileSync(path.join(dist, "index.html"), "utf8");

const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`meta ${attr}="${key}" introuvable dans index.html`);
  return html.replace(re, `$1${escAttr(value)}$2`);
}

const today = new Date().toISOString().slice(0, 10);

for (const route of routes) {
  const url = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
  let html = template;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escText(route.title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = setMeta(html, "name", "description", route.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:title", route.title);
  html = setMeta(html, "property", "og:description", route.description);
  html = setMeta(html, "name", "twitter:title", route.title);
  html = setMeta(html, "name", "twitter:description", route.description);

  const scripts = route.jsonLd
    .map((o) => `<script type="application/ld+json">${jsonLd(o)}</script>`)
    .join("\n    ");
  if (!html.includes("<!--app-jsonld-->")) throw new Error("marqueur <!--app-jsonld--> introuvable");
  html = html.replace("<!--app-jsonld-->", scripts);

  const appHtml = render(route.path);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  // "/" -> dist/index.html ; "/reprogrammation-moteur-toulouse" -> dist/reprogrammation-moteur-toulouse.html
  // (Cloudflare Pages sert /reprogrammation-moteur-toulouse sans le .html)
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  writeFileSync(path.join(dist, file), html);
  console.log(`✓ ${route.path} -> dist/${file}`);
}

// 404 : Cloudflare Pages sert dist/404.html avec un vrai statut 404.
// Sans ce fichier, Pages renverrait l'accueil pour n'importe quelle URL (mauvais pour le SEO).
{
  let html = readFileSync(path.join(dist, "index.html"), "utf8");
  html = html.replace(/<title>[^<]*<\/title>/, "<title>Page introuvable | Optimeca</title>");
  html = html.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />');
  html = html.replace(/<link rel="canonical"[^>]*>\s*/, "");
  writeFileSync(path.join(dist, "404.html"), html);
  console.log("✓ 404.html");
}

// Sitemap généré à partir des routes (une vraie URL par page, pas d'ancres #).
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === "/" ? "/" : r.path}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log(`✓ sitemap.xml (${routes.length} URLs)`);

rmSync(ssrDir, { recursive: true, force: true });
