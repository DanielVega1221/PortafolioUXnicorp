import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Concesionarias";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Concesionarias", kicker: "Sistemas de gestión" });
}
