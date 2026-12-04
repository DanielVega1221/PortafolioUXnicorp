import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Auto Repair Shop Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Auto Repair Shop Management Software", kicker: "Management systems", lang: "en" });
}
