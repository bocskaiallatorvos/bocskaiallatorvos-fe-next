import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/cms/config";
import { getMediaForIds, getPageBySlug } from "@/lib/cms/queries";

export const DEFAULT_DESCRIPTION =
  "Bocskai Állategészségügyi Centrum - Debrecen közelében Bocskaikertben állatorvosi rendelő, fogászat, bőrgyógyászat, kardiológia, röntgen";

export const DEFAULT_OG_IMAGE =
  "https://api.bocskaiallatorvos.hu/wp-content/uploads/2025/10/bocskai-allategeszsegugyi-centrum-logo.jpg";

interface BuildMetadataInput {
  title?: string;
  description?: string;
  image?: string;
  /** Az oldal útvonala, pl. `/blog/valami` */
  path: string;
  type?: "website" | "article";
}

export function buildMetadata({
  title = SITE_NAME,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_OG_IMAGE,
  path,
  type = "website",
}: BuildMetadataInput): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/**
 * A WordPress oldal SEO-mezőiből (meta_title, meta_description, kiemelt kép)
 * készít metaadatot – ez váltja ki a régi `MetaFetcher` komponenst.
 */
export async function cmsPageMetadata(
  slug: string,
  path: string,
): Promise<Metadata> {
  const page = await getPageBySlug(slug);
  const title = page?.meta?.meta_title?.[0] || undefined;
  const description = page?.meta?.meta_description?.[0] || undefined;

  let image: string | undefined;
  if (page?.featured_media) {
    const [media] = await getMediaForIds([page.featured_media]);
    image = media?.guid?.rendered || undefined;
  }

  return buildMetadata({ title, description, image, path });
}
