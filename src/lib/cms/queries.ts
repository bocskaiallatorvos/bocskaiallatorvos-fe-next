import { cache } from "react";
import fallbackJson from "@/data/cms-cache.fallback.json";
import { cmsFetch, cmsFetchAll, cmsPost } from "./client";
import { CATEGORY, ITEMS_PER_PAGE, TEAM_PARENT } from "./config";
import { postToService } from "./transform";
import type {
  ContactPayload,
  PriceList,
  Service,
  WPGallery,
  WPMedia,
  WPPage,
  WPPartner,
  WPPost,
} from "./types";

/**
 * Az oldal összes CMS-adatlekérdezése egy helyen.
 *
 * - Minden függvény szerveroldalon fut (Server Components / route handlerek).
 * - A válaszokat a Next.js adat-gyorsítótára tárolja (ISR, `CMS_REVALIDATE_SECONDS`).
 * - Ha a WordPress nem elérhető, a repóban tárolt tartalék-adatokból dolgozunk
 *   (ugyanúgy, ahogy a régi build-script tette), így a build nem hasal el.
 */

const fallback = fallbackJson as unknown as {
  pages: WPPage[];
  media: WPMedia[];
  posts: WPPost[];
  partners: WPPartner[];
  gallery: WPGallery[];
};

async function withFallback<T>(
  label: string,
  load: () => Promise<T>,
  fallbackValue: T,
): Promise<T> {
  try {
    return await load();
  } catch (err) {
    console.warn(
      `[cms] ${label}: a WordPress lekérés sikertelen, tartalék adat használata (${
        err instanceof Error ? err.message : String(err)
      })`,
    );
    return fallbackValue;
  }
}

const MEDIA_FIELDS = "id,slug,guid,alt_text,caption";

/* ------------------------------------------------------------------ */
/* Nyers adatok                                                        */
/* ------------------------------------------------------------------ */

export const getPages = cache(async (): Promise<WPPage[]> =>
  withFallback(
    "pages",
    () =>
      cmsFetchAll<WPPage>(
        "/pages?_fields=id,parent,menu_order,slug,title,content,meta,featured_media,modified_gmt&orderby=menu_order&order=asc",
        { tags: ["cms", "pages"] },
      ),
    fallback.pages,
  ),
);

export const getPosts = cache(async (): Promise<WPPost[]> =>
  withFallback(
    "posts",
    () =>
      cmsFetchAll<WPPost>(
        "/posts?_fields=meta,id,date_gmt,modified_gmt,title,excerpt,content,slug,categories,tag_names,featured_image_url,menu_order&orderby=menu_order&order=asc",
        { tags: ["cms", "posts"] },
      ),
    fallback.posts,
  ),
);

export const getPartners = cache(async (): Promise<WPPartner[]> =>
  withFallback(
    "partners",
    () => cmsFetch<WPPartner[]>("/partners", { tags: ["cms", "partners"] }),
    fallback.partners,
  ),
);

export const getGalleries = cache(async (): Promise<WPGallery[]> =>
  withFallback(
    "galleries",
    () => cmsFetch<WPGallery[]>("/galleries", { tags: ["cms", "galleries"] }),
    fallback.gallery,
  ),
);

/** Árlisták – nincs tartalék, így hiba esetén az utolsó jó oldal marad érvényben. */
export const getPrices = cache(async (): Promise<PriceList[]> =>
  cmsFetch<PriceList[]>("/prices", { tags: ["cms", "prices"] }),
);

export const getMediaBySlug = cache(
  async (slug: string): Promise<WPMedia | undefined> =>
    withFallback(
      `media:${slug}`,
      async () => {
        const items = await cmsFetch<WPMedia[]>(
          `/media?slug=${encodeURIComponent(slug)}&_fields=${MEDIA_FIELDS}`,
          { tags: ["cms", "media"] },
        );
        return items[0];
      },
      fallback.media.find((m) => m.slug === slug),
    ),
);

