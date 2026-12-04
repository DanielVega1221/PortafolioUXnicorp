import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Talleres Mecánicos";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Talleres Mecánicos", kicker: "Sistemas de gestión" });
}
