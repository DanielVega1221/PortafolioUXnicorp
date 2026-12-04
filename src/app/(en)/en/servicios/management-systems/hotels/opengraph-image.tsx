import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Hotel Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Hotel Management Software", kicker: "Management systems", lang: "en" });
}
