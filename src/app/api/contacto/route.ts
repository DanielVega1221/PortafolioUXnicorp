import { NextResponse } from "next/server";
import { asString, readJsonRequest } from "@/lib/apiGuard";
import { renderContactAck } from "@/lib/emails/contactAck";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { DEFAULT_TO, EMAIL_RE, emailDocument, escapeHtml, sendEmail } from "@/lib/resend";
import { verifyTurnstile } from "@/lib/turnstile";

/**
 * Lead capture endpoint (email mode).
 *
 * When the visitor chooses Email, the contact form posts here and the route
 * sends the lead through Resend (https://resend.com), then sends the visitor a
 * confirmation. When they choose WhatsApp, the chat opens on the client with the
 * message prefilled and nothing reaches this route: no internal copy, no
 * confirmation.
 *
 * A tab left open across a deploy may still post `modo: "whatsapp"`. It is
 * acknowledged without sending anything, so the old behaviour cannot duplicate
 * a lead that is already in the chat.
 *
 * Nothing is stored: the lead is sent and forgotten.
 *
 * Env (see docs/contacto-email.md):
 * - RESEND_API_KEY › required to send.
 * - CONTACT_TO     › where notifications go. Defaults to uxnicorp@gmail.com.
 * - CONTACT_FROM   › verified sender. Defaults to "UXnicorp <contacto@uxnicorp.com>".
 */

export const runtime = "nodejs";
// Internal notice + visitor confirmation run sequentially; leave room for both.
export const maxDuration = 30;

type ContactPayload = {
  nombre?: string;
  email?: string;
  tipo?: string;
  mensaje?: string;
  /** How the visitor chose to send: "email" or "whatsapp" (legacy). */
  modo?: string;
  /** Visitor language, used by the confirmation email. */
  locale?: string;
  /** Path of the page the form was sent from (e.g. "/servicios/sistemas-gestion/clinicas"). */
  origen?: string;
  /** Honeypot field — must stay empty. */
  website?: string;
  /** Cloudflare Turnstile token. Required only when the secret is configured. */
  turnstileToken?: string;
};

// Simple in-memory rate limit (best-effort on serverless). Keeps one visitor
// from burning the Resend quota within a warm instance.
const isRateLimited = createRateLimiter(10 * 60 * 1000, 5);

// Second cap keyed by the visitor address: in email mode we send them a
// confirmation, so without this the form could be used to spam a third party
// with our sender domain.
const isRecipientRateLimited = createRateLimiter(10 * 60 * 1000, 2);

export async function POST(request: Request) {
  const parsed = await readJsonRequest<ContactPayload>(request);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status },
    );
  }
  const data = parsed.data;

  // Honeypot: silently accept so bots don't learn anything, but never send.
  if (asString(data.website).trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Legacy WhatsApp submits (tab opened before a deploy): the visitor already
  // got the chat handoff, so there is nothing to send and no lead to duplicate.
  if (data.modo === "whatsapp") {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const nombre = asString(data.nombre).trim();
  const email = asString(data.email).trim().slice(0, 254);
  const tipo = asString(data.tipo).trim();
  const mensaje = asString(data.mensaje).trim();
  const locale: "es" | "en" = data.locale === "en" ? "en" : "es";
  // Only accept a same-site path, never a full URL supplied by the client.
  const rawOrigen = asString(data.origen).trim();
  const origen = /^\/[\w\-/?=&.#%]*$/.test(rawOrigen) ? rawOrigen : "";

  if (!nombre || !email || !mensaje) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const turnstile = await verifyTurnstile(request, data.turnstileToken);
  if (!turnstile.ok) {
    return NextResponse.json({ ok: false, error: turnstile.error }, { status: turnstile.status });
  }

  // This route always sends a confirmation to the visitor, so cap per recipient.
  if (isRecipientRateLimited(email.toLowerCase())) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const lead = {
    source: "uxnicorp.com",
    nombre: nombre.slice(0, 200),
    email,
    tipo: tipo.slice(0, 100),
    mensaje: mensaje.slice(0, 4000),
    locale,
    origen: origen.slice(0, 300),
    receivedAt: new Date().toISOString(),
  };

  const to = process.env.CONTACT_TO || DEFAULT_TO;

  const subject = `Nuevo lead web: ${lead.nombre}${lead.tipo ? ` - ${lead.tipo}` : ""}`;
  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 16px 4px 0;color:#6b7280;vertical-align:top">${label}</td>` +
    `<td style="padding:4px 0;font-weight:600;color:#111">${value}</td></tr>`;

  const internalBody =
    `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;color:#111;line-height:1.6;max-width:560px">` +
    `<h2 style="margin:0 0 16px;font-size:18px">Nuevo lead desde uxnicorp.com</h2>` +
    `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:16px">` +
    row("Nombre", escapeHtml(lead.nombre)) +
    row("Email", `<a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a>`) +
    row("Tipo de proyecto", escapeHtml(lead.tipo || "No especificado")) +
    (lead.origen ? row("Página", escapeHtml(lead.origen)) : "") +
    `</table>` +
    `<p style="margin:0 0 4px;color:#6b7280">Mensaje</p>` +
    `<blockquote style="margin:0;padding:12px 16px;border-left:3px solid #c460a0;background:#faf5f9;white-space:pre-wrap">${escapeHtml(lead.mensaje)}</blockquote>` +
    `<p style="margin:16px 0 0;color:#9ca3af;font-size:12px">Recibido ${escapeHtml(lead.receivedAt)} · Respondé este mail para contestarle directo.</p>` +
    `</div>`;

  const html = emailDocument({
    title: subject,
    lang: "es",
    body: internalBody,
  });

  const text =
    `Nuevo lead desde uxnicorp.com\n\n` +
    `Nombre: ${lead.nombre}\n` +
    `Email: ${lead.email}\n` +
    `Tipo de proyecto: ${lead.tipo || "No especificado"}\n` +
    (lead.origen ? `Página: ${lead.origen}\n` : "") +
    `\nMensaje:\n${lead.mensaje}\n\n` +
    `Recibido: ${lead.receivedAt}`;

  // 1) Internal notification. If this fails the team never sees the lead, so
  //    the visitor is told to retry instead of getting a false success.
  const internalResult = await sendEmail({
    to,
    subject,
    html,
    text,
    replyTo: lead.email,
  });

  if (!internalResult.ok) {
    if (internalResult.reason === "missing_api_key") {
      console.error("[contacto] RESEND_API_KEY missing; lead not delivered", JSON.stringify(lead));
    } else {
      console.error(
        `[contacto] Resend returned ${internalResult.status ?? ""} - ${internalResult.detail ?? ""} | lead: ${JSON.stringify(lead)}`,
      );
    }
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  // 2) Confirmation to the visitor. This route only handles the email flow, so
  //    there is no WhatsApp branch to skip it.
  const ack = renderContactAck({ nombre: lead.nombre, locale });
  const ackResult = await sendEmail({
    to: email,
    subject: ack.subject,
    html: ack.html,
    text: ack.text,
    replyTo: to,
  });

  if (!ackResult.ok) {
    // The lead already reached the team; don't fail the submit over the
    // courtesy email, but keep the failure visible in the logs.
    console.error(
      `[contacto] confirmation failed ${ackResult.reason}/${ackResult.status ?? ""} for ${email}`,
    );
  }

  return NextResponse.json({ ok: true });
}
