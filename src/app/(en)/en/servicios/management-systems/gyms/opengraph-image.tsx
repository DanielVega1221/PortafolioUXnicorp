import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Gym Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Gym Management Software", kicker: "Management systems", lang: "en" });
}
