import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import ContactoSectionEN from "@/components/en/ContactoSectionEN";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";
import JsonLd from "@/components/JsonLd";
import FaqBlock from "@/components/FaqBlock";

export const metadata: Metadata = {
  title: "Website Redesign for Service Businesses",
  description:
    "Redesign your website to generate more enquiries. Keep what works, fix what holds you back, and focus on what drives results.",
  alternates: {
    canonical: "https://uxnicorp.com/en/redesign-web",
    languages: {
      es: "https://uxnicorp.com/redisenio-web",
      en: "https://uxnicorp.com/en/redesign-web",
      "x-default": "https://uxnicorp.com/redisenio-web",
    },
  },
  openGraph: {
    title: "Website Redesign for Service Businesses | UXnicorp",
    description:
      "Redesign your website to generate more enquiries. Keep what works, fix what holds you back.",
    url: "https://uxnicorp.com/en/redesign-web",
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
    images: [
      {
        url: "/og-image.jpg",
        width: 1343,
        height: 633,
        alt: "Website redesign for service businesses — UXnicorp",
      },
    ],
  },
};

const faq = [
  {
    q: "Should I redesign or build from scratch?",
    a: "We start with a quick audit: see what works, what hurts conversions, and what to keep. Often small structural changes are enough.",
  },
  {
    q: "Will I lose SEO rankings when redesigning?",
    a: "We preserve URLs that bring traffic, set up proper redirects, keep metadata intact where it makes sense, and follow SEO best practices throughout.",
  },
  {
    q: "How long does a redesign take?",
    a: "Usually 2–4 weeks depending on scope. We share weekly updates and validate before going live.",
  },
  {
    q: "How much does a website redesign cost?",
    a: "From USD 100 (around $150,000 ARS). The price scales with complexity: current state, pages to keep, integrations and goals. We give a fixed quote after a free consultation.",
  },
];

export default function RedesignWebPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Website redesign for service businesses",
      description: "Website redesign to improve clarity, UX and enquiry generation.",
      url: "https://uxnicorp.com/en/redesign-web",
      provider: { "@type": "Organization", name: "UXnicorp", url: "https://uxnicorp.com" },
      areaServed: { "@type": "Place", name: "Worldwide" },
      serviceType: "Web redesign",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://uxnicorp.com/en" },
        { "@type": "ListItem", position: 2, name: "Website redesign", item: "https://uxnicorp.com/en/redesign-web" },
      ],
    },
  ];

  return (
    <>
      <main id="main" tabIndex={-1} style={{ background: "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.70) 0%, rgba(202,222,249,0.72) 38%, rgba(254,224,214,0.66) 72%, rgba(255,255,255,0) 100%), #ffffff", minHeight: "100vh" }}>
        <JsonLd id="redesign-web-jsonld" data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale="en" />
        </div>

        <div className="mx-auto max-w-[1220px] px-6 pb-16 pt-10 md:px-8 md:pb-24 md:pt-12">
          <nav aria-label="Breadcrumb" style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
            <TransitionLink href="/en" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>Home</TransitionLink>
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2.5l4 3.5-4 3.5" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>Website redesign</span>
          </nav>

          <div style={{ borderRadius: "1.5rem", padding: "2.5rem 2.75rem", background: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 2px 20px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
            <p style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#974c67", marginBottom: "0.75rem" }}>Website redesign</p>
            <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.05em", color: "#111", margin: "0 0 1rem 0", lineHeight: 1.05 }}>
              Your website exists, but <span style={{ color: "#974c67" }}>it&apos;s not generating enquiries</span>
            </h1>
            <p style={{ fontSize: "1.02rem", lineHeight: 1.8, color: "#374151", maxWidth: "760px", margin: "0 0 1.8rem 0" }}>
              We redesign your site to be clearer, more direct, and built to convert more visitors into enquiries. Keep what works, fix what slows you down, and focus on your business goals.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <TransitionLink href="#contacto" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", padding: "0.75rem 1.6rem", borderRadius: "0.9rem", background: "#F37AA6", color: "#111", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", boxShadow: "0 2px 12px rgba(243,122,166,0.25)" }}>
                Get a free website audit
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </TransitionLink>
            </div>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { title: "Clearer message", text: "Say what you do in seconds. No fluff." },
              { title: "Built to convert", text: "CTAs in the right places, designed to generate enquiries." },
              { title: "Keep what brings traffic", text: "We preserve high-value URLs and take care of existing SEO." },
            ].map((item) => (
              <div key={item.title} style={{ borderRadius: "1.25rem", padding: "1.8rem", background: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.8)", boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#111", margin: "0 0 0.5rem 0" }}>{item.title}</h3>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "#4a5568", margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <FaqBlock
            items={faq}
            accent="#974c67"
            label="Frequently asked questions"
            title="Questions we answer every week."
            description="Straight answers about scope, pricing and how we work."
          />
        </div>

        <ContactoSectionEN context={{ mensaje: "Hi, I would like to redesign my website and I would like you to take a look at it." }} />
      </main>
      <Footer locale="en" />
    </>
  );
}
