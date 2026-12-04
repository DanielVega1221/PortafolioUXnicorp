import type { Metadata } from "next";
import { AppShell } from "@/app/AppShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://uxnicorp.com"),
  title: {
    template: "%s | UXnicorp",
    default: "UXnicorp — Agencia de Desarrollo Web y UX en Argentina",
  },
  description:
    "UXnicorp | Hablás directamente con quienes construyen. Diseño y desarrollo web a medida para pymes argentinas. Webs y sistemas que generan consultas.",
  authors: [{ name: "UXnicorp", url: "https://uxnicorp.com" }],
  creator: "UXnicorp",
  publisher: "UXnicorp",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://uxnicorp.com",
    siteName: "UXnicorp",
    title: "UXnicorp — Agencia de Desarrollo Web y UX en Argentina",
    description:
      "Diseño y desarrollo web con criterio. Entendemos tu negocio antes de diseñar. Presupuesto claro, comunicación directa, sin intermediarios.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1343,
        height: 633,
        alt: "UXnicorp — Agencia de Desarrollo Web Argentina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UXnicorp — Agencia de Desarrollo Web y UX en Argentina",
    description:
      "Diseño y desarrollo web con criterio. Entendemos tu negocio antes de diseñar. Presupuesto claro, comunicación directa, sin intermediarios.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://uxnicorp.com",
    languages: {
      "es": "https://uxnicorp.com",
      "en": "https://uxnicorp.com/en",
      "x-default": "https://uxnicorp.com",
    },
  },
};

export default function EsRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell lang="es">{children}</AppShell>;
}
