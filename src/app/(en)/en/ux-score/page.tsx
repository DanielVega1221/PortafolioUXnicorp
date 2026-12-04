import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import TransitionLink from "@/components/TransitionLink";
import UXScoreSection from "@/components/UXScoreSection";
import ContactoSectionEN from "@/components/en/ContactoSectionEN";
import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/Footer";

const BASE = "https://uxnicorp.com";
const URL = `${BASE}/en/ux-score`;
const URL_ES = `${BASE}/ux-score`;

export const metadata: Metadata = {
  title: "UX Score: a diagnosis of your website in 90 seconds",
  description:
    "Five plain-language questions and a concrete diagnosis: where you're losing customers and what to fix first. Free, no sign-up.",
  alternates: {
    canonical: URL,
    languages: { en: URL, es: URL_ES, "x-default": URL_ES },
  },
  openGraph: {
    title: "UX Score: a diagnosis of your website in 90 seconds | UXnicorp",
    description:
      "Five questions, one concrete diagnosis: where you're losing customers and what to fix first.",
    url: URL,
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
  },
  twitter: {
    card: "summary_large_image",
    title: "UX Score: a diagnosis of your website in 90 seconds | UXnicorp",
    description:
      "Five questions, one concrete diagnosis: where you're losing customers and what to fix first.",
  },
};

export default function UxScorePageEN() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "UX Score: a diagnosis of your website in 90 seconds",
      description:
        "Free tool that turns five plain-language questions into an indicative diagnosis of clarity, trust, ease of moving forward and mobile experience, with prioritized actions.",
      inLanguage: "en",
      isPartOf: { "@id": `${BASE}/#website` },
      publisher: { "@id": `${BASE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/en` },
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
        <JsonLd id="ux-score-jsonld-en" data={jsonLd} />
        <div className="px-4 pt-4 md:px-6">
          <SiteNavbar locale="en" />
        </div>
        <div className="mx-auto max-w-[1220px] px-6 pt-10 md:px-8 md:pt-12">
          <nav aria-label="Breadcrumb" style={{ marginBottom: "2.5rem" }}>
            <ol style={{ display: "flex", alignItems: "center", gap: "0.5rem", listStyle: "none", padding: 0, margin: 0, flexWrap: "wrap" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <TransitionLink href="/en" style={{ fontSize: "0.8rem", fontWeight: 600, color: "#974c67", textDecoration: "none" }}>
                  Home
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
              Free self-assessment
            </p>
            <h1 className="mt-4 text-[2.1rem] font-extrabold leading-[0.98] tracking-[-0.05em] text-gray-900 md:text-[3rem]">
              Is your website costing you customers?
            </h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-gray-500">
              Answer 5 plain-language questions and we&apos;ll tell you where you&apos;re losing people
              and what to fix first. No sign-up, and we don&apos;t store your answers in a database.
            </p>
            <p className="mt-5 max-w-xl rounded-[18px] border border-black/8 bg-white/70 px-4 py-3 text-sm leading-relaxed text-gray-600">
              <span className="font-semibold text-gray-700">Indicative:</span> the UX Score is a
              diagnosis based on your own answers. It doesn&apos;t scan or measure your site
              automatically and doesn&apos;t replace a professional UX audit.
            </p>
          </div>
        </div>

        <UXScoreSection locale="en" />

        <ContactoSectionEN />
      </main>
      <Footer locale="en" />
    </>
  );
}

