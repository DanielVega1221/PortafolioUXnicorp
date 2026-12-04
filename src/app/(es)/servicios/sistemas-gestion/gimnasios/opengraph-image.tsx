import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Gimnasios";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Gimnasios", kicker: "Sistemas de gestión" });
}
