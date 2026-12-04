import type { NextConfig } from "next";
import path from "path";

const prodCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://challenges.cloudflare.com",
  "frame-src 'self' https://challenges.cloudflare.com",
  "manifest-src 'self'",
].join("; ");

const devCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "connect-src 'self' http://127.0.0.1:3000 http://localhost:3000 https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://challenges.cloudflare.com",
  "frame-src 'self' https://challenges.cloudflare.com",
  "manifest-src 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname),
  experimental: {
    // Set by the Next.js security upgrade so future upgrades keep prompting.
    agentUpgrade: "security",
    globalNotFound: true,
    // Inline the (Tailwind) stylesheet in the document head: the CSS stops
    // being a render-blocking request, which is what delayed FCP/LCP on
    // mobile. The site is mostly first-visit traffic, so the caching
    // trade-off in the Next docs does not apply here.
    inlineCss: true,
  },
  images: {
    remotePatterns: [],
  },
  async headers() {
    const contentSecurityPolicy = process.env.NODE_ENV === "development" ? devCsp : prodCsp;

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          {
            key: "X-Permitted-Cross-Domain-Policies",
            value: "none",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/como-trabajamos",
        destination: "/",
        permanent: true,
      },
      {
        source: "/es",
        destination: "/",
        permanent: true,
      },
      {
        source: "/es/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/conceptos",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/conceptos",
        destination: "/en",
        permanent: true,
      },
      {
        source: "/servicios/landing-pages",
        destination: "/servicios/landing-page",
        permanent: true,
      },
      {
        source: "/sobre-nosotros",
        destination: "/nosotros",
        permanent: true,
      },
      {
        source: "/en/paquetes",
        destination: "/en/servicios",
        permanent: true,
      },
      {
        source: "/es/casos-reales",
        destination: "/casos",
        permanent: true,
      },
      {
        source: "/servicios/paquetes",
        destination: "/servicios",
        permanent: true,
      },
      {
        source: "/es/servicios/paquetes",
        destination: "/servicios",
        permanent: true,
      },
      {
        source: "/servicios/auditorias",
        destination: "/servicios",
        permanent: true,
      },
      {
        source: "/en/servicios/paquetes",
        destination: "/en/servicios",
        permanent: true,
      },
      {
        source: "/casos-reales",
        destination: "/casos",
        permanent: true,
      },
      {
        source: "/en/servicios/landing-pages",
        destination: "/en/servicios/landing-page",
        permanent: true,
      },
      {
        source: "/es/servicios/landing-pages",
        destination: "/servicios/landing-page",
        permanent: true,
      },
      {
        source: "/es/landing-pages",
        destination: "/servicios/landing-page",
        permanent: true,
      },
      {
        source: "/es/servicios/sistemas-gestion",
        destination: "/servicios/sistemas-gestion",
        permanent: true,
      },
      {
        source: "/en/servicios/sistemas-gestion",
        destination: "/en/servicios/management-systems",
        permanent: true,
      },
      {
        source: "/en/landing-pages",
        destination: "/en/servicios/landing-page",
        permanent: true,
      },
      {
        source: "/en/casos-reales",
        destination: "/en/casos",
        permanent: true,
      },
      {
        source: "/es/como-trabajamos",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/como-trabajamos",
        destination: "/en",
        permanent: true,
      },
      {
        source: "/es/arquitectura",
        destination: "/conceptos/arquitectura",
        permanent: true,
      },
      {
        source: "/en/arquitectura",
        destination: "/en/conceptos/arquitectura",
        permanent: true,
      },
      {
        source: "/blog/cuesta-sistema-ferreteria-argentina-2026",
        destination: "/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
        permanent: true,
      },
      {
        source: "/es/blog/cuesta-sistema-ferreteria-argentina-2026",
        destination: "/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
        permanent: true,
      },
      {
        source: "/en/blog/cuesta-sistema-ferreteria-argentina-2026",
        destination: "/en/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
        permanent: true,
      },
      {
        source: "/es/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // NOTE: the legacy `?s=` redirect was removed on purpose. It pointed `/`
      // at `/`, which keeps the incoming query string, so `/?s=x` redirected to
      // itself forever (infinite 308 loop reported by Search Console). There is
      // no internal site search using that parameter, and every page already
      // sends a clean canonical, so nothing needs to redirect here.
    ];
  },
};

export default nextConfig;
