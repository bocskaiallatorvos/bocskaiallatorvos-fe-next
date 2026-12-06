import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackToListLink from "@/components/BackToListLink";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import {
  getBlogPostBySlug,
  getBlogPosts,
  getReadTime,
  SITE_NAME,
  stripHtml,
} from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 600;

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "A bejegyzés nem található" };

  return buildMetadata({
    title: `${SITE_NAME} - ${post.title.rendered}`,
    description: stripHtml(post.excerpt.rendered) || undefined,
    image: post.featured_image_url || undefined,
    path: `/blog/${slug}`,
    type: "article",
  });
}

export default async function BlogDetail({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  return (
    <section
      id="blogDetail"
      className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50"
    >
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="pt-20 mb-12 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brandHeaderColor mb-6 leading-tight">
            {post.title.rendered}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brandButton" />
              <time dateTime={post.date_gmt}>
                {new Date(post.date_gmt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-brandButton" />
              <span>{getReadTime(post.content.rendered)}</span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl shadow-2xl mb-12 animate-scaleIn">
            <img
              src={post.featured_image_url}
              alt={post.title.rendered}
              className="w-full h-auto max-h-[600px] object-cover"
            />
          </div>
        </header>

        <div
          className="text-gray-700 leading-relaxed space-y-4 animate-fadeIn"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        <footer className="mt-16 pt-8 border-t border-gray-200">
          <BackToListLink
            basePath="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brandButton text-white rounded-xl hover:bg-brandButtonHover transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            Vissza a blogokhoz
          </BackToListLink>
        </footer>
      </article>
    </section>
  );
}
