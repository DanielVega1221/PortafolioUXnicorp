/**
 * Shared guards for the JSON API routes.
 *
 * The two public endpoints (`/api/contacto`, `/api/ux-score`) send email, so
 * they are the only real attack surface of the site. These guards make sure a
 * request is a same-origin JSON call of a sane size before it reaches the
 * handlers:
 *
 * - `Content-Type: application/json` — a cross-site HTML form cannot send it
 *   without a CORS preflight, which we never approve. This alone blocks the
 *   classic "form POST with a text/plain body that happens to be JSON" CSRF.
 * - `Origin` must match `Host` when present — defence in depth for any client
 *   that does send the header.
 * - Body size cap — `request.json()` will happily parse a multi-megabyte
 *   payload; we reject it before parsing.
 *
 * Nothing here is stateful: no cookies, no sessions, no storage.
 */

/** Max request body we accept. The real forms stay well under 10 KB. */
export const MAX_JSON_BYTES = 20_000;

export type JsonGuardError =
  | { ok: false; error: "unsupported_media_type"; status: 415 }
  | { ok: false; error: "cross_origin"; status: 403 }
  | { ok: false; error: "payload_too_large"; status: 413 }
  | { ok: false; error: "invalid_json"; status: 400 };

/** Coerce an untrusted JSON field to a string without throwing. */
export function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  // Browsers send Origin on every POST. Non-browser clients (curl, uptime
  // checks, server-to-server) may omit it; those cannot carry a victim's
  // cookies, so we allow them.
  if (!origin) return true;
  if (origin === "null") return false;

  const host = request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export async function readJsonRequest<T>(
  request: Request,
): Promise<{ ok: true; data: T } | JsonGuardError> {
  const contentType = (request.headers.get("content-type") ?? "")
    .split(";")[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    return { ok: false, error: "unsupported_media_type", status: 415 };
  }

  if (!isSameOrigin(request)) {
    return { ok: false, error: "cross_origin", status: 403 };
  }

  // Reject early when the client declares a body we would not accept, so we
  // never buffer it. The check after reading covers chunked requests or a
  // missing/false Content-Length.
  const declaredLength = Number(request.headers.get("content-length") ?? "");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_JSON_BYTES) {
    return { ok: false, error: "payload_too_large", status: 413 };
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_JSON_BYTES) {
    return { ok: false, error: "payload_too_large", status: 413 };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    // The handlers expect an object. `null`, arrays or primitives would make
    // property access throw and turn a bad request into a 500.
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, error: "invalid_json", status: 400 };
    }
    return { ok: true, data: parsed as T };
  } catch {
    return { ok: false, error: "invalid_json", status: 400 };
  }
}
