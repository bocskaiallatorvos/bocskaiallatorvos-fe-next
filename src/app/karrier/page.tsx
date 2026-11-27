import type { Metadata } from "next";
import JobsListView from "@/components/jobs/JobsListView";
import { cmsPageMetadata } from "@/lib/seo";

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("karrier", "/karrier");
}

export default function JobsPage() {
  return <JobsListView />;
}