export const getMediaByIds = cache(async (idsKey: string): Promise<WPMedia[]> => {
  const ids = idsKey ? idsKey.split(",").map(Number) : [];
  if (ids.length === 0) return [];

  return withFallback(
    "media:ids",
    () =>
      cmsFetchAll<WPMedia>(
        `/media?include=${ids.join(",")}&_fields=${MEDIA_FIELDS}`,
        { tags: ["cms", "media"] },
      ),
    fallback.media.filter((m) => ids.includes(m.id)),
  );
});

/** Kényelmes burkoló: a React `cache` kulcsa szöveg kell legyen, ezért az azonosítókat összefűzzük. */
export function getMediaForIds(ids: number[]): Promise<WPMedia[]> {
  const unique = [...new Set(ids.filter(Boolean))].sort((a, b) => a - b);
  return getMediaByIds(unique.join(","));
}

/* ------------------------------------------------------------------ */
/* Származtatott lekérdezések                                          */
/* ------------------------------------------------------------------ */

/** Az utolsó egyező slug-ú oldal (a régi viselkedéssel megegyezően). */
export async function getPageBySlug(slug: string): Promise<WPPage | undefined> {
  const pages = await getPages();
  return pages.filter((p) => p.slug === slug).slice(-1)[0];
}

export async function getPagesBySlugs(slugs: string[]): Promise<WPPage[]> {
  const pages = await getPages();
  return pages.filter((p) => slugs.includes(p.slug));
}

export async function getPagesByParent(parent: number): Promise<WPPage[]> {
  const pages = await getPages();
  return pages.filter((p) => p.parent === parent);
}

export async function getServices(): Promise<Service[]> {
  const posts = await getPosts();
  return posts
    .filter((p) => p.categories.includes(CATEGORY.SERVICE))
    .map(postToService);
}

export async function getServicesPage(page: number) {
  const services = await getServices();
  const perPage = ITEMS_PER_PAGE.SERVICES;
  const totalPages = Math.max(1, Math.ceil(services.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  const from = (current - 1) * perPage;

  return {
    items: services.slice(from, from + perPage),
    total: services.length,
    totalPages,
    currentPage: current,
  };
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  const services = await getServices();
  return services.find((s) => s.slug === slug);
}

export async function getBlogPosts(): Promise<WPPost[]> {
  const posts = await getPosts();
  return posts
    .filter((p) => p.categories.includes(CATEGORY.BLOG))
    .sort(
      (a, b) => new Date(b.date_gmt).getTime() - new Date(a.date_gmt).getTime(),
    );
}

export async function getBlogPostsPage(page: number) {
  const posts = await getBlogPosts();
  const perPage = ITEMS_PER_PAGE.BLOG;
  const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  const from = (current - 1) * perPage;

  return {
    items: posts.slice(from, from + perPage),
    total: posts.length,
    totalPages,
    currentPage: current,
  };
}

export async function getBlogPostBySlug(slug: string): Promise<WPPost | undefined> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug);
}

export async function getFaqs(): Promise<WPPost[]> {
  const posts = await getPosts();
  return posts.filter((p) => p.categories.includes(CATEGORY.FAQ));
}

export async function getTeamData() {
  const pages = await getPages();
  const bySlug = (slug: string) => pages.find((p) => p.slug === slug);
  const children = (parent: number) => pages.filter((p) => p.parent === parent);

  const doctors = children(TEAM_PARENT.DOCTORS);
  const colleagues = children(TEAM_PARENT.COLLEAGUES);
  const hrColleagues = children(TEAM_PARENT.HR);

  const media = await getMediaForIds(
    [...doctors, ...colleagues, ...hrColleagues].map((p) => p.featured_media),
  );

  return {
    hero: bySlug("rolunk-hero"),
    about: bySlug("rolunk-bemutatkozas"),
    teamSection: bySlug("rolunk-csapatunk"),
    doctorsSection: bySlug("rolunk-allatorvosaink"),
    colleaguesSection: bySlug("rolunk-munkatarsaink"),
    hrSection: bySlug("rolunk-hr"),
    doctors,
    colleagues,
    hrColleagues,
    media,
  };
}

/* ------------------------------------------------------------------ */
/* Írás                                                                */
/* ------------------------------------------------------------------ */

export async function sendContactMail(payload: ContactPayload): Promise<void> {
  await cmsPost("/send-mail", payload);
}
