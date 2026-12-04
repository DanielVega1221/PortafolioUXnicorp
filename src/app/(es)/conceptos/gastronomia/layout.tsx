import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Concepto Web para Gastronomía",
  description:
    "Demo de concepto web para restaurantes y negocios gastronómicos: branding, menú digital, reservas y estructura UX. Como pensamos antes de diseñar.",
  alternates: {
    canonical: "https://uxnicorp.com/conceptos/gastronomia",
    languages: {
      es: "https://uxnicorp.com/conceptos/gastronomia",
      en: "https://uxnicorp.com/en/conceptos/gastronomia",
      "x-default": "https://uxnicorp.com/conceptos/gastronomia",
    },
  },
  openGraph: {
    title: "Concepto Web para Gastronomía | UXnicorp",
    description:
      "Demo de concepto web para restaurantes y negocios gastronómicos. Branding, menú digital, reservas y estructura UX antes de diseñar.",
    url: "https://uxnicorp.com/conceptos/gastronomia",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
    images: [
      {
        url: "/conceptos/gastronomia/fondo.webp",
        width: 1200,
        height: 630,
        alt: "Concepto web para restaurante — UXnicorp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Concepto Web para Gastronomía | UXnicorp",
    description:
      "Demo de concepto web para restaurantes y negocios gastronómicos: branding, menú digital, reservas, estructura UX y diseño antes de desarrollar.",
    images: ["/conceptos/gastronomia/fondo.webp"],
  },
};

export default function GastronomiaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="breadcrumb-gastronomia" data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: "https://uxnicorp.com" },
              { "@type": "ListItem", position: 2, name: "Concepto Web para Gastronomía" },
            ],
          }} />
      {children}
    </>
  );
}
