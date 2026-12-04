import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Sistema para Ferreterías";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Sistema para Ferreterías", kicker: "Sistemas de gestión" });
}
