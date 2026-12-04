import type { CSSProperties } from "react";

/**
 * Skip link (WCAG 2.4.1, nivel A).
 *
 * Permanece visualmente oculto hasta recibir foco por teclado, momento en el
 * que aparece en la esquina superior izquierda. Se implementa con foco real
 * (no `left:-9999px` permanente) para que el indicador de foco sea perceptible.
 *
 * It is a server component: the language comes from the root layout (which
 * already knows it), so the shell does not ship a client island — nor its
 * `usePathname` subscription — just to translate one label.
 */
const HIDDEN: CSSProperties = {
  position: "fixed",
  top: "0.75rem",
  left: "0.75rem",
  zIndex: 10001,
  background: "#111827",
  color: "#ffffff",
  padding: "0.65rem 1.1rem",
  borderRadius: "0.6rem",
  fontSize: "0.85rem",
  fontWeight: 600,
  textDecoration: "none",
  boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
};

export function SkipLink({ lang }: { lang: "es" | "en" }) {
  return (
    <a
      href="#main"
      style={HIDDEN}
      className="skip-link focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
    >
      {lang === "en" ? "Skip to main content" : "Saltar al contenido principal"}
    </a>
  );
}

export default SkipLink;
