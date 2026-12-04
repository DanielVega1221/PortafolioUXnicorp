import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Dental Practice Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Dental Practice Management Software", kicker: "Management systems", lang: "en" });
}
