// Decoupled bridge between the UX Score result and the contact form.
//
// The UX Score is a standalone widget (also embedded on the home page) and the
// contact form is a different component, usually further down the page. Instead
// of threading a React context through every layout, the widget broadcasts a
// small event and keeps a copy in sessionStorage so the handoff still works if
// the form mounts a moment later (it is dynamic-imported on the home page).
//
// Flow: UX Score result › "Quiero una revisión completa" › setContactPrefill(...) ›
// the contact form fills MESSAGE with the result (and EMAIL if provided),
// then the visitor completes the rest and sends.

import { hasSmoothScroll, scrollToTarget, type ScrollToOptions } from "@/lib/scroll";

export type ContactPrefill = {
  /** Pre-filled result that goes into the contact form message. */
  mensaje?: string;
  /** Email captured earlier (e.g. in the UX Score) to pre-fill the form. */
  email?: string;
  /** Optional project type to pre-select in the contact form. */
  tipo?: string;
};

const STORAGE_KEY = "uxnicorp:contact-prefill";
const EVENT_NAME = "contact:prefill";

/** Store + broadcast a prefill coming from the UX Score (or anywhere). */
export function setContactPrefill(prefill: ContactPrefill): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(prefill));
  } catch {
    // Storage can be unavailable (private mode); the event still delivers it.
  }

  window.dispatchEvent(new CustomEvent<ContactPrefill>(EVENT_NAME, { detail: prefill }));
}

/**
 * Read a pending prefill once (and clear it) — used by the form on mount so a
 * prefill written before the form existed is not lost.
 */
export function consumeContactPrefill(): ContactPrefill | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(STORAGE_KEY);
    return JSON.parse(raw) as ContactPrefill;
  } catch {
    return null;
  }
}

/** Drop any stored prefill (used after a live event has been applied). */
export function clearContactPrefill(): void {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Subscribe to live prefills. Returns an unsubscribe function. */
export function onContactPrefill(handler: (prefill: ContactPrefill) => void): () => void {
  if (typeof window === "undefined") return () => {};

  const listener = (event: Event) => {
    const detail = (event as CustomEvent<ContactPrefill>).detail;
    if (detail) handler(detail);
  };

  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}

/**
 * Scroll to the form after arriving from an external link (`#contacto`).
 *
 * Two things can make the native anchor jump miss the form: the home intro
 * locks scrolling on a first visit, and the home page defers below-the-fold
 * layout. Re-running the scroll through the shared layer (which materializes
 * that layout) once the intro is gone fixes both.
 */
export function scrollToContactFromLink(): void {
  if (typeof window === "undefined") return;

  // If the smooth engine is not ready yet, jump natively. A native smooth
  // scroll would be cancelled when Lenis boots and snaps to its own start
  // position, leaving the visitor one viewport short of the form.
  const run = () => scrollToContact({ immediate: !hasSmoothScroll() });

  const html = document.documentElement;
  const introRunning =
    html.dataset.intro === "show" || html.classList.contains("intro-lock");

  if (!introRunning) {
    run();
    return;
  }

  // The intro locks scrolling for ~1.1s; wait for it before moving the page.
  window.addEventListener("uxn:intro-done", run, { once: true });

  // The intro may have finished between the check and the listener.
  if (html.dataset.intro !== "show" && !html.classList.contains("intro-lock")) {
    run();
  }
}

/**
 * Smooth-scroll to the contact section when it exists on this page.
 * Returns whether the target was found, so callers can decide to fall back to
 * the default anchor behaviour when there is no form on the page.
 */
export function scrollToContact(options: ScrollToOptions = {}): boolean {
  if (typeof document === "undefined") return false;

  const target = document.getElementById("contacto");
  if (!target) return false;

  scrollToTarget(target, options);
  return true;
}
