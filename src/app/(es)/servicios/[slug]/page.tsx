
import JsonLd from "@/components/JsonLd";
import TransitionLink from "@/components/TransitionLink";
import TrackedLink from "@/components/analytics/TrackedLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICIOS, getServicio } from "../data";
import { CASOS } from "@/app/_shared/casos/data";
import { GA_EVENTS } from "@/lib/analytics";
import { PriceDisplay } from "@/app/_shared/servicios/PriceDisplay";
import { CurrencyToggle } from "@/app/_shared/servicios/CurrencyToggle";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";
import FaqBlock from "@/components/FaqBlock";
import IndustriaLinks from "@/components/services/IndustriaLinks";
import ContactoSection from "@/components/ContactoSection";

/** Which case studies best prove each service. */
const CASOS_RELACIONADOS: Record<string, string[]> = {
  "landing-page": ["glam-at-nails", "smarthome", "electropower"],
  ecommerce: ["glam-at-nails"],
  "sistemas-apps": ["sistema-prestamos"],
};

/** Context handed to the contact form so the lead arrives already identified. */
const CONTACTO_POR_SERVICIO: Record<string, { tipo: string; mensaje: string }> = {
  "landing-page": { tipo: "Landing Page", mensaje: "Hola, me interesa una landing page a medida." },
  ecommerce: { tipo: "E-commerce", mensaje: "Hola, me interesa una tienda online a medida." },
  "sistemas-apps": { tipo: "Sistema de Gestión", mensaje: "Hola, me interesa un sistema a medida para mi negocio." },
};

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const servicio = getServicio(slug);
  if (!servicio) return { robots: { index: false, follow: false } };
  const canonicalUrl = `https://uxnicorp.com/servicios/${slug}`;
  return {
    title: servicio.seo.title,
    description: servicio.seo.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "es": canonicalUrl,
        "en": `https://uxnicorp.com/en/servicios/${slug}`,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      title: servicio.seo.title + " | UXnicorp",
      description: servicio.seo.description,
      url: canonicalUrl,
      type: "website",
      locale: "es_AR",
      siteName: "UXnicorp",
    },
    twitter: {
      card: "summary_large_image",
      title: servicio.seo.title + " | UXnicorp",
      description: servicio.seo.description,
    },
  };
}

