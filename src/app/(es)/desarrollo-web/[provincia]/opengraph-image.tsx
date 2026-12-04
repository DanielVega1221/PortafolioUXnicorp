import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { PROVINCIAS } from "../data";

export const alt = "Desarrollo web por provincia — UXnicorp";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return PROVINCIAS.map((p) => ({ provincia: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ provincia: string }> }) {
  const { provincia } = await params;
  const p = PROVINCIAS.find((x) => x.slug === provincia);
  return renderOgCard({
    title: p?.seoTitle ?? "Desarrollo web en Argentina",
    kicker: "Desarrollo web",
    subtitle: "Landing pages, e-commerce y sistemas a medida.",
  });
}
