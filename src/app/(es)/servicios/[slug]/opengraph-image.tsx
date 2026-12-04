import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { SERVICIOS, getServicio } from "../data";

export const alt = "Servicios — UXnicorp";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const servicio = getServicio(slug);
  return renderOgCard({ title: servicio?.seo.title ?? "Servicios UXnicorp", kicker: "Servicios" });
}
