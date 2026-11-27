import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageBySlug } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

const SLUG = "adatvedelmi-tajekoztato";

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata(SLUG, `/${SLUG}`);
}

export default async function ContentPage() {
  const page = await getPageBySlug(SLUG);

  if (!page) notFound();

  return (
    <section
      id="contentPage"
      className="pt-20 mb-12 min-h-screen bg-gradient-to-b from-brand to-white mx-auto w-full "
    >
      <article className="section-content max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8 leading-loose">
          <h1
            className=" border-l-4 border-brandButton pl-4 text-4xl md:text-5xl lg:text-6xl font-bold text-brandHeaderColor"
            dangerouslySetInnerHTML={{ __html: page.title.rendered }}
          />
        </header>

        <section
          className="text-gray-700 leading-normal mt-8"
          dangerouslySetInnerHTML={{ __html: page.content.rendered }}
        />
      </article>
    </section>
  );
}
