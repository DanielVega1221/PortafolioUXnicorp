import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { TAGS } from "@/app/_shared/blog/tags";

export const alt = "Tag del blog de UXnicorp";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return TAGS.map((t) => ({ tag: t.slugEs }));
}

export default async function Image({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const pair = TAGS.find((t) => t.slugEs === tag);
  return renderOgCard({
    title: `Artículos sobre ${pair?.labelEs ?? "el blog"}`,
    kicker: "Tag",
  });
}
