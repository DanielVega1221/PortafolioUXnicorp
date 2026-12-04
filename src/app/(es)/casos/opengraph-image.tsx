import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Proyectos reales";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Landing pages, e-commerce y sistemas en producción.",
    title: "Proyectos reales",
    kicker: "Casos",
  });
}
