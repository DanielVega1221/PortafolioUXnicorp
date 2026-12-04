import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import TransitionLink from "@/components/TransitionLink";
import UXScoreSection from "@/components/UXScoreSection";
import ContactoSection from "@/components/ContactoSection";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

const BASE = "https://uxnicorp.com";
const URL = `${BASE}/ux-score`;
const URL_EN = `${BASE}/en/ux-score`;

export const metadata: Metadata = {
  title: "UX Score: diagnóstico de tu web en 90 segundos",
  description:
    "Cinco preguntas en lenguaje claro y un diagnóstico concreto: dónde se te escapan los clientes y qué arreglar primero. Gratis y sin registro.",
  alternates: {
    canonical: URL,
    languages: { es: URL, en: URL_EN, "x-default": URL },
  },
  openGraph: {
    title: "UX Score: diagnóstico de tu web en 90 segundos | UXnicorp",
    description:
      "Cinco preguntas, un diagnóstico concreto: dónde se te escapan los clientes y qué arreglar primero.",
    url: URL,
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "UX Score: diagnóstico de tu web en 90 segundos | UXnicorp",
    description:
      "Cinco preguntas, un diagnóstico concreto: dónde se te escapan los clientes y qué arreglar primero.",
  },
};

export default function UxScorePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "UX Score: diagnóstico de tu web en 90 segundos",
      description:
        "Herramienta gratuita que, a partir de cinco preguntas en lenguaje claro, entrega un diagnóstico orientativo sobre claridad, confianza, facilidad para avanzar y experiencia en el celular, con acciones priorizadas.",
      inLanguage: "es-AR",
      isPartOf: { "@id": `${BASE}/#website` },
      publisher: { "@id": `${BASE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
        { "@type": "ListItem", position: 2, name: "UX Score", item: URL },
      ],
    },
  ];

  return (
    <>
      <main id="main" tabIndex={-1}
        style={{
          background:
            "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff",
          minHeight: "100vh",
        }}
      >
        <JsonLd id="ux-score-jsonld" data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale="es" />
        </div>
        <div className="mx-auto max-w-[1220px] px-6 pt-10 md:px-8 md:pt-12">
          <nav aria-label="Breadcrumb" style={{ marginBottom: "2.5rem" }}>
            <ol style={{ display: "flex", alignItems: "center", gap: "0.5rem", listStyle: "none", padding: 0, margin: 0, flexWrap: "wrap" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <TransitionLink href="/" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
                  Inicio
                </TransitionLink>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </li>
              <li>
                <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>UX Score</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#974c67]">
              Autoevaluación gratis
            </p>
            <h1 className="mt-4 text-[2.1rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-gray-900 md:text-[3rem]">
              ¿Tu web te está haciendo perder clientes?
            </h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-gray-500">
              Contestá 5 preguntas en lenguaje claro y te decimos dónde se te escapa la gente y qué
              arreglar primero. Sin registro y sin guardar tus respuestas en una base de datos.
            </p>
            <p className="mt-5 max-w-xl rounded-[18px] border border-black/8 bg-white/70 px-4 py-3 text-sm leading-relaxed text-gray-600">
              <span className="font-semibold text-gray-700">Orientativo:</span> el UX Score es un
              diagnóstico a partir de tus propias respuestas. No escanea ni mide tu sitio
              automáticamente y no reemplaza una auditoría UX profesional.
            </p>
          </div>
        </div>

        <UXScoreSection locale="es" />

        <ContactoSection />
      </main>
      <Footer locale="es" />
    </>
  );
}
