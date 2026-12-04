import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { TAGS } from "@/app/_shared/blog/tags";

export const alt = "UXnicorp blog tag";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return TAGS.map((t) => ({ tag: t.slugEn }));
}

export default async function Image({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const pair = TAGS.find((t) => t.slugEn === tag);
  return renderOgCard({
    title: `Articles about ${pair?.labelEn ?? "the blog"}`,
    kicker: "Tag",
    lang: "en",
  });
}
