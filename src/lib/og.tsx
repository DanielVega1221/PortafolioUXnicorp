import { ImageResponse } from "next/og";

/**
 * Shared "brand card" used by every dynamic og:image route.
 *
 * Single source of truth for the share card so blog posts and service pages
 * stay visually identical. `title` is the page/post headline and `kicker` is
 * the small pill shown on the top-right (category, section, etc.).
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function renderOgCard({
  title,
  subtitle,
  kicker,
  lang = "es",
}: {
  title: string;
  subtitle?: string;
  kicker?: string;
  lang?: "es" | "en";
}) {
  const fontSize = title.length > 88 ? 44 : title.length > 60 ? 54 : 64;
  const domain = lang === "en" ? "uxnicorp.com/en" : "uxnicorp.com";
  const tagline =
    lang === "en" ? "Web & custom software development" : "Desarrollo web y sistemas a medida";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #F37AA6 0%, #C460A0 100%)",
          fontFamily: "sans-serif",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: "-0.01em" }}>
            UXnicorp
          </div>
          {kicker ? (
            <div
              style={{
                display: "flex",
                fontSize: 24,
                fontWeight: 600,
                padding: "8px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.18)",
              }}
            >
              {kicker}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div
            style={{
              display: "flex",
              fontSize,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: 30,
                fontWeight: 500,
                lineHeight: 1.3,
                opacity: 0.92,
                maxWidth: 900,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 600, opacity: 0.95 }}>
            {domain}
          </div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 600, opacity: 0.95 }}>
            {tagline}
          </div>
        </div>
      </div>
    ),
    ogSize
  );
}
