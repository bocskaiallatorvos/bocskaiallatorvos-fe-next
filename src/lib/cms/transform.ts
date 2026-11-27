import { split } from "sentence-splitter";
import type { Service, WPPost } from "./types";

function getFirstSentence(text: string): string {
  const sentences = split(text)
    .filter((node) => node.type === "Sentence")
    .map((node) => node.raw.trim());

  return sentences.length > 0 ? sentences[0] : text;
}

export function postToService(post: WPPost): Service {
  return {
    id: post.id,
    title: post.title.rendered,
    description: getFirstSentence(post.excerpt.rendered),
    image_url: post.featured_image_url,
    category: post.tag_names ?? "",
    display_order: post.menu_order,
    detailed_content: post.content?.rendered ?? null,
    slug: post.slug ?? null,
    meta: post.meta,
  };
}

export function getReadTime(html: string): string {
  const wordsPerMinute = 200;
  const words = html.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} perc olvasás`;
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}
