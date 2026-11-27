import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("kapcsolat", "/kapcsolat");
}

export default function ContactPage() {
  return (
    <div>
      <Contact />
    </div>
  );
}
