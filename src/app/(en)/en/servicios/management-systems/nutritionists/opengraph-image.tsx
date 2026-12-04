import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Nutritionist Practice Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Nutritionist Practice Management Software", kicker: "Management systems", lang: "en" });
}
