
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import ContactoSection from "@/components/ContactoSection";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";
import IndustriaLinks from "@/components/services/IndustriaLinks";
import { SECTORES } from "@/data/sistemas-gestion";

export const metadata: Metadata = {
  title: "Sistemas de Gestión a medida por industria",
  description:
    "Sistemas de gestión a medida para restaurantes, clínicas, ferreterías, gimnasios y más. Software propio adaptado a tu operación, desarrollado en Argentina.",
  alternates: {
    canonical: "https://uxnicorp.com/servicios/sistemas-gestion",
    languages: {
      es: "https://uxnicorp.com/servicios/sistemas-gestion",
      en: "https://uxnicorp.com/en/servicios/management-systems",
      "x-default": "https://uxnicorp.com/servicios/sistemas-gestion",
    },
  },
  openGraph: {
    title: "Sistemas de Gestión a medida por industria | UXnicorp",
    description:
      "Sistemas de gestión a medida para tu industria: inventario, ventas, clientes, turnos y facturación en una sola plataforma.",
    url: "https://uxnicorp.com/servicios/sistemas-gestion",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sistemas de Gestión a medida por industria | UXnicorp",
    description:
      "Sistemas de gestión a medida para tu industria: inventario, ventas, clientes, turnos y facturación en una sola plataforma.",
  },
};

export default function SistemasGestionHubPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Sistemas de Gestión a medida por industria",
      description:
        "Sistemas de gestión a medida adaptados a la operación de cada industria.",
      url: "https://uxnicorp.com/servicios/sistemas-gestion",
      isPartOf: { "@type": "WebSite", name: "UXnicorp", url: "https://uxnicorp.com" },
      about: { "@type": "Service", name: "Sistemas de Gestión a medida", url: "https://uxnicorp.com/servicios/sistemas-apps" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://uxnicorp.com" },
        { "@type": "ListItem", position: 2, name: "Servicios", item: "https://uxnicorp.com/servicios" },
        { "@type": "ListItem", position: 3, name: "Sistemas de Gestión", item: "https://uxnicorp.com/servicios/sistemas-gestion" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Sistemas de gestión por industria",
      itemListElement: SECTORES.map((s, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `Sistema de gestión para ${s.es.nombre}`,
        url: `https://uxnicorp.com/servicios/sistemas-gestion/${s.slug}`,
      })),
    },
  ];

  return (
    <>
    <main id="main" tabIndex={-1} style={{ background: "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff", minHeight: "100vh" }}>
      <JsonLd id="sistemas-gestion-hub-jsonld" data={jsonLd} />
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="es" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
        <nav aria-label="Ruta de navegación" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          <TransitionLink href="/" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>Inicio</TransitionLink>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <TransitionLink href="/servicios" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>Servicios</TransitionLink>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Sistemas de Gestión</span>
        </nav>

        <div style={{ borderRadius: "1.5rem", padding: "2.5rem 2.75rem", background: "rgba(224,166,216,0.45)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 2px 20px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", marginBottom: "0.75rem" }}>Sistemas de Gestión</p>
          <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.04em", color: "#111", margin: "0 0 1rem 0", lineHeight: 1.1 }}>
            Sistemas de gestión a medida por industria
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#374151", maxWidth: "680px", margin: 0 }}>
            Desarrollamos software de gestión adaptado a cómo trabaja cada negocio: inventario, ventas, turnos, clientes, facturación y reportes en una sola plataforma. Elegí tu rubro para ver un ejemplo concreto de sistema: qué módulos tiene, quién lo usa en el día a día y cómo se conecta todo.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.5rem" }}>
            <TransitionLink href="/servicios/sistemas-apps" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.7rem 1.4rem", borderRadius: "0.875rem", background: "#9040b0", color: "#fff", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none" }}>
              Ver servicio de Sistemas de Gestión
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </TransitionLink>
            <TransitionLink href="#contacto" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.7rem 1.4rem", borderRadius: "0.875rem", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.7)", color: "#111", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none" }}>
              Pedir presupuesto
            </TransitionLink>
          </div>
        </div>

        <div style={{ borderRadius: "1.5rem", padding: "2rem 2.25rem", background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.65)", boxShadow: "0 2px 16px rgba(0,0,0,0.04)", marginBottom: "2rem" }}>
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", marginBottom: "1.25rem" }}>Qué incluye un sistema a medida</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { titulo: "Módulos según tu operación", texto: "No pagás funciones que no usás: armamos solo los módulos que tu negocio necesita." },
              { titulo: "Roles y permisos", texto: "Cada persona ve lo que le corresponde: administración, ventas, cobranza o depósito." },
              { titulo: "Reportes e indicadores", texto: "Dashboards con la información real de tu negocio para decidir sin planillas sueltas." },
              { titulo: "Integraciones", texto: "Facturación electrónica, pagos, WhatsApp y las herramientas que ya usás." },
              { titulo: "El sistema es tuyo", texto: "Sin licencias mensuales ni costo por usuario, a diferencia de un software enlatado." },
            ].map((item) => (
              <div key={item.titulo} style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                <span style={{ flexShrink: 0, width: "1.75rem", height: "1.75rem", borderRadius: "0.5rem", background: "rgba(144,64,176,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7l3 3 5-5" stroke="#9040b0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <p style={{ fontWeight: 700, fontSize: "0.875rem", color: "#111", margin: "0 0 0.2rem 0" }}>{item.titulo}</p>
                  <p style={{ fontSize: "0.8rem", lineHeight: 1.6, color: "#4a5568", margin: 0 }}>{item.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <IndustriaLinks locale="es" />
        </div>

        <div style={{ borderRadius: "1.5rem", padding: "2rem 2.25rem", background: "linear-gradient(135deg, #9040b0 0%, #E0A6D8 100%)", boxShadow: "0 8px 40px rgba(144,64,176,0.22)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", marginBottom: "2.5rem" }}>
          <div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#fff", margin: "0 0 0.3rem 0", letterSpacing: "-0.03em" }}>¿No ves tu rubro?</h2>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.85)", margin: 0 }}>Contanos cómo trabajás y vemos qué sistema se adapta mejor.</p>
          </div>
          <TransitionLink href="#contacto" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.7rem 1.5rem", borderRadius: "0.875rem", background: "#fff", color: "#9040b0", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none", whiteSpace: "nowrap", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
            Hablemos
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </TransitionLink>
        </div>

        <p className="mt-8 text-[0.75rem] text-gray-500">
          * Cada sistema se presupuesta según los módulos e integraciones que necesite tu operación.
        </p>
      </div>
      <ContactoSection context={{ tipo: "Sistema de Gestión", mensaje: "Hola, me interesa un sistema de gestión a medida para mi negocio." }} />
    </main>
    <Footer locale="es" />
    </>
  );
}
