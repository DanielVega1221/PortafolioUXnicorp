import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "UX Score";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Indicative check in 2 minutes.",
    title: "UX Score",
    kicker: "Free tool", lang: "en",
  });
}
