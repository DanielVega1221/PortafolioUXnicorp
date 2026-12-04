import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Custom Management Systems by Industry";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Custom Management Systems by Industry", kicker: "Management systems", lang: "en" });
}
