// Récupère la note, le nombre d'avis, les avis et les photos de la fiche Google Optimeca
// (API Google Places "New") : src/data/google-reviews.json, src/data/google-photos.json et public/photos/google/.
//
// Variables d'environnement (Cloudflare Pages > Settings > Variables and Secrets, ou fichier .env.local en local) :
//   GOOGLE_PLACES_API_KEY  clé API Google Cloud avec "Places API (New)" activée
//   GOOGLE_PLACE_ID        identifiant de la fiche (voir --find ci-dessous)
//   GOOGLE_PHOTOS=1        télécharge aussi les photos de la fiche (désactivé par défaut :
//                          certaines montrent des plaques lisibles, à flouter avant publication)
//
// Trouver le GOOGLE_PLACE_ID :
//   node scripts/fetch-reviews.mjs --find "Optimeca Reprogrammation moteur Rabastens"
//
// Sans clé ou en cas d'erreur, le fichier JSON existant est conservé : le build ne casse jamais.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, renameSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outFile = path.join(root, "src/data/google-reviews.json");
const photosFile = path.join(root, "src/data/google-photos.json");
const photosDir = path.join(root, "public/photos/google");
const MAX_PHOTOS = 8;

// Charge .env.local s'il existe (sans dépendance)
const envFile = path.join(root, ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const KEY = process.env.GOOGLE_PLACES_API_KEY;
const PLACE_ID = process.env.GOOGLE_PLACE_ID;
const API = "https://places.googleapis.com/v1";

async function call(url, fieldMask, init = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": KEY,
      "X-Goog-FieldMask": fieldMask,
      ...(init.headers || {}),
    },
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${body?.error?.message || JSON.stringify(body)}`);
  return body;
}

// Mode recherche : affiche les fiches trouvées et leur identifiant
const findIdx = process.argv.indexOf("--find");
if (findIdx !== -1) {
  if (!KEY) {
    console.error("GOOGLE_PLACES_API_KEY manquante (variable d'environnement ou .env.local).");
    process.exit(1);
  }
  const query = process.argv[findIdx + 1] || "Optimeca Rabastens";
  const data = await call(
    `${API}/places:searchText`,
    "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount",
    { method: "POST", body: JSON.stringify({ textQuery: query, languageCode: "fr" }) },
  );
  for (const p of data.places || []) {
    console.log(`${p.id}  |  ${p.displayName?.text}  |  ${p.formattedAddress}  |  ${p.rating ?? "-"}★ (${p.userRatingCount ?? 0} avis)`);
  }
  if (!data.places?.length) console.log("Aucune fiche trouvée.");
  process.exit(0);
}

if (!KEY || !PLACE_ID) {
  console.log("⚠ avis Google : GOOGLE_PLACES_API_KEY / GOOGLE_PLACE_ID absents, on garde src/data/google-reviews.json");
  process.exit(0);
}

try {
  const place = await call(
    `${API}/places/${encodeURIComponent(PLACE_ID)}?languageCode=fr&regionCode=FR`,
    "rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks,photos",
  );

  const previous = existsSync(outFile) ? JSON.parse(readFileSync(outFile, "utf8")) : {};
  const data = {
    source: "google-places-api",
    fetchedAt: new Date().toISOString(),
    rating: place.rating ?? previous.rating ?? null,
    count: place.userRatingCount ?? previous.count ?? 0,
    mapsUri: place.googleMapsLinks?.placeUri || place.googleMapsUri || previous.mapsUri,
    reviewsUri: place.googleMapsLinks?.reviewsUri || place.googleMapsUri || previous.reviewsUri,
    writeReviewUri: place.googleMapsLinks?.writeAReviewUri || previous.writeReviewUri || null,
    reviews: (place.reviews || [])
      .filter((r) => (r.originalText?.text || r.text?.text || "").trim())
      .map((r) => ({
        author: r.authorAttribution?.displayName || "Client Google",
        authorUri: r.authorAttribution?.uri || null,
        photoUri: r.authorAttribution?.photoUri || null,
        rating: r.rating,
        text: (r.originalText?.text || r.text?.text).trim(),
        relativeTime: r.relativePublishTimeDescription || "",
        publishTime: r.publishTime || null,
      })),
  };

  writeFileSync(outFile, JSON.stringify(data, null, 2) + "\n");
  console.log(`✓ avis Google : ${data.rating}★, ${data.count} avis, ${data.reviews.length} affichés`);

  // Photos de la fiche (téléchargées pour être servies par le site, avec leur auteur).
  // Uniquement avec GOOGLE_PHOTOS=1 : sinon on garde les photos déjà validées dans le repo.
  if (process.env.GOOGLE_PHOTOS !== "1") process.exit(0);
  const photos = [];
  const tmpDir = `${photosDir}.tmp`;
  rmSync(tmpDir, { recursive: true, force: true });
  mkdirSync(tmpDir, { recursive: true });
  for (const [i, ph] of (place.photos || []).slice(0, MAX_PHOTOS).entries()) {
    try {
      const res = await fetch(`${API}/${ph.name}/media?maxWidthPx=1200&key=${KEY}`);
      if (!res.ok) throw new Error(String(res.status));
      const file = `photo-${i + 1}.jpg`;
      writeFileSync(path.join(tmpDir, file), Buffer.from(await res.arrayBuffer()));
      const author = ph.authorAttributions?.[0];
      photos.push({
        src: `/photos/google/${file}`,
        width: Math.min(ph.widthPx || 1200, 1200),
        height: ph.widthPx ? Math.round((ph.heightPx / ph.widthPx) * Math.min(ph.widthPx, 1200)) : 900,
        author: author?.displayName || "Google",
        authorUri: author?.uri || null,
      });
    } catch (e) {
      console.warn(`⚠ photo ${i + 1} ignorée (${e.message})`);
    }
  }
  if (photos.length) {
    rmSync(photosDir, { recursive: true, force: true });
    mkdirSync(path.dirname(photosDir), { recursive: true });
    renameSync(tmpDir, photosDir);
    writeFileSync(photosFile, JSON.stringify(photos, null, 2) + "\n");
    console.log(`✓ photos Google : ${photos.length} téléchargées`);
  } else {
    rmSync(tmpDir, { recursive: true, force: true });
  }
} catch (err) {
  console.warn(`⚠ avis Google : échec de la récupération (${err.message}), on garde le fichier existant`);
}
