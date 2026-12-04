"use client";
import { useEffect, useState } from "react";
import TransitionLink from "@/components/TransitionLink";
import { BrandMark } from "@/components/hero/BrandMark";

type Locale = "es" | "en";

const LINKS: Record<Locale, { label: string; href: string }[]> = {
  es: [
    { label: "Servicios", href: "/servicios" },
    { label: "Casos", href: "/casos" },
    { label: "Blog", href: "/blog" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "UX Score", href: "/ux-score" },
  ],
  en: [
    { label: "Services", href: "/en/servicios" },
    { label: "Cases", href: "/en/casos" },
    { label: "Blog", href: "/en/blog" },
    { label: "About", href: "/en/about" },
    { label: "UX Score", href: "/en/ux-score" },
  ],
};

const CONTACT: Record<Locale, { label: string; href: string }> = {
  es: { label: "Contacto", href: "/#contacto" },
  en: { label: "Contact", href: "/en#contacto" },
};

const HOME: Record<Locale, string> = { es: "/", en: "/en" };

/**
 * Site navbar for the interior pages (Servicios, Casos, Nosotros, Blog).
 *
 * Replaces the old "cross-section buttons" row: one navigation model across
 * the site. The bar keeps the same width as the home navbar (`max-w-[1280px]`)
 * so it never depends on the page's content column (which is 1220px on the
 * section pages and 860px on the blog). The ES/EN switch stays in the floating
 * pill (bottom-right), so it is never part of the navbar.
 */
export default function SiteNavbar({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = LINKS[locale];
  const contact = CONTACT[locale];
  const homeHref = HOME[locale];
  const isEn = locale === "en";

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="mx-auto w-full max-w-[1280px] rounded-[28px] border border-white/60 bg-white/72 shadow-[0_10px_40px_rgba(15,23,42,0.08)] md:backdrop-blur-xl">
      <nav
        className="relative z-20 flex items-center justify-between px-5 py-4 md:px-8 md:py-5"
        aria-label={isEn ? "Main" : "Principal"}
      >
        <TransitionLink
          href={homeHref}
          className="flex items-center gap-3 font-bold tracking-tight text-gray-900"
        >
          <BrandMark size={26} />
          <span className="text-[1.1rem]">UXnicorp</span>
        </TransitionLink>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-8 text-[0.95rem] font-medium text-gray-600">
            {links.map((link) => (
              <li key={link.href}>
                <TransitionLink
                  href={link.href}
                  className="transition-colors hover:text-gray-900"
                >
                  {link.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
          <a
            href={contact.href}
            className="rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-700"
          >
            {contact.label}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            className="rounded-lg p-2 transition hover:bg-black/5"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen
                ? isEn
                  ? "Close menu"
                  : "Cerrar menú"
                : isEn
                  ? "Open menu"
                  : "Abrir menú"
            }
            aria-controls="site-mobile-menu"
            aria-expanded={menuOpen}
          >
            <span
              className="mb-1 block h-0.5 w-5 origin-center bg-gray-800 transition-transform duration-200"
              style={{ transform: menuOpen ? "rotate(45deg) translateY(6px)" : undefined }}
            />
            <span
              className="mb-1 block h-0.5 w-5 bg-gray-800 transition-[opacity,transform] duration-150"
              style={{ opacity: menuOpen ? 0 : 1, transform: menuOpen ? "scaleX(0)" : undefined }}
            />
            <span
              className="block h-0.5 w-5 origin-center bg-gray-800 transition-transform duration-200"
              style={{ transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : undefined }}
            />
          </button>
        </div>
      </nav>

      <div
        id="site-mobile-menu"
        className="grid overflow-hidden border-black/5 transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden"
        style={{ gridTemplateRows: menuOpen ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          {menuOpen && (
            <div className="flex flex-col gap-1 border-t border-black/5 px-5 pb-5 pt-3">
              {links.map((link) => (
                <TransitionLink
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-black/5"
                >
                  {link.label}
                </TransitionLink>
              ))}
              <a
                href={contact.href}
                onClick={() => setMenuOpen(false)}
                className="mt-2 block rounded-full bg-gray-900 px-5 py-2.5 text-center text-sm font-medium text-white"
              >
                {contact.label}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
