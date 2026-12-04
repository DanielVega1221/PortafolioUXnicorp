import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Car Dealership Management Software";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Car Dealership Management Software", kicker: "Management systems", lang: "en" });
}
