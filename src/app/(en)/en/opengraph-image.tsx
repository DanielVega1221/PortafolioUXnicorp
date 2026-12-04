import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Websites focused on the business behind them";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Design, code and strategy. Argentina.",
    title: "Websites focused on the business behind them",
    kicker: "Web & UX agency", lang: "en",
  });
}
