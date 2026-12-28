import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import LenisProvider from "@/components/LenisProvider";
import TransitionProvider from "@/components/TransitionProvider";
import CookieBanner from "@/components/CookieBanner";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import SkipLink from "@/components/SkipLink";
import JsonLd from "@/components/JsonLd";
import RevealEngine from "@/components/RevealEngine";
import type { ReactNode } from "react";

/**
 * Single shell shared by both language root layouts (ES and EN route groups).
 * Each group layout only decides the `<html lang>` — everything else
 * (fonts, analytics, providers, JSON-LD, skip link) lives here once so the two
 * trees never drift apart.
 */
const roboto = Roboto({
  subsets: ["latin"],
  // Variable font: one file covers 400/500/700/900, so the headings never wait
  // for a second weight and the font swap cannot push LCP back.
  display: "swap",
  variable: "--font-roboto",
});

export const viewport: Viewport = {
  themeColor: "#974c67",
};

export function AppShell({
  lang,
  children,
}: {
  lang: "es" | "en";
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${roboto.variable} ${roboto.className}`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="siC-CWVYr84oI1ktEEacAFXJA-8_t2YAxGanTzpisnw"
        />
        <meta
          name="business-profile-verification"
          content="sCUIZneQ0XEcXDJBQa7pypA5nZY4TH-_xQQqSUBkze0"
        />
        {/*
          These three bootstraps must run during HTML parsing, before the first
          paint. `next/script` with `beforeInteractive` is not enough here: in
          this Next/Turbopack build it serializes them into `self.__next_s` and
          the client runtime flushes that queue only after the framework chunks
          download (~650 ms on a cold first visit). That painted the hero first
          and then dropped the intro curtain over it — the flash we are fixing.

          A plain inline `<script>` in `<head>` is parsed and executed
          synchronously, so the curtain exists in the very first paint and the
          reveal targets are hidden before anything visible renders.
        */}
        <script
          id="consent-mode-bootstrap"
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied',
  ad_personalization: 'denied', analytics_storage: 'denied',
  functionality_storage: 'denied', personalization_storage: 'denied',
  wait_for_update: 500,
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
            `,
          }}
        />
        <script
          id="home-intro-bootstrap"
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  try {
    var path = window.location.pathname;
    if (path !== "/" && path !== "/en" && path !== "/en/") return;

    var d = document.documentElement;
    if (localStorage.getItem("uxn-intro")) return;
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Mark it as seen at the very start, so navigating away mid-intro (or a
    // reload) never replays it. The curtain itself is pure CSS from here.
    localStorage.setItem("uxn-intro", "1");
    d.setAttribute("data-intro", "show");
    d.classList.add("intro-lock");

    // Panels start opening at 1100ms, so scrolling can be released there; the
    // curtain is gone at ~1660ms and the intro is retired shortly after.
    // Scroll is not locked for the whole intro: 1.7s of blocked scrolling on a
    // first visit feels broken.
    window.setTimeout(function () {
      d.classList.remove("intro-lock");
    }, 1100);

    window.setTimeout(function () {
      d.setAttribute("data-intro", "done");
      d.classList.remove("intro-lock");
      window.dispatchEvent(new Event("uxn:intro-done"));
    }, 1700);
  } catch (error) {}
})();
            `,
          }}
        />
        <script
          id="reveal-bootstrap"
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  try {
    if (typeof IntersectionObserver === "undefined") return;
    // Applied before the first paint so reveal targets start hidden without a
    // flash. If this never runs, nothing is hidden and the page still works.
    document.documentElement.classList.add("reveal-ready");
  } catch (error) {}
})();
            `,
          }}
        />
        <script
          id="deferred-layout-bootstrap"
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  try {
    var d = document.documentElement;
    if (d.classList.contains("home-defer-ready")) return;
    var done = false;

    function ready() {
      if (done) return;
      if (!document.querySelector("main.home-defer")) return;
      done = true;
      // Permanent: from here the whole home page is laid out, so the document
      // height stops changing under the visitor while they scroll.
      d.classList.add("home-defer-ready");
      void d.offsetHeight;
      window.removeEventListener("wheel", ready, true);
      window.removeEventListener("touchstart", ready, true);
      window.removeEventListener("pointerdown", ready, true);
      window.removeEventListener("keydown", ready, true);
      window.removeEventListener("load", idle, false);
      window.removeEventListener("pageshow", restored, false);
    }

    function idle() {
      if (done) return;
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(ready, { timeout: 2000 });
      } else {
        window.setTimeout(ready, 200);
      }
    }

    function restored() {
      if (window.scrollY > 0) ready();
    }

    // Attached before hydration: the first scroll gesture materializes the
    // deferred blocks before the browser moves, so the first wheel/touch is
    // never followed by a height change.
    window.addEventListener("wheel", ready, { capture: true, passive: true });
    window.addEventListener("touchstart", ready, { capture: true, passive: true });
    window.addEventListener("pointerdown", ready, { capture: true, passive: true });
    window.addEventListener("keydown", ready, true);
    window.addEventListener("load", idle, { once: true });
    window.addEventListener("pageshow", restored, { once: true });
  } catch (error) {}
})();
            `,
          }}
        />
        <noscript>
          <style>{`
