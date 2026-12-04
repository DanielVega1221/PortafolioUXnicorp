import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import ContactoSection from "@/components/ContactoSection";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";
import JsonLd from "@/components/JsonLd";
import FaqBlock from "@/components/FaqBlock";

export const metadata: Metadata = {
  title: "Rediseño web para pymes",
  description:
    "Rediseñamos tu web para que genere más consultas. Dejamos lo que funciona, arreglamos lo que frena y lo optimizamos para convertir.",
  alternates: {
    canonical: "https://uxnicorp.com/redisenio-web",
    languages: {
      es: "https://uxnicorp.com/redisenio-web",
      en: "https://uxnicorp.com/en/redesign-web",
      "x-default": "https://uxnicorp.com/redisenio-web",
    },
  },
  openGraph: {
    title: "Rediseño web para pymes | UXnicorp",
    description:
      "Rediseñamos tu web para que genere más consultas. Sin tirar todo a la basura.",
    url: "https://uxnicorp.com/redisenio-web",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
    images: [
      {
        url: "/og-image.jpg",
        width: 1343,
        height: 633,
        alt: "Rediseño web para pymes — UXnicorp",
      },
    ],
  },
};

const faq = [
  {
    q: "¿Conviene rediseñar o crear desde cero?",
    a: "Arrancamos con una auditoría rápida: vemos qué funciona, qué pierde conversiones y qué conviene mantener. Muchas veces con ajustar estructura y CTAs alcanza.",
  },
  {
    q: "¿Pierdo posicionamiento al rediseñar?",
    a: "Cuidamos URLs, redirects internos, metadatos y estructura. Si hay URLs que ya traen tráfico, las preservamos o redirigimos correctamente.",
  },
  {
    q: "¿Cuánto tarda un rediseño?",
    a: "Generalmente entre 2 y 4 semanas, según alcance. Siempre con avances semanales y validación antes de publicar.",
  },
  {
    q: "¿Cuánto cuesta rediseñar una web?",
    a: "Desde USD 100 (aprox. $150.000 ARS). El precio escala según la complejidad: estado actual, páginas a mantener, integraciones y objetivos. Te damos presupuesto cerrado tras una charla gratuita.",
  },
];

export default function RedisenioWebPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Rediseño web para pymes",
      description: "Rediseño de sitios web para mejorar conversión, claridad y generación de consultas.",
      url: "https://uxnicorp.com/redisenio-web",
      provider: { "@type": "Organization", name: "UXnicorp", url: "https://uxnicorp.com" },
      areaServed: { "@type": "Country", name: "Argentina" },
      serviceType: "Web redesign",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://uxnicorp.com" },
        { "@type": "ListItem", position: 2, name: "Rediseño web", item: "https://uxnicorp.com/redisenio-web" },
      ],
    },
  ];

  return (
    <>
      <main id="main" tabIndex={-1} style={{ background: "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff", minHeight: "100vh" }}>
        <JsonLd id="redisenio-web-jsonld" data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale="es" />
        </div>

        <div className="mx-auto max-w-[1220px] px-6 pb-16 pt-10 md:px-8 md:pb-24 md:pt-12">
          <nav aria-label="Ruta de navegación" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
            <TransitionLink href="/" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>Inicio</TransitionLink>
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Rediseño web</span>
          </nav>

          <div style={{ borderRadius: "1.5rem", padding: "2.5rem 2.75rem", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 2px 20px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#974c67", marginBottom: "0.75rem" }}>Rediseño web</p>
            <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.05em", color: "#111", margin: "0 0 1rem 0", lineHeight: 1.05 }}>
              Tu web existe, pero <span style={{ color: "#974c67" }}>no genera consultas</span>
            </h1>
            <p style={{ fontSize: "1.02rem", lineHeight: 1.8, color: "#374151", maxWidth: "760px", margin: "0 0 1.8rem 0" }}>
              Rediseñamos tu sitio para que sea más claro, más directo y convierta más visitas en consultas. Dejamos lo que ya funciona, corregimos lo que frena y lo enfocamos a tu objetivo comercial.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <TransitionLink href="#contacto" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.75rem 1.6rem", borderRadius: "0.9rem", background: "#F37AA6", color: "#111", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", boxShadow: "0 2px 12px rgba(243,122,166,0.25)" }}>
                Auditar mi web sin costo
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </TransitionLink>
            </div>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { title: "Más claro", text: "Mensaje directo desde el primer pantallazo. Sin rodeos." },
              { title: "Más enfocado a conversión", text: "CTAs donde realmente importa, pensados para generar consultas." },
              { title: "Sin perder lo que ya trae", text: "Preservamos URLs con tráfico y cuidamos el SEO existente." },
            ].map((item) => (
              <div key={item.title} style={{ borderRadius: "1.25rem", padding: "1.8rem", background: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#111", margin: "0 0 0.5rem 0" }}>{item.title}</h3>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "#4a5568", margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <FaqBlock items={faq} accent="#974c67" />
        </div>

        <ContactoSection context={{ mensaje: "Hola, quiero rediseñar mi sitio web y me interesa que lo revisen." }} />
      </main>
      <Footer locale="es" />
    </>
  );
}
