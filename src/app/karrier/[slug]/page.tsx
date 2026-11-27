import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JobDetailsView from "@/components/jobs/JobDetailsView";
import { getJobBySlug, jobsList } from "@/data/jobs";
import { SITE_NAME } from "@/lib/cms/config";
import { buildMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return jobsList.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return { title: "Álláshirdetés nem található" };

  return buildMetadata({
    title: `${SITE_NAME} - ${job.title}`,
    description: job.summary,
    path: `/karrier/${slug}`,
  });
}

export default async function JobDetailsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) notFound();

  return <JobDetailsView job={job} />;
}
