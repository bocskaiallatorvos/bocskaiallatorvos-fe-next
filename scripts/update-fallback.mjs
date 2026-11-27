/**
 * A tartalék CMS-adatok (src/data/cms-cache.fallback.json) frissítése.
 *
 * Futtatás:  npm run cms:fallback
 *
 * Erre azért van szükség, hogy ha a WordPress build közben nem elérhető,
 * az oldal akkor is el tudjon készülni (utoljára mentett tartalommal).
 */
import fs from "node:fs";
import path from "node:path";

const API = process.env.CMS_API_URL ?? "https://api.bocskaiallatorvos.hu/wp-json/wp/v2";
const OUT = path.resolve("src/data/cms-cache.fallback.json");
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; BocskaiNext/1.0)",
  Accept: "application/json",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (err) {
      console.warn(`⚠️  ${attempt}/${retries}. próbálkozás sikertelen: ${err.message} (${url})`);
      if (attempt === retries) throw err;
      await sleep(attempt * 2000);
    }
  }
}

async function getAll(endpoint) {
  const sep = endpoint.includes("?") ? "&" : "?";
  const all = [];
  for (let page = 1; ; page++) {
    const res = await getJson(`${API}${endpoint}${sep}per_page=100&page=${page}`);
    const items = await res.json();
    all.push(...items);
    const totalPages = Number(res.headers.get("x-wp-totalpages") ?? 0);
    if (totalPages ? page >= totalPages : items.length < 100) break;
    await sleep(300);
  }
  return all;
}

console.log("➡️  Tartalom letöltése a WordPressből…");

const pages = await getAll(
  "/pages?_fields=id,parent,menu_order,slug,title,content,meta,featured_media,modified_gmt&orderby=menu_order&order=asc",
);
const media = await getAll("/media?_fields=id,slug,guid,alt_text,caption&orderby=id&order=asc");
const posts = await getAll(
  "/posts?_fields=meta,id,date_gmt,modified_gmt,title,excerpt,content,slug,categories,tag_names,featured_image_url,menu_order&orderby=menu_order&order=asc",
);
const partners = await (await getJson(`${API}/partners`)).json();
const gallery = await (await getJson(`${API}/galleries`)).json();

fs.writeFileSync(
  OUT,
  JSON.stringify({ pages, media, posts, partners, gallery, generatedAt: new Date().toISOString() }),
  "utf8",
);

console.log(
  `✅ Kész: ${pages.length} oldal, ${media.length} média, ${posts.length} bejegyzés, ${partners.length} partner, ${gallery.length} galéria → ${path.relative(process.cwd(), OUT)}`,
);
