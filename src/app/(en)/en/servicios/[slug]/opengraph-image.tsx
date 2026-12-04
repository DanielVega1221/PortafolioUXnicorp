import { renderOgCard, ogSize, ogContentType } from "@/lib/og";
import { SERVICIOS_EN, getServicioEN } from "../data";

export const alt = "Services — UXnicorp";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return SERVICIOS_EN.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const servicio = getServicioEN(slug);
  return renderOgCard({ title: servicio?.seo.title ?? "UXnicorp services", kicker: "Services", lang: "en" });
}
