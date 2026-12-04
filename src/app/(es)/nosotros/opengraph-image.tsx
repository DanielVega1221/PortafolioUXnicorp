import { renderOgCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "Nuestra historia";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgCard({
    subtitle: "Quiénes somos y cómo trabajamos.",
    title: "Nuestra historia",
    kicker: "Nosotros",
  });
}
