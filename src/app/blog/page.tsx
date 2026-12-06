import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import Pagination from "@/components/Pagination";
import { getBlogPostsPage } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("blog", "/blog");
}

export default async function BlogList({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const { items, total, totalPages, currentPage } = await getBlogPostsPage(
    Number(page) || 1,
  );

  return (
    <section
      id="blogPosts"
      className="py-20 min-h-screen bg-gradient-to-b from-brand to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-bold text-brandHeaderColor mb-8 text-center">
            Blog
          </h1>
        </header>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-brandHeaderColor text-lg">
              Jelenleg nincsenek elérhető blog bejegyzések.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {items.map((post, index) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  index={index}
                  page={currentPage}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath="/blog"
              />
            )}

            <div className="mt-12 text-center">
              <p className="text-brandHeaderColor">
                Összesen{" "}
                <span className="font-semibold text-brandColor">{total}</span>{" "}
                blogbejegyzés
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
