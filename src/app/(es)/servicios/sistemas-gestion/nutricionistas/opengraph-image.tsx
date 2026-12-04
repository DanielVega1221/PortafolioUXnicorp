import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Software para Nutricionistas";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({ title: "Software para Nutricionistas", kicker: "Sistemas de gestión" });
}
