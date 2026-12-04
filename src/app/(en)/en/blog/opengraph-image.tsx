import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Web development, SEO & UX";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "No fluff — backed by real project data.",
    title: "Web development, SEO & UX",
    kicker: "Blog", lang: "en",
  });
}
