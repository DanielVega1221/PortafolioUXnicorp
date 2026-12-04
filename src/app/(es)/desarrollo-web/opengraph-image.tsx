import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Desarrollo web en Argentina";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Landing pages, e-commerce y sistemas a medida.",
    title: "Desarrollo web en Argentina",
    kicker: "Por provincia",
  });
}
