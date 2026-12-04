import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Our story";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Who we are and how we work.",
    title: "Our story",
    kicker: "About us", lang: "en",
  });
}
