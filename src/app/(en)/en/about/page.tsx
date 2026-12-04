
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import NosotrosPageHeader from "@/components/nosotros/NosotrosPageHeader";
import FilosofiaSection from "@/components/nosotros/FilosofiaSection";
import LaParteHumanaSection from "@/components/nosotros/LaParteHumanaSection";
import NosotrosCta from "@/components/nosotros/NosotrosCta";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn how UXnicorp was born, the philosophy behind our work and why we chose to work with honesty and closeness alongside every client.",
  alternates: {
    canonical: "https://uxnicorp.com/en/about",
    languages: {
      en: "https://uxnicorp.com/en/about",
      es: "https://uxnicorp.com/nosotros",
      "x-default": "https://uxnicorp.com/nosotros",
    },
  },
  openGraph: {
  title: "Our Story | UXnicorp",
    description:
      "Learn how UXnicorp was born, the philosophy behind our work and why we chose to work with honesty and closeness alongside every client.",
    url: "https://uxnicorp.com/en/about",
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | UXnicorp",
    description:
      "Learn how UXnicorp was born, the philosophy behind our work and why we chose honesty and closeness alongside every client.",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Our Story — UXnicorp",
    description:
      "How UXnicorp was born, the philosophy behind our work and why we chose to work with honesty and closeness.",
    url: "https://uxnicorp.com/en/about",
    inLanguage: "en-US",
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
      <JsonLd id="about-jsonld-en" data={jsonLd} />

      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="en" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
        <NosotrosPageHeader locale="en" />
      </div>

      <FilosofiaSection locale="en" />
      <LaParteHumanaSection locale="en" />
      <NosotrosCta locale="en" />
      <Footer locale="en" />
    </main>
  );
}

