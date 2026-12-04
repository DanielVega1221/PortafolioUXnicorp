import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { CASOS, getCaso } from "@/app/_shared/casos/data";

export const alt = "Caso real de UXnicorp";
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
    title: caso?.cliente ?? "Proyecto real",
    subtitle: caso?.tipo,
    kicker: "Caso",
  });
}
