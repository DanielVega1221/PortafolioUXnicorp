import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Desarrollo web, SEO y UX";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Artículos sin humo, con datos reales de proyectos.",
    title: "Desarrollo web, SEO y UX",
    kicker: "Blog",
  });
}
