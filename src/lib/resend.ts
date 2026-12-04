// Shared Resend (https://resend.com) helpers.
//
// Both /api/contacto and /api/ux-score send email through Resend. This module
// keeps the transport, HTML escaping and env defaults in one place so the two
// routes stay consistent.
//
// Env (see docs/contacto-email.md):
// - RESEND_API_KEY › required to send. Without it, callers fall back to logging.
// - CONTACT_FROM   › verified sender. Defaults to "UXnicorp <contacto@uxnicorp.com>".
//                    uxnicorp.com must be verified in Resend or sends fail with
//                    403; see docs/contacto-email.md.
// - CONTACT_TO     › where internal notifications go. Defaults to uxnicorp@gmail.com.

export const DEFAULT_TO = "uxnicorp@gmail.com";
export const DEFAULT_FROM = "UXnicorp <contacto@uxnicorp.com>";
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Wrap the body of an email in a minimal HTML document.
 *
 * The `<meta charset="utf-8">` is the important part: without it some mail
 * clients guess the encoding and render characters like "—" or "·" as
 * mojibake ("â€”", "Â·"). The outer card keeps the layout centred and readable
 * in clients that ignore max-width on the inner container.
 */
export function emailDocument(input: {
  title: string;
  body: string;
  lang?: string;
  preheader?: string;
}): string {
  const { title, body, lang = "es", preheader } = input;
  const preheaderHtml = preheader
    ? `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;color:#f6f4f5">${escapeHtml(preheader)}</div>`
    : "";

  return (
    `<!doctype html><html lang="${lang}"><head>` +
    `<meta charset="utf-8">` +
    `<meta http-equiv="Content-Type" content="text/html; charset=utf-8">` +
    `<meta name="viewport" content="width=device-width,initial-scale=1">` +
    `<meta name="color-scheme" content="light">` +
    `<meta name="supported-color-schemes" content="light">` +
    `<title>${escapeHtml(title)}</title>` +
    `</head><body style="margin:0;padding:0;background:#f6f4f5">` +
    preheaderHtml +
    `<div style="padding:24px 12px">` +
    `<div style="margin:0 auto;max-width:600px;background:#ffffff;border:1px solid #ece7ea;border-radius:20px;padding:28px 24px">` +
    body +
    `</div>` +
    `</div>` +
    `</body></html>`
  );
}

/**
 * Strip CR/LF (and other control chars) from values that end up in mail
 * headers. Lead data is user-supplied, so a newline in `subject` or `replyTo`
 * would be header injection if Resend ever forwarded it verbatim.
 */
export function sanitizeHeader(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").trim();
}

export type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
  /** Reply-To address. For internal notifications, set it to the lead's email. */
  replyTo?: string;
  /** Override the sender. Defaults to CONTACT_FROM or DEFAULT_FROM. */
  from?: string;
  /** Abort the request after this many milliseconds. Defaults to 10s. */
  timeoutMs?: number;
};

export type SendEmailResult =
  | { ok: true }
  | { ok: false; reason: "missing_api_key" | "request_failed"; status?: number; detail?: string };

/**
 * Send one email through Resend. Never throws: on any failure it returns a
 * result object so the API route can log it without breaking the visitor flow.
 */
export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, reason: "missing_api_key" };
  }

  const from = input.from || process.env.CONTACT_FROM || DEFAULT_FROM;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: input.to,
        subject: sanitizeHeader(input.subject),
        html: input.html,
        text: input.text,
        ...(input.replyTo ? { reply_to: sanitizeHeader(input.replyTo) } : {}),
      }),
      // Resend can hang on a slow upstream; don't keep the visitor waiting forever.
      signal: AbortSignal.timeout(input.timeoutMs ?? 10_000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      return { ok: false, reason: "request_failed", status: response.status, detail };
    }

    return { ok: true };
  } catch (error) {
    return { ok: false, reason: "request_failed", detail: String(error) };
  }
}
