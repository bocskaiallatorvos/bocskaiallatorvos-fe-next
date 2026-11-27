import type { MetadataRoute } from "next";
import { CATEGORY, SITE_URL } from "@/lib/cms/config";
import { getPages, getPosts } from "@/lib/cms/queries";

export const revalidate = 3600;

function lastModified(modifiedGmt?: string): Date | undefined {
  return modifiedGmt ? new Date(`${modifiedGmt}Z`) : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts] = await Promise.all([getPages(), getPosts()]);

  // Csak azok az oldalak kerülnek be, amelyeknél a CMS-ben a "sitemap" mező "igen"
  const pageUrls: MetadataRoute.Sitemap = pages
    .filter((p) => p.meta?.sitemap?.includes("igen"))
    .map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      lastModified: lastModified(p.modified_gmt),
    }));

  const postUrls: MetadataRoute.Sitemap = posts.flatMap((p) => {
    if (p.categories.includes(CATEGORY.SERVICE)) {
      return [
        {
          url: `${SITE_URL}/szolgaltatasok/${p.slug}`,
          lastModified: lastModified(p.modified_gmt),
        },
      ];
    }
    if (p.categories.includes(CATEGORY.BLOG)) {
      return [
        {
          url: `${SITE_URL}/blog/${p.slug}`,
          lastModified: lastModified(p.modified_gmt),
        },
      ];
    }
    return [];
  });

  return [...pageUrls, ...postUrls];
}
