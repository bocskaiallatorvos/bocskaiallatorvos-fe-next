import type { Metadata } from "next";
import Pricelists from "@/components/Pricelists";
import { getPrices } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("arlista", "/arlista");
}

export default async function PricelistPage() {
  const priceLists = await getPrices();

  return (
    <div>
      <Pricelists priceLists={priceLists} />
    </div>
  );
}
