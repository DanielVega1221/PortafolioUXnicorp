import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Veterinarias";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Veterinarias", kicker: "Sistemas de gestión" });
}
