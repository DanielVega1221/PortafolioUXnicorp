
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import { SERVICIOS } from "./data";
import { ServicioCard } from "./ServicioCard";
import ServicesFooterCta from "@/components/services/ServicesFooterCta";
import ServicesPageHeader from "@/components/services/ServicesPageHeader";
import ServiciosExtrasSection from "@/components/services/ServiciosExtrasSection";
import IndustriaLinks from "@/components/services/IndustriaLinks";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Landing Pages, E-commerce y Sistemas de Gestión",
  description:
    "Landing pages de conversión, tiendas online y sistemas de gestión a medida. Diseño, desarrollo y estrategia en un solo equipo.",
  alternates: {
    canonical: "https://uxnicorp.com/servicios",
    languages: {
      es: "https://uxnicorp.com/servicios",
      en: "https://uxnicorp.com/en/servicios",
      "x-default": "https://uxnicorp.com/servicios",
    },
  },
  openGraph: {
    title: "Landing Pages, E-commerce y Sistemas de Gestión | UXnicorp",
    description:
      "Landing pages de conversión, tiendas online y sistemas de gestión a medida. Diseño, desarrollo y estrategia en un solo equipo. Conocé precios, tiempos y qué incluye cada servicio.",
    url: "https://uxnicorp.com/servicios",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Landing Pages, E-commerce y Sistemas de Gestión | UXnicorp",
    description:
      "Landing pages de conversión, tiendas online y sistemas de gestión a medida. Diseño, desarrollo y estrategia en un solo equipo. Sin intermediarios ni costos ocultos.",
  },
};

export default function ServiciosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios de Desarrollo Web — UXnicorp",
    url: "https://uxnicorp.com/servicios",
    numberOfItems: SERVICIOS.length,
    itemListElement: SERVICIOS.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.nombre,
        description: s.seo.description,
        url: `https://uxnicorp.com/servicios/${s.slug}`,
        provider: { "@type": "Organization", name: "UXnicorp" },
      },
    })),
  };

  return (
    <main id="main" tabIndex={-1}
      style={{
        background:
          "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff",
        minHeight: "100vh",
      }}
    >
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="es" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">

        <ServicesPageHeader locale="es" />

        <JsonLd id="servicios-jsonld" data={jsonLd} />

        <div className="mb-8">
          <TransitionLink
            href="/servicios/sistemas-gestion"
            className="group relative block overflow-hidden rounded-[1.5rem] border border-white/60 bg-[rgba(224,166,216,0.45)] p-6 shadow-sm backdrop-blur transition-all duration-300 card-lift hover:shadow-lg hover:shadow-[#f37aa6]/10 md:p-8"
          >
            <div className="relative z-10 flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[#b94b8a]">
                Por rubro
              </span>
              <h2 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">
                Sistemas de gestión por rubro
              </h2>
              <p className="max-w-[620px] text-sm text-gray-600 md:text-base">
                Soluciones pensadas para el flujo real de tu rubro: turnos, stock, ventas, facturación y más. Sin licencias por usuario.
              </p>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-gray-900">
                Ver soluciones por rubro
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </TransitionLink>
        </div>

        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gray-400">
            Proyectos web
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {SERVICIOS.map((s) => (
            <ServicioCard key={s.slug} s={s} />
          ))}
          <TransitionLink href="/redisenio-web" className="block no-underline">
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-[1.5rem] border border-white/60 bg-[rgba(244,225,237,0.6)] p-8 shadow-sm backdrop-blur transition-all duration-300 card-lift hover:shadow-lg hover:shadow-[#f37aa6]/10">
              <div style={{ flex: "1 1 280px" }}>
                <h2
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: "#111",
                    margin: "0 0 0.4rem 0",
                  }}
                >
                  Rediseño web
                </h2>
                <p style={{ fontSize: "0.875rem", color: "#4a5568", margin: 0, lineHeight: 1.55 }}>
                  Renová tu web para generar más consultas. UX claro, jerarquía pensada para convertir y sin perder lo que ya funciona.
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
                <span
                  style={{
                    padding: "0.3rem 0.85rem",
                    borderRadius: "0.5rem",
                    background: "rgba(185,75,138,0.12)",
                    border: "1px solid rgba(185,75,138,0.25)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "#b94b8a",
                  }}
                >
                  Desde USD 100
                </span>
                <span
                  style={{
                    padding: "0.3rem 0.85rem",
                    borderRadius: "0.5rem",
                    background: "rgba(255,255,255,0.5)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#4a5568",
                  }}
                >
                  2 - 4 semanas
                </span>
                <span
                  style={{
                    padding: "0.3rem 0.85rem",
                    borderRadius: "0.5rem",
                    background: "rgba(255,255,255,0.5)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#6b7280",
                  }}
                >
                  Presupuesto cerrado
                </span>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: "#6b7280" }}>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </TransitionLink>
        </div>

        <IndustriaLinks locale="es" />

        <ServiciosExtrasSection locale="es" />

        <ServicesFooterCta locale="es" />

      </div>

      <Footer locale="es" />

    </main>
  );
}
 
