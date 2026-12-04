import type { CSSProperties } from "react";

/**
 * Inline style for staggered reveals inside a `[data-reveal-group]`.
 * The delay is a CSS custom property so the engine never needs to re-render.
 */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
