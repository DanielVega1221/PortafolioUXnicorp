"use client";
import { useCallback } from "react";
import { usePathname } from "next/navigation";
import TransitionLink from "@/components/TransitionLink";
import { CATEGORIAS, categoriaSlug } from "@/app/_shared/blog/categorias";
import { TAGS } from "@/app/_shared/blog/tags";
import { INDUSTRIAS_GESTION } from "@/app/_shared/servicios/industrias-gestion";

/**
 * ES <-> EN URL pairing. Blog-category hubs, the about page and the
 * management-systems hub have slugs that differ per language ("precios" ->
 * "pricing", "nosotros" -> "about", "sistemas-gestion" -> "management-systems"),
 * so a blind prefix swap would produce broken links. Keep those explicit here.
 */
const ES_TO_EN: Record<string, string> = {
  "/nosotros": "/en/about",
  "/politica-de-privacidad": "/en/privacy-policy",
  "/redisenio-web": "/en/redesign-web",
  "/servicios/sistemas-gestion": "/en/servicios/management-systems",
};
const EN_TO_ES: Record<string, string> = {
  "/en/about": "/nosotros",
  "/en/privacy-policy": "/politica-de-privacidad",
  "/en/redesign-web": "/redisenio-web",
  "/en/servicios/management-systems": "/servicios/sistemas-gestion",
};

// Industry pages under the management-systems hub. The pairing lives in a
// shared module so the sitemap and this toggle can never drift apart.
for (const industry of INDUSTRIAS_GESTION) {
  ES_TO_EN[`/servicios/sistemas-gestion/${industry.es}`] =
    `/en/servicios/management-systems/${industry.en}`;
  EN_TO_ES[`/en/servicios/management-systems/${industry.en}`] =
    `/servicios/sistemas-gestion/${industry.es}`;
}

// Blog category hubs: ES and EN slugs differ, so derive the pairing from the
// single source of truth in `categorias.ts` instead of hardcoding translations.
for (const c of CATEGORIAS) {
  const es = `/blog/categoria/${categoriaSlug(c.es)}`;
  const en = `/en/blog/category/${categoriaSlug(c.en)}`;
  ES_TO_EN[es] = en;
  EN_TO_ES[en] = es;
}

// Blog tag archives: ES and EN slugs can differ, so derive the pairing from the
// single source of truth in `tags.ts`.
for (const t of TAGS) {
  ES_TO_EN[`/blog/tag/${t.slugEs}`] = `/en/blog/tag/${t.slugEn}`;
  EN_TO_ES[`/en/blog/tag/${t.slugEn}`] = `/blog/tag/${t.slugEs}`;
}

export default function LanguageToggle() {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en");

  const setLocaleCookie = useCallback((locale: string) => {
    if (typeof document !== "undefined") {
      document.cookie = `user-locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    }
  }, []);

  const esPath = isEnglish
    ? (EN_TO_ES[pathname] ?? (pathname.slice(3) || "/"))
    : pathname;

  const enPath = isEnglish
    ? pathname
    : (ES_TO_EN[pathname] ?? (pathname === "/" ? "/en" : `/en${pathname}`));

  return (
    <div
      role="group"
      aria-label={isEnglish ? "Language" : "Idioma"}
      style={{
        display: "flex",
        borderRadius: "99px",
        overflow: "hidden",
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        boxShadow: "0 2px 16px rgba(0,0,0,0.10)",
        border: "1px solid rgba(0,0,0,0.07)",
        flexShrink: 0,
      }}
    >
      <TransitionLink
        href={esPath}
        onClick={() => setLocaleCookie("es")}
        lang="es"
        aria-current={!isEnglish ? "page" : undefined}
        aria-label="Cambiar a español"
        style={{
          padding: "0.42rem 0.85rem",
          fontSize: "0.72rem",
          fontWeight: !isEnglish ? 800 : 500,
          color: !isEnglish ? "#974c67" : "#6b7280",
          textDecoration: "none",
          background: !isEnglish ? "rgba(243,122,166,0.10)" : "transparent",
          transition: "all 0.15s",
          letterSpacing: "0.04em",
        }}
      >
        ES
      </TransitionLink>
      <div style={{ width: "1px", background: "rgba(0,0,0,0.07)", margin: "0.35rem 0" }} />
      <TransitionLink
        href={enPath}
        onClick={() => setLocaleCookie("en")}
        lang="en"
        aria-current={isEnglish ? "page" : undefined}
        aria-label="Switch to English"
        style={{
          padding: "0.42rem 0.85rem",
          fontSize: "0.72rem",
          fontWeight: isEnglish ? 800 : 500,
          color: isEnglish ? "#974c67" : "#6b7280",
          textDecoration: "none",
          background: isEnglish ? "rgba(243,122,166,0.10)" : "transparent",
          transition: "all 0.15s",
          letterSpacing: "0.04em",
        }}
      >
        EN
      </TransitionLink>
    </div>
  );
}
