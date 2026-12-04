import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Real Estate Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Real Estate Management Software", kicker: "Management systems", lang: "en" });
}
