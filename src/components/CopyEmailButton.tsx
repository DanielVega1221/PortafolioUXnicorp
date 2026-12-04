"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GA_EVENTS, trackEvent } from "@/lib/analytics";

/**
 * Copy-to-clipboard email button.
 *
 * The address is stored as two halves and only joined when the visitor clicks.
 * That keeps a complete `user@domain` string out of the rendered HTML, so
 * scrapers that crawl the visible page don't harvest it, while real visitors
 * still get the address in one click.
 */
const EMAIL_USER = "uxnicorp";
const EMAIL_DOMAIN = "gmail.com";

const COPY = {
  es: { label: "Copiar email", copied: "¡Copiado!" },
  en: { label: "Copy email", copied: "Copied!" },
};

type Props = {
  locale?: "es" | "en";
  /** Where the button lives, for analytics (e.g. "contact_section", "footer"). */
  location: string;
  /** Override the visible label. */
  label?: string;
  className?: string;
};

async function copyToClipboard(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for insecure contexts / older browsers. The textarea is removed
  // before the address can be read from the DOM.
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();

  try {
    if (!document.execCommand("copy")) throw new Error("copy_failed");
  } finally {
    document.body.removeChild(area);
  }
}

export default function CopyEmailButton({
  locale = "es",
  location,
  label,
  className,
}: Props) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = COPY[locale];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await copyToClipboard(`${EMAIL_USER}@${EMAIL_DOMAIN}`);
      setCopied(true);
      trackEvent(GA_EVENTS.copyEmail, { location });

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: keep the button as-is so the visitor can retry.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className}
      title={locale === "en" ? "Copy our email address" : "Copiá nuestra dirección de email"}
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Mail size={15} aria-hidden="true" />}
      <span aria-live="polite">{copied ? t.copied : label ?? t.label}</span>
      {copied ? null : <Copy size={13} aria-hidden="true" />}
    </button>
  );
}
