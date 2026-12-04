import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Veterinary Practice Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Veterinary Practice Management Software", kicker: "Management systems", lang: "en" });
}
