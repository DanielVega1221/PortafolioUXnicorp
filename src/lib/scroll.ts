import type Lenis from "lenis";

/**
 * Single scrolling layer for the whole site.
 *
 * Every programmatic scroll (anchors, "back to top", form prefill) goes
 * through here so it can never fight the smooth-scroll engine. When the
 * engine is disabled (touch devices, `prefers-reduced-motion`) the same API
 * falls back to the native `window.scrollTo`, so callers never have to know
 * which mode is active.
 */

let instance: Lenis | null = null;
let kickHandler: (() => void) | null = null;
let lockCount = 0;

/** Set on `<html>` once the home page is fully laid out (see AppShell bootstrap). */
export const DEFERRED_READY_CLASS = "home-defer-ready";

/**
 * The home page defers its below-the-fold blocks with `content-visibility: auto`
 * (see globals.css) to keep the first paint small. They must be laid out before
 * we measure a scroll target, otherwise the browser uses the placeholder height
 * and lands off-target.
 *
 * Adding the class is permanent: keeping the blocks deferred after a scroll
 * would let the document height change mid-scroll, which is the "stuck, then
 * jumps" shake. This is idempotent, so both the inline bootstrap and any
 * programmatic scroll can call it safely.
 */
export function materializeDeferredLayout() {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  if (root.classList.contains(DEFERRED_READY_CLASS)) return;
  if (!document.querySelector("main.home-defer")) return;

  root.classList.add(DEFERRED_READY_CLASS);

  // Reading a layout property forces the browser to lay everything out now,
  // while the page is at rest, so the height is stable before scrolling starts.
  void root.offsetHeight;
}

export type ScrollTarget = string | number | HTMLElement | null;

export type ScrollToOptions = {
  /** Pixels added to the final position (negative = above the target). */
  offset?: number;
  /** Jump instead of animating. */
  immediate?: boolean;
};

/**
 * Programmatic scrolls (anchors, "back to top", form prefill) can cover
 * thousands of pixels. Lenis' default easing is a strong ease-out, which would
 * move a huge chunk of the distance on the very first frame and feel like a
 * jump. An ease-in-out starts gently, accelerates and lands softly.
 */
const EASE_IN_OUT_CUBIC = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function root() {
  return typeof document !== "undefined" ? document.documentElement : null;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function resolveElement(target: string): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const selector = target.startsWith("#") ? target : `#${target}`;
  try {
    return document.querySelector<HTMLElement>(selector);
  } catch {
    return null;
  }
}

export function setScrollInstance(next: Lenis | null) {
  instance = next;
}

export function setScrollKick(fn: (() => void) | null) {
  kickHandler = fn;
}

export function hasSmoothScroll() {
  return instance !== null;
}

/**
 * Scroll to a selector (`"#contacto"` or `"contacto"`), an element or an
 * absolute Y position. Falls back to native scrolling when Lenis is off.
 */
export function scrollToTarget(target: ScrollTarget, options: ScrollToOptions = {}) {
  if (target === null) return;

  if (
    typeof document !== "undefined" &&
    (typeof target === "string" || target instanceof HTMLElement)
  ) {
    materializeDeferredLayout();
  }

  const { offset = 0, immediate = false } = options;

  let resolved: string | number | HTMLElement | null = target;

  if (typeof target === "string") {
    resolved = resolveElement(target);
    if (!resolved) return;
  }

  if (instance) {
    instance.scrollTo(resolved, {
      offset,
      immediate,
      force: true,
      duration: immediate ? 0 : 1.05,
      easing: EASE_IN_OUT_CUBIC,
    });
    kickHandler?.();
    return;
  }

  if (typeof window === "undefined") return;

  let top: number;
  if (typeof resolved === "number") {
    top = resolved;
  } else if (resolved instanceof HTMLElement) {
    top = resolved.getBoundingClientRect().top + window.scrollY;
  } else {
    return;
  }

  window.scrollTo({
    top: top + offset,
    behavior: immediate || prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function scrollToTop(options: ScrollToOptions = {}) {
  scrollToTarget(0, options);
}

/**
 * Nested-safe scroll lock. The home intro and any future overlay can lock
 * without stepping on each other: the page only unlocks when the last
 * consumer releases it.
 */
export function lockScroll() {
  lockCount += 1;
  if (lockCount > 1) return;
  instance?.stop();
  root()?.classList.add("scroll-locked");
}

export function unlockScroll() {
  if (lockCount === 0) return;
  lockCount -= 1;
  if (lockCount > 0) return;
  instance?.start();
  root()?.classList.remove("scroll-locked");
}

/** Release every lock (used when the engine is torn down). */
export function resetScrollLock() {
  lockCount = 0;
  instance?.start();
  root()?.classList.remove("scroll-locked");
}
