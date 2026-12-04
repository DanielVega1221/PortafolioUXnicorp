import { notFound } from "next/navigation";

/**
 * Catch-all for unmatched English paths (anything under `/en`).
 *
 * Mirrors the Spanish catch-all so `/en/cualquier-cosa` renders
 * `(en)/en/not-found.tsx` inside the EN root layout, keeping `<html lang="en">`
 * and the shared chrome instead of falling through to the app-wide 404.
 */
export default function EnNotFoundCatchAll() {
  notFound();
}
