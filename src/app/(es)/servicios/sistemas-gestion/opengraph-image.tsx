import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Sistemas de Gestión a medida por industria";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Sistemas de Gestión a medida por industria", kicker: "Sistemas de gestión" });
}
