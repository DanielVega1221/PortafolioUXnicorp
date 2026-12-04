import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Estudios Jurídicos";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Estudios Jurídicos", kicker: "Sistemas de gestión" });
}
