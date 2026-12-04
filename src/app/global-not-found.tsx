import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Link from "next/link";

/**
 * Global 404 for unmatched URLs.
 *
 * The app has two root layouts (the `(es)` and `(en)/en` route groups), so
 * there is no single layout Next.js could compose a global 404 from. This file
 * bypasses layouts entirely and must therefore provide its own `<html>`,
 * `<body>`, global styles and font.
 *
 * An unmatched URL carries no language signal, so we default to Spanish (the
 * site default) and offer a visible link to the English home.
 */
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "404 - Página no encontrada",
  description:
    "La ruta que buscabas no existe o fue movida. Volvé al inicio de UXnicorp para seguir navegando.",
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      "max-image-preview": "none",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const mutedBtn = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.9rem",
  background: "rgba(18,18,25,0.05)",
  color: "#222",
  fontWeight: 600,
  fontSize: "0.92rem",
  padding: "0.72rem 1.2rem",
  border: "1px solid rgba(18,18,25,0.09)",
  textDecoration: "none",
} as const;

export default function GlobalNotFound() {
  return (
    <html lang="es" className={roboto.className}>
      <body style={{ margin: 0 }}>
        <main
          id="main"
          tabIndex={-1}
          style={{
            minHeight: "100svh",
            display: "grid",
            placeItems: "center",
            padding: "2rem 1rem",
            background:
              "radial-gradient(ellipse 90% 48% at 72% 20%, rgba(224,166,216,0.55) 0%, rgba(202,222,249,0.55) 38%, rgba(254,224,214,0.5) 72%, rgba(255,255,255,0) 100%), #ffffff",
          }}
        >
          <section
            style={{
              width: "100%",
              maxWidth: "860px",
              borderRadius: "2rem",
              border: "1px solid rgba(255,255,255,0.65)",
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.74) 100%)",
              backdropFilter: "blur(14px)",
              boxShadow: "0 24px 60px rgba(20, 20, 35, 0.14)",
              padding: "2rem",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#c460a0",
                fontWeight: 700,
                marginBottom: "0.75rem",
              }}
            >
              Error 404
            </p>

            <h1
              style={{
                fontSize: "clamp(1.9rem, 5vw, 3rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#121219",
                marginBottom: "0.9rem",
              }}
            >
              Esta página no existe.
            </h1>

            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.65,
                color: "#4a4a58",
                maxWidth: "62ch",
                marginBottom: "1.7rem",
              }}
            >
              Puede que el enlace esté roto o que la URL haya cambiado. Te llevamos
              de vuelta al inicio para que sigas explorando nuestros servicios y
              casos.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.8rem",
                alignItems: "center",
              }}
            >
              <Link
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  borderRadius: "0.9rem",
                  background: "linear-gradient(135deg, #F37AA6 0%, #C460A0 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  padding: "0.72rem 1.2rem",
                  boxShadow: "0 8px 24px rgba(196,96,160,0.34)",
                  textDecoration: "none",
                }}
              >
                Volver al inicio
              </Link>

              <Link href="/servicios" style={mutedBtn}>
                Ver servicios
              </Link>

              <Link href="/blog" style={mutedBtn}>
                Leer el blog
              </Link>

              <Link href="/en" style={mutedBtn} lang="en">
                Go to English site
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
