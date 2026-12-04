import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Concepto Web para Arquitectura",
  description:
    "Demo de concepto web para estudios de arquitectura: branding, tipografía, paleta de color y estructura UX. Como pensamos antes de diseñar.",
  alternates: {
    canonical: "https://uxnicorp.com/conceptos/arquitectura",
    languages: {
      es: "https://uxnicorp.com/conceptos/arquitectura",
      en: "https://uxnicorp.com/en/conceptos/arquitectura",
      "x-default": "https://uxnicorp.com/conceptos/arquitectura",
    },
  },
  openGraph: {
    title: "Concepto Web para Arquitectura | UXnicorp",
    description:
      "Demo de concepto web para estudios de arquitectura. Branding, tipografía, paleta de color y estructura UX antes de diseñar.",
    url: "https://uxnicorp.com/conceptos/arquitectura",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
    images: [
      {
        url: "/conceptos/arq/fondoARQ.webp",
        width: 1200,
        height: 630,
        alt: "Concepto web para estudio de arquitectura — UXnicorp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Concepto Web para Arquitectura | UXnicorp",
    description:
      "Demo de concepto web para estudios de arquitectura: branding, tipografía, paleta de color, estructura UX y diseño antes de desarrollar.",
    images: ["/conceptos/arq/fondoARQ.webp"],
  },
};

export default function ArquitecturaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="breadcrumb-arquitectura" data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: "https://uxnicorp.com" },
              { "@type": "ListItem", position: 2, name: "Concepto Web para Arquitectura" },
            ],
          }} />
      {children}
    </>
  );
}
