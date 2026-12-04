import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Hardware Store Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Hardware Store Management Software", kicker: "Management systems", lang: "en" });
}
