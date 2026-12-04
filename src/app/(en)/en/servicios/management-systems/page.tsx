
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import ContactoSectionEN from "@/components/en/ContactoSectionEN";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";
import IndustriaLinks, { INDUSTRIAS } from "@/components/services/IndustriaLinks";

export const metadata: Metadata = {
  title: "Custom Management Systems by Industry",
  description:
    "Custom management systems for restaurants, clinics, hardware stores, gyms and more. Software built around your operation, developed in Argentina.",
  alternates: {
    canonical: "https://uxnicorp.com/en/servicios/management-systems",
    languages: {
      es: "https://uxnicorp.com/servicios/sistemas-gestion",
      en: "https://uxnicorp.com/en/servicios/management-systems",
      "x-default": "https://uxnicorp.com/servicios/sistemas-gestion",
    },
  },
  openGraph: {
    title: "Custom Management Systems by Industry | UXnicorp",
    description:
      "Custom management systems for your industry: inventory, sales, clients, bookings and billing in one platform.",
    url: "https://uxnicorp.com/en/servicios/management-systems",
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Management Systems by Industry | UXnicorp",
    description:
      "Custom management systems for your industry: inventory, sales, clients, bookings and billing in one platform.",
  },
};

export default function ManagementSystemsHubPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Custom Management Systems by Industry",
      description: "Custom management systems adapted to each industry's operation.",
      url: "https://uxnicorp.com/en/servicios/management-systems",
      isPartOf: { "@type": "WebSite", name: "UXnicorp", url: "https://uxnicorp.com" },
      about: { "@type": "Service", name: "Custom Management Systems", url: "https://uxnicorp.com/en/servicios/sistemas-apps" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://uxnicorp.com/en" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://uxnicorp.com/en/servicios" },
        { "@type": "ListItem", position: 3, name: "Management Systems", item: "https://uxnicorp.com/en/servicios/management-systems" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Management systems by industry",
      itemListElement: INDUSTRIAS.map((i, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${i.enNombre} management system`,
        url: `https://uxnicorp.com/en/servicios/management-systems/${i.en}`,
      })),
    },
  ];

  return (
    <>
    <main id="main" tabIndex={-1} style={{ background: "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff", minHeight: "100vh" }}>
      <JsonLd id="management-systems-hub-jsonld" data={jsonLd} />
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="en" />
      </div>

      <div className="mx-auto max-w-[1220px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
        <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          <TransitionLink href="/en" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>Home</TransitionLink>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <TransitionLink href="/en/servicios" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>Services</TransitionLink>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Management Systems</span>
        </nav>

        <div style={{ borderRadius: "1.5rem", padding: "2.5rem 2.75rem", background: "rgba(224,166,216,0.45)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 2px 20px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9040b0", marginBottom: "0.75rem" }}>Management Systems</p>
          <h1 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.04em", color: "#111", margin: "0 0 1rem 0", lineHeight: 1.1 }}>
            Custom management systems by industry
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#374151", maxWidth: "680px", margin: 0 }}>
            We build management software around how each business actually works: inventory, sales, bookings, clients, billing and reporting in one platform. Pick your industry to see a concrete example system: which modules it includes, who uses it day to day, and how everything connects.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.5rem" }}>
            <TransitionLink href="/en/servicios/sistemas-apps" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.7rem 1.4rem", borderRadius: "0.875rem", background: "#9040b0", color: "#fff", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none" }}>
              See the management systems service
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </TransitionLink>
            <TransitionLink href="#contacto" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.7rem 1.4rem", borderRadius: "0.875rem", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.7)", color: "#111", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none" }}>
              Request a quote
            </TransitionLink>
          </div>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <IndustriaLinks locale="en" />
        </div>

        <div style={{ borderRadius: "1.5rem", padding: "2rem 2.25rem", background: "linear-gradient(135deg, #9040b0 0%, #E0A6D8 100%)", boxShadow: "0 8px 40px rgba(144,64,176,0.22)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", marginBottom: "2.5rem" }}>
          <div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#fff", margin: "0 0 0.3rem 0", letterSpacing: "-0.03em" }}>Don&apos;t see your industry?</h2>
            <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.85)", margin: 0 }}>Tell us how you work and we&apos;ll find the right fit.</p>
          </div>
          <TransitionLink href="#contacto" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.7rem 1.5rem", borderRadius: "0.875rem", background: "#fff", color: "#9040b0", fontWeight: 700, fontSize: "0.875rem", textDecoration: "none", whiteSpace: "nowrap", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>
            Let&apos;s talk
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </TransitionLink>
        </div>

        <p className="mt-8 text-[0.75rem] text-gray-500">
          * Every system is quoted based on the modules and integrations your operation needs.
        </p>
      </div>

      <ContactoSectionEN context={{ tipo: "Management System", mensaje: "Hi, I'm interested in a custom management system for my business." }} />
    </main>
    <Footer locale="en" />
    </>
  );
}

