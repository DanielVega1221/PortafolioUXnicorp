import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { BLOG_POSTS, getPost } from "../data";

/**
 * Dynamic OG image for each blog post (ES).
 *
 * Title + category come from the post, so every existing and future article
 * gets a branded share card with no manual design work. Next.js wires this to
 * `og:image` and `twitter:image` automatically for the `/blog/[slug]` route.
 */
export const alt = "Artículo del blog de UXnicorp";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOgCard({
    title: post?.title ?? "Blog UXnicorp",
    kicker: post?.category ?? "UXnicorp",
  });
}
