import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Construction Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Construction Management Software", kicker: "Management systems", lang: "en" });
}
