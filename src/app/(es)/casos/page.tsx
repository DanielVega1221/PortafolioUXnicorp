import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import TransitionLink from "@/components/TransitionLink";
import { CASOS, getCasoLocalized } from "@/app/_shared/casos/data";
import CasesPageHeader from "@/components/cases/CasesPageHeader";
import CasesFooterCta from "@/components/cases/CasesFooterCta";
import CaseMockup from "@/components/cases/CaseMockup";
import CheckIcon from "@/components/cases/CheckIcon";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Proyectos reales de desarrollo web",
  description:
    "5 proyectos de desarrollo web en Argentina: landing pages, webs institucionales, sistemas de gestión y plataformas web. Sin mockups, sin demos.",
  alternates: {
    canonical: "https://uxnicorp.com/casos",
    languages: {
      es: "https://uxnicorp.com/casos",
      en: "https://uxnicorp.com/en/casos",
      "x-default": "https://uxnicorp.com/casos",
    },
  },
  openGraph: {
    title: "Proyectos reales de desarrollo web | UXnicorp",
    description:
      "5 proyectos reales de desarrollo web: landing pages, webs institucionales, sistemas de gestión y plataformas web. Sin mockups, sin demos.",
    url: "https://uxnicorp.com/casos",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Proyectos reales de desarrollo web | UXnicorp",
    description:
      "5 proyectos reales de desarrollo web: landing pages, webs institucionales, sistemas de gestión y plataformas web.",
  },
};

export default function CasosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Casos de éxito: UXnicorp",
    description: "Proyectos reales de desarrollo web y UX: landing pages, sistemas de gestión, plataformas web y sitios corporativos en Argentina.",
    url: "https://uxnicorp.com/casos",
    numberOfItems: CASOS.length,
    itemListElement: CASOS.map((caso, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: caso.cliente,
        description: caso.problema,
          url: `https://uxnicorp.com/casos/${caso.slug}`,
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
      <JsonLd id="casos-jsonld-es" data={jsonLd} />
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="es" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">

        <CasesPageHeader locale="es" />

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "3rem" }}>
          {CASOS.map((caso, i) => {
            const t = getCasoLocalized(caso, "es");
            return (
            <TransitionLink
              key={caso.slug}
              href={`/casos/${caso.slug}`}
              className="caso-card"
              style={{
                borderRadius: "1.5rem",
                background: caso.bg,
                border: "1px solid rgba(255,255,255,0.6)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <CaseMockup src={caso.imagen} alt={caso.cliente} priority={i === 0} />

              <div
                className="caso-card-content"
                style={{
                  padding: "1.75rem 2rem",
                  display: "grid",
                  gap: "1.75rem",
                  alignItems: "start",
                  flex: 1,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontSize: "0.69rem",
                        fontWeight: 700,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        padding: "0.22rem 0.65rem",
                        borderRadius: "99px",
                        background: "rgba(255,255,255,0.65)",
                        color: caso.acento,
                      }}
                    >
                      {t.tipo}
                    </span>
                    <span
                      style={{
                        fontSize: "0.69rem",
                        fontWeight: 700,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        padding: "0.22rem 0.65rem",
                        borderRadius: "99px",
                        background: "rgba(255,255,255,0.65)",
                        color: "#6b7280",
                      }}
                    >
                      {t.industria}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 800,
                      letterSpacing: "-0.035em",
                      color: "#111",
                      margin: 0,
                      lineHeight: 1.15,
                    }}
                  >
                    {caso.cliente}
                  </h2>
                  <p style={{ fontSize: "0.84rem", lineHeight: 1.65, color: "#4a5568", margin: 0 }}>
                    {t.problema}
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div>
                    <p style={{ fontSize: "0.69rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(0,0,0,0.35)", margin: "0 0 0.75rem 0" }}>
                      Qué hicimos
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {t.queHicimos.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.45rem",
                            fontSize: "0.82rem",
                            lineHeight: 1.5,
                            color: "#374151",
                          }}
                        >
                          <CheckIcon color={caso.acento} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    style={{
                      padding: "1rem 1.1rem",
                      borderRadius: "1rem",
                      background: "rgba(255,255,255,0.55)",
                      border: "1px solid rgba(255,255,255,0.8)",
                    }}
                  >
                    <p style={{ fontSize: "0.69rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: caso.acento, margin: "0 0 0.45rem 0" }}>
                      Resultado
                    </p>
                    <p style={{ fontSize: "0.875rem", fontWeight: 600, lineHeight: 1.6, color: "#111", margin: 0 }}>
                      {t.resultado}
                    </p>
                  </div>
                </div>
              </div>
            </TransitionLink>
            );
          })}
        </div>

        <CasesFooterCta locale="es" />

      </div>

      <Footer locale="es" />

    </main>
  );
}
 
