"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { trackConversion, trackEvent, type EventParams } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function GoogleAnalytics() {
  const pathname = usePathname();

  // Delegated analytics for server components: any element can carry
  // `data-ga-event` (and optional `data-ga-params` / `data-ga-conversion`)
  // without becoming a client component just to get an onClick handler.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const node = target?.closest?.("[data-ga-event]");
      if (!node) return;

      const name = node.getAttribute("data-ga-event");
      if (!name) return;

      let params: EventParams = {};
      const raw = node.getAttribute("data-ga-params");
      if (raw) {
        try {
          params = JSON.parse(raw) as EventParams;
        } catch {
          params = {};
        }
      }

      if (node.hasAttribute("data-ga-conversion")) {
        trackConversion(name, params);
      } else {
        trackEvent(name, params);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // App Router does client-side navigations that GA4 doesn't see by default.
  // Send a page_view on every route change so sessions/landing pages are right.
  useEffect(() => {
    if (!GA_ID || typeof window.gtag !== "function") return;
    window.gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    if (localStorage.getItem("uxnicorp_cookie_consent") === "accepted") {
      grantConsent();
    }

    function grantConsent() {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage:              "granted",
          ad_user_data:            "granted",
          ad_personalization:      "granted",
          analytics_storage:       "granted",
          functionality_storage:   "granted",
          personalization_storage: "granted",
        });
      }
    }

    function revokeConsent() {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage:              "denied",
          ad_user_data:            "denied",
          ad_personalization:      "denied",
          analytics_storage:       "denied",
          functionality_storage:   "denied",
          personalization_storage: "denied",
        });
      }
    }

    window.addEventListener("cookieConsentAccepted", grantConsent);
    window.addEventListener("cookieConsentRejected", revokeConsent);
    return () => {
      window.removeEventListener("cookieConsentAccepted", grantConsent);
      window.removeEventListener("cookieConsentRejected", revokeConsent);
    };
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
