// Analytics helpers — GA4 ready.
//
// Goal: have every meaningful action in the site instrumented NOW, so the day
// NEXT_PUBLIC_GA_ID is configured we start collecting events without touching
// components again.
//
// How it works:
// - `window.gtag` is created by GoogleAnalytics.tsx (only when GA_ID is set).
// - Consent Mode v2 governs storage. We always push the event; GA decides
//   whether it can store it based on the user's consent state. This is the
//   recommended Google pattern and keeps us safe before GA is live.
// - Every function is a no-op when gtag is not present, so importing this in
//   components is completely safe today.

export type EventParams = Record<string, string | number | boolean | null | undefined>;

/** Canonical event names. Keep them stable — they become GA4 conversions. */
export const GA_EVENTS = {
  /** Primary conversion. Mark as "key event" in GA4. */
  lead: "generate_lead",
  /** WhatsApp click (direct or via form). */
  whatsapp: "whatsapp_click",
  /** Email click (mailto, direct or via form). */
  email: "email_click",
  /** Visitor copied the contact address (no mailto, anti-scraper). */
  copyEmail: "copy_email",
  /** Hero primary CTA. */
  heroCta: "hero_cta_click",
  /** Secondary / low-intent CTA (e.g. "ver casos"). */
  secondaryCta: "secondary_cta_click",
  /** Any "pedir presupuesto" / service CTA. */
  serviceCta: "service_cta_click",
  /** Maintenance plan enquiry. */
  maintenanceCta: "maintenance_cta_click",
  /** UX Score funnel. */
  uxScoreStart: "ux_score_start",
  uxScoreComplete: "ux_score_complete",
  uxScoreLead: "ux_score_lead",
  /** Outbound case-study site link. */
  caseSite: "case_site_click",
} as const;

/** Low-level event sender. Never throws. */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, params);
  } catch {
    // Analytics must never break the UI.
  }
}

/** Convenience wrapper for events that should be marked as conversions. */
export function trackConversion(name: string, params: EventParams = {}): void {
  trackEvent(name, { event_category: "conversion", ...params });
}