.reveal,
[data-reveal],
[data-reveal-group] .reveal-item {
  opacity: 1 !important;
  transform: none !important;
}
          `}</style>
        </noscript>
        <JsonLd
          id="organization-jsonld"
          data={[
            {
              "@context": "https://schema.org",
              "@type": ["Organization", "ProfessionalService"],
              "@id": "https://uxnicorp.com/#organization",
              name: "UXnicorp",
              url: "https://uxnicorp.com",
              logo: "https://uxnicorp.com/brand/logo.png",
              description:
                "Estudio de desarrollo web en Argentina. Pensamos el negocio antes de abrir el editor. Diseño, código y estrategia en un solo equipo.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "AR",
              },
              areaServed: [
                { "@type": "AdministrativeArea", name: "Ciudad Autónoma de Buenos Aires" },
                { "@type": "AdministrativeArea", name: "Provincia de Buenos Aires" },
                { "@type": "AdministrativeArea", name: "Córdoba" },
                { "@type": "AdministrativeArea", name: "Santa Fe" },
                { "@type": "AdministrativeArea", name: "Mendoza" },
                { "@type": "AdministrativeArea", name: "Tucumán" },
                { "@type": "AdministrativeArea", name: "Salta" },
                { "@type": "AdministrativeArea", name: "Neuquén" },
                { "@type": "AdministrativeArea", name: "Catamarca" },
                { "@type": "AdministrativeArea", name: "Entre Ríos" },
                { "@type": "AdministrativeArea", name: "Chaco" },
                { "@type": "AdministrativeArea", name: "Misiones" },
                { "@type": "AdministrativeArea", name: "Río Negro" },
                { "@type": "AdministrativeArea", name: "La Pampa" },
                { "@type": "AdministrativeArea", name: "Santa Cruz" },
                { "@type": "AdministrativeArea", name: "Tierra del Fuego" },
              ],
              priceRange: "$$",
              founder: { "@id": "https://uxnicorp.com/#gonzalo" },
              employee: [
                {
                  "@type": "Person",
                  "@id": "https://uxnicorp.com/#ailin",
                  name: "Ailín Torrente",
                  worksFor: { "@id": "https://uxnicorp.com/#organization" },
                  sameAs: "https://www.linkedin.com/in/ailin-torrente-299994374/",
                },
                {
                  "@type": "Person",
                  "@id": "https://uxnicorp.com/#sol",
                  name: "Sol Andriani",
                  worksFor: { "@id": "https://uxnicorp.com/#organization" },
                  sameAs: "https://www.linkedin.com/in/solandriani/",
                },
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: ["Spanish", "English"],
                telephone: "+54-9-3834-368748",
              },
              sameAs: [
                "https://www.instagram.com/uxnicorp/",
                "https://www.linkedin.com/company/uxnicorp",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Servicios de Desarrollo Web",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Landing Page",
                      description:
                        "Landing pages y webs institucionales a medida para negocios en Argentina. Diseño UX, copy y desarrollo incluidos.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "E-commerce",
                      description:
                        "Tiendas online a medida sin Shopify ni comisiones de terceros. Catálogo, pagos y panel de administración propio.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Sistema de Gestión Web",
                      description:
                        "Sistemas de gestión a medida, CRM y software de control de stock y facturación web para empresas. Sin plantillas genéricas.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Rediseño Web",
                      description:
                        "Rediseño de sitios existentes: UX, jerarquía visual, performance y SEO técnico, sin rehacer todo desde cero.",
                    },
                  },
                ],
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": "https://uxnicorp.com/#gonzalo",
              name: "Gonzalo Daniel Vega",
              url: "https://uxnicorp.com/nosotros",
              jobTitle: "Cofundador",
              description:
                "Cofundador de UXnicorp. Diseña y desarrolla webs y software a medida pensados para el negocio detrás.",
              worksFor: { "@id": "https://uxnicorp.com/#organization" },
              sameAs: ["https://www.linkedin.com/in/gonzalo-daniel-vega/"],
              knowsAbout: ["Desarrollo web", "Diseño UX/UI", "Software a medida", "Webs para pymes", "Sistemas de gestión", "E-commerce", "SEO", "Conversión"],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://uxnicorp.com/#website",
              name: "UXnicorp",
              url: "https://uxnicorp.com",
              inLanguage: ["es", "en"],
              description:
                "Desarrollo web en Argentina: landing pages, tiendas online, sistemas de gestión y webs institucionales.",
            },
          ]}
        />
      </head>
      <body suppressHydrationWarning>
        <SkipLink lang={lang} />
        <LenisProvider>
          <TransitionProvider>
            <RevealEngine />
            {children}
            <LanguageSwitcher />
            <CookieBanner />
            <GoogleAnalytics />
          </TransitionProvider>
        </LenisProvider>
      </body>
    </html>
  );
}

export type { Metadata };
