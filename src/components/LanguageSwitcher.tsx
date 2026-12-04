"use client";
import { usePathname } from "next/navigation";
import LanguageToggle from "@/components/LanguageToggle";

/**
 * Global ES/EN pill, fixed bottom-right on every page (as on the home).
 *
 * It steps aside on `/desarrollo-web` (the Argentina province landing pages),
 * which exist in Spanish only: they declare `hreflang` es + x-default and have
 * no `/en` counterpart, so showing the pill would link to a 404. Hidden on
 * purpose — not a missing translation.
 */
export default function LanguageSwitcher() {
  const pathname = usePathname();

  if (pathname.startsWith("/desarrollo-web")) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 9999,
      }}
    >
      <LanguageToggle />
    </div>
  );
}
