import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Clinic & Medical Practice Management System";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Clinic & Medical Practice Management System", kicker: "Management systems", lang: "en" });
}
