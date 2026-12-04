import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Law Firm Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Law Firm Management Software", kicker: "Management systems", lang: "en" });
}
