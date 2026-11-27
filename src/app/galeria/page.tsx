import type { Metadata } from "next";
import Gallery from "@/components/gallery/Gallery";
import { getGalleries } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("galeria", "/galeria");
}

export default async function GalleryPage() {
  const galleries = await getGalleries();

  return (
    <div>
      <Gallery groups={galleries} />
    </div>
  );
}
