import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { CASOS, getCaso } from "@/app/_shared/casos/data";

export const alt = "UXnicorp case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return CASOS.map((c) => ({ slug: c.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caso = getCaso(slug);
  return renderOgCard({
    title: caso?.cliente ?? "Case study",
    subtitle: caso?.en?.tipo ?? caso?.tipo,
    kicker: "Case study",
    lang: "en",
  });
}
