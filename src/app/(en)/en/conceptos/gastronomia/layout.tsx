import type { Metadata } from "next";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Web Concept for Restaurants & Food Businesses",
  description:
    "A web concept demo for restaurants and food businesses: branding, digital menu, reservations and UX structure. An example of how we think before we design.",
  alternates: {
    canonical: "https://uxnicorp.com/en/conceptos/gastronomia",
    languages: {
      es: "https://uxnicorp.com/conceptos/gastronomia",
      en: "https://uxnicorp.com/en/conceptos/gastronomia",
      "x-default": "https://uxnicorp.com/conceptos/gastronomia",
    },
  },
  openGraph: {
    title: "Web Concept for Restaurants & Food Businesses | UXnicorp",
    description:
      "A web concept demo for restaurants and food businesses: branding, digital menu, reservations and UX structure before design.",
    url: "https://uxnicorp.com/en/conceptos/gastronomia",
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
    images: [
      {
        url: "/conceptos/gastronomia/fondo.webp",
        width: 1200,
        height: 630,
        alt: "Web concept for restaurant — UXnicorp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Concept for Restaurants & Food Businesses | UXnicorp",
    description:
      "A web concept demo for restaurants and food businesses: branding, digital menu, reservations, UX structure and design before development.",
    images: ["/conceptos/gastronomia/fondo.webp"],
  },
};

export default function GastronomiaENLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd id="breadcrumb-gastronomia-en" data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://uxnicorp.com/en" },
              { "@type": "ListItem", position: 2, name: "Web Concept for Food Businesses" },
            ],
          }} />
      {children}
    </>
  );
}

