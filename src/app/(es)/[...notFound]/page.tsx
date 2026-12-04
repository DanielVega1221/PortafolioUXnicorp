import { notFound } from "next/navigation";

/**
 * Catch-all for unmatched Spanish paths.
 *
 * Next.js needs each root layout to own its own 404: an unmatched URL does not
 * belong to any route group, so without this it would fall through to the
 * app-wide `global-not-found.tsx` (which cannot know the language). Catching
 * here lets `/cualquier-cosa` render `(es)/not-found.tsx` inside the ES root
 * layout, so `<html lang="es">` is correct and the shared chrome (skip link,
 * language pill) is present.
 */
export default function EsNotFoundCatchAll() {
  notFound();
}
