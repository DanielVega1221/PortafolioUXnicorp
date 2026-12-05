"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GA_EVENTS, trackConversion } from "@/lib/analytics";
import TurnstileWidget, { TURNSTILE_ENABLED } from "@/components/TurnstileWidget";
import {
  clearContactPrefill,
  consumeContactPrefill,
  onContactPrefill,
  scrollToContactFromLink,
  type ContactPrefill,
} from "@/lib/contactPrefill";

const GONZALO_WA = "5493834368748";

const TIPOS = ["Landing Page", "E-commerce", "Sistema de Gestión", "Auditoría UX / Revisión completa", "No sé todavía"];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.7rem 1rem",
  borderRadius: "0.75rem",
  border: "1px solid rgba(0,0,0,0.09)",
  background: "rgba(255,255,255,0.82)",
  fontSize: "0.875rem",
  color: "#111",
  outline: "none",
  fontFamily: "inherit",
  boxSizing: "border-box",
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.65rem",
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: "rgba(0,0,0,0.38)",
  marginBottom: "0.4rem",
};

/** Inline icons: the client island does not pull `lucide-react` in. */
function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MailIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

type ContactoFormProps = {
  /**
   * Context of the page rendering the form. The project type is pre-selected and
   * the message starts with a line about what the visitor is looking for, so a
   * service page hands over the conversation already started.
   */
  context?: {
    tipo?: string;
    mensaje?: string;
  };
};

/**
 * The only interactive part of the contact section.
 *
 * The section itself (`ContactoSection`) is a server component now: headings,
 * team cards and the direct WhatsApp/email links are plain HTML. This island
 * ships only what actually needs state, which keeps a large part of the contact
 * subtree out of hydration on first load.
 */
