/**
 * Compact author box at the end of each post. Reinforces E-E-A-T and gives the
 * reader a "who is telling me this" before they decide whether to get in touch.
 * There is no dedicated author page: the box is the author surface.
 */
export default function AuthorBio({ locale }: { locale: "es" | "en" }) {
  return (
    <div
      style={{
        marginTop: "2.5rem",
        borderRadius: "1rem",
        padding: "1.4rem 1.6rem",
        background: "rgba(255,255,255,0.5)",
        border: "1px solid rgba(255,255,255,0.65)",
      }}
    >
      <p
        style={{
          fontSize: "0.65rem",
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#974c67",
          margin: "0 0 0.5rem 0",
        }}
      >
        {locale === "en" ? "About the author" : "Sobre el autor"}
      </p>
      <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111", margin: "0 0 0.35rem 0" }}>
        Gonzalo Daniel Vega
      </p>
      <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "#4a5568", margin: 0 }}>
        {locale === "en"
          ? "Co-founder of UXnicorp, a web development and UX studio in Argentina. He designs and builds websites and custom software focused on the business behind them."
          : "Cofundador de UXnicorp, un estudio de desarrollo web y UX en Argentina. Diseña y desarrolla webs y software a medida pensados para el negocio detrás."}
      </p>
    </div>
  );
}
