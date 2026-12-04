import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Landing Pages, E-commerce & Management Systems";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Landing Pages, E-commerce & Management Systems", kicker: "Services", lang: "en" });
}
