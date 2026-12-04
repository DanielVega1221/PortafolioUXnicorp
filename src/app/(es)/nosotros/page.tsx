
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import NosotrosPageHeader from "@/components/nosotros/NosotrosPageHeader";
import FilosofiaSection from "@/components/nosotros/FilosofiaSection";
import LaParteHumanaSection from "@/components/nosotros/LaParteHumanaSection";
import NosotrosCta from "@/components/nosotros/NosotrosCta";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Nuestra Historia",
  description:
    "Conocé cómo nació UXnicorp, la filosofía que nos mueve y por qué elegimos trabajar con honestidad y cercanía junto a cada cliente.",
  alternates: {
    canonical: "https://uxnicorp.com/nosotros",
    languages: {
      es: "https://uxnicorp.com/nosotros",
      en: "https://uxnicorp.com/en/about",
      "x-default": "https://uxnicorp.com/nosotros",
    },
  },
  openGraph: {
  title: "Nuestra Historia | UXnicorp",
    description:
      "Conocé cómo nació UXnicorp, la filosofía que nos mueve y por qué elegimos trabajar con honestidad y cercanía junto a cada cliente.",
    url: "https://uxnicorp.com/nosotros",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuestra Historia | UXnicorp",
    description:
      "Cómo nació UXnicorp, la filosofía que nos mueve y por qué elegimos trabajar con honestidad y cercanía junto a cada cliente.",
  },
};

export default function NosotrosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Nuestra Historia — UXnicorp",
    description:
      "Cómo nació UXnicorp, la filosofía que nos mueve y por qué elegimos trabajar con honestidad y cercanía.",
    url: "https://uxnicorp.com/nosotros",
    inLanguage: "es-AR",
    publisher: {
      "@type": "Organization",
      name: "UXnicorp",
      url: "https://uxnicorp.com",
      logo: {
        "@type": "ImageObject",
        url: "https://uxnicorp.com/brand/logo.png",
      },
    },
  };

  return (
    <main id="main" tabIndex={-1}
      style={{
        background:
          "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff",
        minHeight: "100vh",
      }}
    >
      <JsonLd id="nosotros-jsonld-es" data={jsonLd} />

      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="es" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
        <NosotrosPageHeader locale="es" />
      </div>

      <FilosofiaSection locale="es" />
      <LaParteHumanaSection locale="es" />
      <NosotrosCta locale="es" />
      <Footer locale="es" />
    </main>
  );
}
