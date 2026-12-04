import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Hoteles";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Hoteles", kicker: "Sistemas de gestión" });
}
