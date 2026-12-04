import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { BLOG_POSTS_EN, getPostEN } from "../data";

/**
 * Dynamic OG image for each blog post (EN).
 *
 * Title + category come from the post, so every existing and future article
 * gets a branded share card with no manual design work. Next.js wires this to
 * `og:image` and `twitter:image` automatically for the `/en/blog/[slug]` route.
 */
export const alt = "UXnicorp blog post";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return BLOG_POSTS_EN.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostEN(slug);
  return renderOgCard({
    title: post?.title ?? "UXnicorp Blog",
    kicker: post?.category ?? "UXnicorp",
    lang: "en",
  });
}
