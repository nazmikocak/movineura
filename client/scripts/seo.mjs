// `vite build` sonrasında çalışır: dist/ içine sitemap.xml, robots.txt ve 404.html yazar.
import { readFile, writeFile } from "node:fs/promises";
import { loadEnv } from "vite";

const env = loadEnv("production", process.cwd(), "VITE_");
const siteUrl = (env.VITE_SITE_URL ?? "http://localhost:5173").replace(/\/$/, "");
const apiBase = env.VITE_API_BASE ?? "http://localhost:8000";

// Botların ziyareti film başına TMDb/OMDb isteği doğurur ve OMDb'nin günlük sınırı var;
// bu yüzden katalogun tamamı değil, en çok oy alan filmler listelenir.
const MOVIE_LIMIT = 1000;
// Render uykudaysa ilk yanıt bir dakikaya yaklaşabilir
const API_TIMEOUT_MS = 90_000;

async function fetchMovieIds() {
  try {
    const res = await fetch(`${apiBase}/api/movies/ids?n=${MOVIE_LIMIT}`, {
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[seo] Film listesi alınamadı (${err.message}); site haritası filmler olmadan yazılıyor.`);
    return [];
  }
}

// Tür anahtarları tek yerde kalsın diye arayüzün sabitinden okunur
const genresSource = await readFile("src/constants/genres.ts", "utf8");
const genres = [...genresSource.matchAll(/^ {2}"?([\w-]+)"?: "/gm)].map((m) => m[1]);
if (genres.length === 0) throw new Error("genres.ts içinde tür bulunamadı");

const movieIds = await fetchMovieIds();
const paths = [
  "/",
  "/recommend",
  "/dataset",
  ...genres.map((g) => `/category/${g}`),
  ...movieIds.map((id) => `/movie/${id}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join("\n")}
</urlset>
`;
await writeFile("dist/sitemap.xml", sitemap);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

// Vercel eşleşmeyen adreslerde bu dosyayı 404 koduyla sunar; içeriği NotFoundPage çizer
const html = await readFile("dist/index.html", "utf8");
await writeFile("dist/404.html", html.replace("</title>", '</title>\n    <meta name="robots" content="noindex" />'));

console.log(`[seo] sitemap.xml: ${paths.length} adres (${movieIds.length} film)`);
