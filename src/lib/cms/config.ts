/**
 * A CMS (WordPress) és az oldal központi beállításai.
 * Minden más modul innen veszi az URL-eket és az azonosítókat.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bocskaiallatorvos.hu"
).replace(/\/$/, "");

export const SITE_NAME = "Bocskai Állategészségügyi Centrum";

export const CMS_API_URL = (
  process.env.CMS_API_URL ?? "https://api.bocskaiallatorvos.hu/wp-json/wp/v2"
).replace(/\/$/, "");

export const CMS_REVALIDATE_SECONDS = Number(
  process.env.CMS_REVALIDATE_SECONDS ?? 600,
);

/** WordPress kategória-azonosítók */
export const CATEGORY = {
  SERVICE: 3,
  BLOG: 8,
  FAQ: 9,
} as const;

/** A "Rólunk" oldal almenüinek szülő-oldal azonosítói */
export const TEAM_PARENT = {
  DOCTORS: 187,
  COLLEAGUES: 204,
  HR: 431,
} as const;

export const ITEMS_PER_PAGE = {
  SERVICES: 12,
  BLOG: 4,
} as const;
