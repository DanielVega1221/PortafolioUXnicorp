import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "UX Score";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Chequeo orientativo en 2 minutos.",
    title: "UX Score",
    kicker: "Herramienta gratis",
  });
}
