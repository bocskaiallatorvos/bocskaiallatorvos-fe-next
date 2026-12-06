import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Azonnali frissítés: a WordPress tartalom módosításakor ezt kell meghívni
 * (a régi Render build hook helyett).
 *
 *   POST /api/revalidate
 *   Fejléc:  Authorization: Bearer <REVALIDATE_SECRET>
 *            (vagy: x-revalidate-secret: <REVALIDATE_SECRET>)
 *
 * Opcionális JSON törzs: { "tags": ["posts", "pages"] } – ha nincs megadva,
 * minden CMS-adat frissül (a "cms" címke minden lekérdezésen rajta van).
 */

const KNOWN_TAGS = ["cms", "pages", "posts", "partners", "galleries", "prices", "media"];

function isAuthorized(request: Request): boolean {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return false;

  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const provided = bearer || request.headers.get("x-revalidate-secret") || "";

  const a = Buffer.from(provided);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (!process.env.REVALIDATE_SECRET) {
    return NextResponse.json(
      { message: "A REVALIDATE_SECRET nincs beállítva a szerveren." },
      { status: 503 },
    );
  }
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Jogosulatlan kérés." }, { status: 401 });
  }

  let tags: string[] = ["cms"];
  try {
    const body = await request.json();
    if (Array.isArray(body?.tags) && body.tags.length > 0) {
      tags = body.tags.filter((t: unknown): t is string => KNOWN_TAGS.includes(t as string));
    }
  } catch {
    // üres vagy nem JSON törzs: minden CMS-adat frissül
  }
  if (tags.length === 0) tags = ["cms"];

  for (const tag of tags) revalidateTag(tag);
  // Az oldalak (és a sitemap) gyorsítótárát is érvénytelenítjük
  revalidatePath("/", "layout");

  return NextResponse.json({ revalidated: true, tags, at: new Date().toISOString() });
}
