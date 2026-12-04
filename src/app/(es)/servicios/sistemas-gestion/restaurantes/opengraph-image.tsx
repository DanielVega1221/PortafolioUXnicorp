import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Sistema de Gestión para Restaurantes";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Sistema de Gestión para Restaurantes", kicker: "Sistemas de gestión" });
}