function CheckIcon({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0, marginTop: "0.1rem" }}>
      <circle cx="7.5" cy="7.5" r="6.5" fill={color} fillOpacity="0.15" />
      <path d="M4.75 7.5l2 2L10.25 5.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ flexShrink: 0, marginTop: "0.1rem" }}>
      <path d="M5 5l5 5M10 5l-5 5" stroke="rgba(0,0,0,0.3)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default async function ServicioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) notFound();

  const siblings = SERVICIOS.filter((x) => x.slug !== s.slug);

  const casosRelacionados = (CASOS_RELACIONADOS[s.slug] ?? [])
    .map((slug) => CASOS.find((c) => c.slug === slug))
    .filter((c): c is (typeof CASOS)[number] => Boolean(c));

  // Prices use "." (ES) or "," (EN) as the thousands separator, so strip both
  // before extracting the numbers: "USD 900 – 1,500" must yield 900 and 1500.
  const priceNumbers = s.precioUSD.replace(/[,.]/g, "").match(/\d+/g) ?? [];
  const minPrice = priceNumbers[0] ? Number(priceNumbers[0]) : undefined;
  const maxPrice = priceNumbers[1] ? Number(priceNumbers[1]) : minPrice;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.nombre,
      description: s.descripcion,
      url: `https://uxnicorp.com/servicios/${s.slug}`,
      provider: { "@type": "Organization", name: "UXnicorp", url: "https://uxnicorp.com" },
      areaServed: { "@type": "Country", name: "Argentina" },
      category: "Web Development",
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice,
          maxPrice,
          priceCurrency: "USD",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://uxnicorp.com" },
        { "@type": "ListItem", position: 2, name: "Servicios", item: "https://uxnicorp.com/servicios" },
        { "@type": "ListItem", position: 3, name: s.nombre, item: `https://uxnicorp.com/servicios/${s.slug}` },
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
      <JsonLd id={`service-jsonld-${s.slug}`} data={jsonLd} />
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="es" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <TransitionLink href="/" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
            Inicio
          </TransitionLink>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <TransitionLink href="/servicios" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
            Servicios
          </TransitionLink>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>{s.nombre}</span>
          </div>
          <CurrencyToggle />
        </div>

        <div
          style={{
            borderRadius: "1.5rem",
            padding: "2.5rem 2.75rem",
            background: s.bg,
            border: "1px solid rgba(255,255,255,0.6)",
            boxShadow: "0 2px 20px rgba(0,0,0,0.05)",
            marginBottom: "2rem",
          }}
        >
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: s.acento, marginBottom: "0.75rem" }}>
            Servicio
          </p>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "#111",
              margin: "0 0 1rem 0",
              lineHeight: 1.1,
            }}
          >
            {s.h1}
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#374151", maxWidth: "640px", margin: "0 0 1.5rem 0" }}>
            {s.descripcion}
          </p>
          <PriceDisplay
            precioUSD={s.precioUSD}
            precioARS={s.precioARS}
            tiempo={s.tiempo}
            acento={s.acento}
            cuotas={s.cuotas}
          />
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <TrackedLink
              href="#contacto"
              event={GA_EVENTS.serviceCta}
              eventParams={{ service: s.slug, location: "hero" }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.75rem 1.6rem",
                borderRadius: "0.875rem",
                background: "linear-gradient(135deg, #F37AA6 0%, #E0A6D8 100%)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.9rem",
                textDecoration: "none",
                boxShadow: "0 4px 18px rgba(243,122,166,0.28)",
              }}
            >
              Pedir presupuesto
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </TrackedLink>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem 1.4rem", marginTop: "1.4rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
            {["5 casos reales publicados", "Respuesta el mismo día", "Sin intermediarios"].map((item) => (
              <span
                key={item}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem", fontWeight: 600, color: "#4b5563" }}
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7.5l3 3 6-7" stroke={s.acento} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </span>
            ))}
          </div>
          <div style={{ marginTop: "1.25rem", borderRadius: "0.9rem", padding: "0.85rem 1rem", background: "rgba(255,255,255,0.55)", border: "1px solid rgba(0,0,0,0.06)" }}>
            <p style={{ fontSize: "0.78rem", lineHeight: 1.65, color: "#4b5563", margin: 0 }}>
              <span style={{ fontWeight: 700, color: "#374151" }}>Nota:</span> Los precios y alcances son orientativos. Cada proyecto se ajusta a las necesidades de tu negocio y requiere una reunión previa para definir el enfoque, el alcance y la propuesta final.
            </p>
          </div>
        </div>

        <div
          className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <div
            style={{
              borderRadius: "1.25rem",
              padding: "2rem 2.25rem",
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.65)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              backdropFilter: "blur(8px)",
            }}
          >
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: s.acento, marginBottom: "1.25rem" }}>
              Proceso
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              {s.etapas.map((e) => (
                <div key={e.num} style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                  <span
                    style={{
                      flexShrink: 0,
                      width: "1.75rem",
                      height: "1.75rem",
                      borderRadius: "0.5rem",
                      background: "rgba(255,255,255,0.7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.6rem",
                      fontWeight: 800,
                      color: s.acento,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {e.num}
                  </span>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "0.875rem", color: "#111", margin: "0 0 0.2rem 0" }}>{e.titulo}</p>
                    <p style={{ fontSize: "0.8rem", lineHeight: 1.6, color: "#4a5568", margin: 0 }}>{e.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              borderRadius: "1.25rem",
              padding: "2rem 2.25rem",
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.65)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
              backdropFilter: "blur(8px)",
            }}
          >
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: s.acento, marginBottom: "1.25rem" }}>
              Incluye
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.75rem 0", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {s.incluye.map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.84rem", color: "#1a1a1a", lineHeight: 1.45 }}>
                  <CheckIcon color={s.acento} />
                  {item}
                </li>
              ))}
            </ul>

            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(0,0,0,0.32)", marginBottom: "0.75rem" }}>
              No incluye
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {s.noIncluye.map((item) => (
                <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.8rem", color: "rgba(0,0,0,0.42)", lineHeight: 1.45 }}>
                  <CrossIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            borderRadius: "1.5rem",
            padding: "2rem 2.25rem",
            background: "rgba(219,201,201,0.35)",
            border: "1px solid rgba(255,255,255,0.65)",
            boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
            backdropFilter: "blur(8px)",
            marginBottom: "2rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1.25rem" }}>
            <div>
              <p style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a5050", margin: "0 0 0.4rem 0" }}>
                Mantenimiento mensual
              </p>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#111", margin: "0 0 0.5rem 0", letterSpacing: "-0.03em" }}>
                Plan Cuidado
              </h2>
              <p style={{ fontSize: "0.84rem", color: "#4a5568", lineHeight: 1.55, margin: 0, maxWidth: "480px" }}>
                Actualizaciones, backups y soporte técnico continuo para mantener tu sitio funcionando de forma estable mes a mes.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.2rem" }}>
              <span style={{ padding: "0.35rem 0.9rem", borderRadius: "0.6rem", background: "rgba(138,80,80,0.12)", fontSize: "0.95rem", fontWeight: 800, color: "#8a5050" }}>
                $30.000 ARS/mes
              </span>
              <span style={{ fontSize: "0.72rem", color: "#6b7280" }}>aprox. 20 USD/mes</span>
              {s.slug === "sistemas-apps" && (
                <span style={{ fontSize: "0.68rem", color: "#b06060", marginTop: "0.15rem" }}>
                  * El precio puede variar según el alcance del sistema.
                </span>
              )}
            </div>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.25rem 0", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            {["Actualizaciones de contenido", "Backups automáticos", "Soporte técnico prioritario"].map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontSize: "0.82rem", color: "#374151" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <circle cx="6.5" cy="6.5" r="5.5" fill="rgba(138,80,80,0.12)" />
                  <path d="M4 6.5l1.75 1.75L9 4.5" stroke="#8a5050" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <TrackedLink
            href="#contacto"
            event={GA_EVENTS.maintenanceCta}
            eventParams={{ service: s.slug, location: "plan_cuidado" }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.55rem 1.1rem",
              borderRadius: "0.75rem",
              background: "rgba(138,80,80,0.1)",
              fontSize: "0.84rem",
              fontWeight: 700,
              color: "#8a5050",
              textDecoration: "none",
            }}
          >
            Consultanos sobre este plan
            <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M2 5.5h7M6 3l2.5 2.5L6 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </TrackedLink>
        </div>



        {siblings.length > 0 && (
          <div style={{ marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b7280", marginBottom: "0.875rem" }}>
              También ofrecemos
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {siblings.map((sb) => (
                <TransitionLink
                  key={sb.slug}
                  href={`/servicios/${sb.slug}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.55rem 1.1rem",
                    borderRadius: "0.75rem",
                    background: sb.bg,
                    border: "1px solid rgba(255,255,255,0.65)",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: "#111",
                    textDecoration: "none",
                  }}
                >
                  {sb.nombre}
                  <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path d="M2 5.5h7M6 3l2.5 2.5L6 8" stroke={sb.acento} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </TransitionLink>
              ))}
            </div>
          </div>
        )}

        {s.slug === "sistemas-apps" && <IndustriaLinks locale="es" />}

        {casosRelacionados.length > 0 && (
          <div className="mb-8">
            <p style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#6b7280", marginBottom: "0.875rem" }}>
              Casos relacionados
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {casosRelacionados.map((c) => (
                <TrackedLink
                  key={c.slug}
                  href={`/casos/${c.slug}`}
                  event={GA_EVENTS.secondaryCta}
                  eventParams={{ location: "service_case", service: s.slug, case: c.slug }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.6rem 1.15rem",
                    borderRadius: "0.75rem",
                    background: c.bg,
                    border: "1px solid rgba(255,255,255,0.65)",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: "#111",
                    textDecoration: "none",
                  }}
                >
                  {c.cliente} · {c.tipo}
                  <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" fill="none">
                    <path d="M2 5.5h7M6 3l2.5 2.5L6 8" stroke={c.acento} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </TrackedLink>
              ))}
            </div>
          </div>
        )}

        <FaqBlock items={s.faq} accent={s.acento} />

        <p className="mt-8 text-[0.75rem] text-gray-500">
          * Los precios son en USD y varían según el alcance. Siempre presupuestamos antes de arrancar.
        </p>

      </div>
      <ContactoSection key={s.slug} context={CONTACTO_POR_SERVICIO[s.slug]} />
    </main>
    <Footer locale="es" />
    </>
  );
}
