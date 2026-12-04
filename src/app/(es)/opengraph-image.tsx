import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Webs pensadas para el negocio detrás";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Diseño, código y estrategia. Argentina.",
    title: "Webs pensadas para el negocio detrás",
    kicker: "Agencia de desarrollo web",
  });
}