export default function ContactoForm({ context }: ContactoFormProps = {}) {
  const pathname = usePathname();
  // Page context (e.g. "Sistema de Gestión" on an industry page) seeds the form
  // on first render. It only fills empty fields, so it never overwrites what the
  // visitor already wrote.
  const [form, setForm] = useState(() => ({
    nombre: "",
    email: "",
    tipo: context?.tipo ?? "",
    mensaje: context?.mensaje ?? "",
    website: "",
  }));
  const [sendMode, setSendMode] = useState<"whatsapp" | "email">("whatsapp");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const lastPrefillRef = useRef<string | null>(null);

  // Pull a pre-filled result coming from the UX Score. We never
  // clobber what the visitor already typed: the result replaces an empty (or
  // previously pre-filled) message, otherwise it is appended below.
  useEffect(() => {
    const apply = (prefill: ContactPrefill) => {
      setForm((prev) => {
        const next = { ...prev };

        if (prefill.email && !prev.email) {
          next.email = prefill.email;
        }
        if (prefill.tipo) {
          next.tipo = prefill.tipo;
        }

        if (prefill.mensaje) {
          const current = prev.mensaje.trim();
          if (!current || current === lastPrefillRef.current) {
            next.mensaje = prefill.mensaje;
          } else if (!current.includes(prefill.mensaje)) {
            next.mensaje = `${current}\n\n${prefill.mensaje}`;
          }
          lastPrefillRef.current = prefill.mensaje;
        }

        return next;
      });
    };

    // Arriving from the UX Score: the result was stored in sessionStorage by
    // the in-page "Quiero una revisión completa" button. It takes precedence
    // over anything the visitor already has in the message.
    const stored = consumeContactPrefill();
    if (stored) {
      apply(stored);
    }

    // Native anchor jumps can miss the form (intro lock + deferred layout), so
    // re-run the scroll once the page is free.
    if (window.location.hash === "#contacto") {
      scrollToContactFromLink();
    }

    return onContactPrefill((prefill) => {
      apply(prefill);
      clearContactPrefill();
    });
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error" || status === "sent") setStatus("idle");
  }

  function selectSendMode(mode: "whatsapp" | "email") {
    setSendMode(mode);
    setStatus("idle");
    // The captcha only guards the server-side email flow.
    if (mode === "whatsapp") setTurnstileToken("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.website || status === "sending") return;

    // WhatsApp is a pure handoff: the chat opens with the message prefilled and
    // nothing is sent to our server. No captcha to solve and no duplicate lead
    // by email. If the visitor never presses send, there is no lead to record.
    if (sendMode === "whatsapp") {
      const texto = `Hola UXNICORP!\nSoy ${form.nombre} (${form.email})\n\nProyecto: ${
        form.tipo || "Sin especificar"
      }\n\n${form.mensaje}\n\nPágina: ${pathname}`;
      window.open(
        `https://wa.me/${GONZALO_WA}?text=${encodeURIComponent(texto)}`,
        "_blank",
        "noopener,noreferrer"
      );

      trackConversion(GA_EVENTS.lead, {
        method: sendMode,
        project_type: form.tipo || "sin_especificar",
        page: pathname,
      });
      return;
    }

    // Turnstile tokens are single-use: the API rejects a submit without one.
    if (TURNSTILE_ENABLED && !turnstileToken) return;

    // Email: the route emails the team and sends the visitor a confirmation,
    // so we wait for the server instead of opening a mail client.
    setStatus("sending");
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.nombre,
          email: form.email,
          tipo: form.tipo,
          mensaje: form.mensaje,
          website: form.website,
          origen: pathname,
          locale: "es",
          turnstileToken,
        }),
      });
      const data = (await response.json().catch(() => ({ ok: false }))) as { ok?: boolean };
      if (!response.ok || !data.ok) throw new Error("send_failed");

      setStatus("sent");
      trackConversion(GA_EVENTS.lead, {
        method: sendMode,
        project_type: form.tipo || "sin_especificar",
        page: pathname,
      });
    } catch {
      setStatus("error");
    } finally {
      setTurnstileToken("");
      setTurnstileReset((value) => value + 1);
    }
  }

  // The captcha only blocks the email submit; WhatsApp opens the chat directly.
  const turnstileBlocked = sendMode === "email" && TURNSTILE_ENABLED && !turnstileToken;

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          name="website"
          value={form.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" style={labelStyle}>Nombre</label>
          <input
            id="nombre"
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            placeholder="Tu nombre"
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="email" style={labelStyle}>Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="tu@email.com"
            style={inputStyle}
          />
        </div>
      </div>

      <div>
        <label htmlFor="tipo" style={labelStyle}>Tipo de proyecto</label>
        <select
          id="tipo"
          name="tipo"
          value={form.tipo}
          onChange={handleChange}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          <option value="">Elegí una opción</option>
          {TIPOS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="mensaje" style={labelStyle}>Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          value={form.mensaje}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Contanos qué necesitás…"
          style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
        />
      </div>

      <div
        style={{
          display: "flex",
          background: "rgba(0,0,0,0.05)",
          borderRadius: "0.75rem",
          padding: "0.25rem",
        }}
      >
        <button
          type="button"
          onClick={() => selectSendMode("whatsapp")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
            padding: "0.55rem 1rem",
            borderRadius: "0.55rem",
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "0.8rem",
            fontWeight: 700,
            background: sendMode === "whatsapp" ? "#fff" : "transparent",
            color: sendMode === "whatsapp" ? "#1e7a4a" : "rgba(0,0,0,0.38)",
            boxShadow: sendMode === "whatsapp" ? "0 1px 6px rgba(0,0,0,0.10)" : "none",
            transition: "all 0.18s",
          }}
        >
          <WhatsAppIcon size={14} />
          WhatsApp
        </button>
        <button
          type="button"
          onClick={() => selectSendMode("email")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.4rem",
            padding: "0.55rem 1rem",
            borderRadius: "0.55rem",
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "0.8rem",
            fontWeight: 700,
            background: sendMode === "email" ? "#fff" : "transparent",
            color: sendMode === "email" ? "#0a66c2" : "rgba(0,0,0,0.38)",
            boxShadow: sendMode === "email" ? "0 1px 6px rgba(0,0,0,0.10)" : "none",
            transition: "all 0.18s",
          }}
        >
          <MailIcon size={14} />
          Email
        </button>
      </div>

      {sendMode === "email" && (
        <TurnstileWidget
          onToken={setTurnstileToken}
          resetSignal={turnstileReset}
          className="flex min-h-[65px] justify-center"
        />
      )}

      <button
        type="submit"
        disabled={status === "sending" || turnstileBlocked || (sendMode === "email" && status === "sent")}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.55rem",
          padding: "0.9rem 2rem",
          borderRadius: "0.875rem",
          background: status === "sent" && sendMode === "email"
            ? "linear-gradient(135deg, #2e9b5a 0%, #237a47 100%)"
            : sendMode === "whatsapp"
              ? "linear-gradient(135deg, #389a70 0%, #287a54 100%)"
              : "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
          color: "#fff",
          fontWeight: 700,
          fontSize: "0.95rem",
          border: "none",
          cursor: (status === "sending" || turnstileBlocked || (sendMode === "email" && status === "sent"))
            ? "not-allowed"
            : "pointer",
          opacity: (status === "sending" || turnstileBlocked) ? 0.55 : 1,
          boxShadow: status === "sent" && sendMode === "email"
            ? "0 4px 20px rgba(46,155,90,0.28)"
            : sendMode === "whatsapp"
              ? "0 4px 20px rgba(56,154,112,0.28)"
              : "0 4px 20px rgba(37,99,235,0.28)",
          letterSpacing: "-0.01em",
          fontFamily: "inherit",
          transition: "all 0.18s",
        }}
      >
        {status === "sending" ? (
          <>Enviando?</>
        ) : status === "sent" && sendMode === "email" ? (
          <>Consulta enviada ?</>
        ) : sendMode === "whatsapp" ? (
          <><WhatsAppIcon size={18} /> Enviar por WhatsApp</>
        ) : (
          <><MailIcon size={18} /> Enviar por Email</>
        )}
      </button>

      <p
        aria-live="polite"
        style={{
          fontSize: "0.72rem",
          color: status === "error" ? "#b42318" : status === "sent" ? "#1e7a4a" : "rgba(0,0,0,0.32)",
          margin: 0,
          textAlign: "center",
          lineHeight: 1.5,
        }}
      >
        {status === "sent" && sendMode === "email"
          ? "¡Recibido! Te respondemos a la brevedad y te mandamos un mail de confirmación."
          : status === "error"
            ? "No pudimos enviar el mensaje. Probá de nuevo en un momento o escribinos por WhatsApp."
            : turnstileBlocked
              ? "Completá la verificación para enviar."
              : sendMode === "whatsapp"
                ? "Tu mensaje llega directo. Sin intermediarios."
                : "Te respondemos el mismo día."}
      </p>
    </form>
  );
}
