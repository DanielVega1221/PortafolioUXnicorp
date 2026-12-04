import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Restaurant Management System";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Restaurant Management System", kicker: "Management systems", lang: "en" });
}
