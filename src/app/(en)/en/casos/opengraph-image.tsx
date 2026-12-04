import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Real projects";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Landing pages, e-commerce & systems in production.",
    title: "Real projects",
    kicker: "Case studies", lang: "en",
  });
}
