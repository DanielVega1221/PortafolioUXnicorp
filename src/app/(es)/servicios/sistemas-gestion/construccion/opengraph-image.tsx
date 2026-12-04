import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Constructoras y Obras";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Constructoras y Obras", kicker: "Sistemas de gestión" });
}
