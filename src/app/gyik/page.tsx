import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import { getFaqs } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("gyik", "/gyik");
}

export default async function FAQPage() {
  const faqs = await getFaqs();

  return (
    <section
      id="faq"
      className="min-h-screen py-24 bg-gradient-to-b from-brand to-white"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-14 animate-fade-in">
          <h1 className="text-4xl font-bold text-brandHeaderColor mb-3">
            Gyakran Ismételt Kérdések
          </h1>
          <p className="text-xl sm:text-2xl text-brandColor max-w-3xl mx-auto leading-relaxed">
            Minden, amit érdemes tudni
          </p>
        </div>

        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
