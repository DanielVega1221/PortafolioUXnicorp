"use client";

/**
 * Cloudflare Turnstile widget (managed mode, explicit render).
 *
 * The site key is public, so it lives in NEXT_PUBLIC_TURNSTILE_SITE_KEY. When it
 * is not set (local dev, previews without keys) the component renders nothing
 * and the API skips verification, so the forms keep working.
 *
 * Tokens are single-use: the parent sends `resetSignal` after each submit and
 * the widget is reset so the next attempt gets a fresh token.
 */

import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_ID = "cf-turnstile-script";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export const TURNSTILE_ENABLED = Boolean(SITE_KEY);

type TurnstileOptions = {
  sitekey: string;
  callback: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
  "timeout-callback"?: () => void;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "flexible";
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export default function TurnstileWidget({
  onToken,
  resetSignal = 0,
  className,
}: {
  onToken: (token: string) => void;
  resetSignal?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);

  useEffect(() => {
    onTokenRef.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (!SITE_KEY) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !window.turnstile || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(container, {
        sitekey: SITE_KEY,
        theme: "light",
        size: "flexible",
        callback: (token) => onTokenRef.current(token),
        "expired-callback": () => onTokenRef.current(""),
        "error-callback": () => onTokenRef.current(""),
        "timeout-callback": () => onTokenRef.current(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", renderWidget);
    }

    return () => {
      cancelled = true;
      if (window.turnstile) {
        const script = document.getElementById(SCRIPT_ID);
        script?.removeEventListener("load", renderWidget);
        if (widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            /* widget already gone */
          }
          widgetIdRef.current = null;
        }
      }
    };
  }, []);

  useEffect(() => {
    if (!resetSignal || !widgetIdRef.current || !window.turnstile) return;
    onTokenRef.current("");
    try {
      window.turnstile.reset(widgetIdRef.current);
    } catch {
      /* widget not ready; the next mount will issue a new token */
    }
  }, [resetSignal]);

  if (!SITE_KEY) return null;

  return <div ref={containerRef} className={className} />;
}
