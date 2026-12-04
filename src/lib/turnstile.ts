import { clientIp } from "@/lib/rateLimit";

/**
 * Server-side Cloudflare Turnstile verification for the two public form
 * endpoints.
 *
 * - With TURNSTILE_SECRET_KEY set, every submission must carry a valid token.
 *   Tokens are single-use and expire after 300 s.
 * - Without the secret (local dev, first deploy before configuring keys) the
 *   check is skipped so the forms keep working. Set both keys in production.
 *
 * Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type TurnstileFailure = {
  ok: false;
  error: "turnstile_required" | "turnstile_failed" | "turnstile_unavailable";
  status: 400 | 503;
};

export type TurnstileResult = { ok: true; skipped: boolean } | TurnstileFailure;

let warnedMissingSecret = false;

export async function verifyTurnstile(
  request: Request,
  token: unknown,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === "production" && !warnedMissingSecret) {
      warnedMissingSecret = true;
      console.error(
        "[turnstile] TURNSTILE_SECRET_KEY is not set: public forms are NOT verified. Configure it in Vercel.",
      );
    }
    return { ok: true, skipped: true };
  }

  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return { ok: false, error: "turnstile_required", status: 400 };
  }

  const body = new URLSearchParams({ secret, response: token });
  const ip = clientIp(request);
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      return { ok: false, error: "turnstile_unavailable", status: 503 };
    }

    const data = (await response.json()) as { success?: boolean };
    if (data.success !== true) {
      return { ok: false, error: "turnstile_failed", status: 400 };
    }

    return { ok: true, skipped: false };
  } catch {
    return { ok: false, error: "turnstile_unavailable", status: 503 };
  }
}
