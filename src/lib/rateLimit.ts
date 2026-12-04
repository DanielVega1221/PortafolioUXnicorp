// Tiny best-effort in-memory rate limiter for API routes.
//
// On Vercel (serverless) each instance keeps its own Map, so this is best-effort
// rather than a global cap; it still stops one visitor/bot from burning the
// Resend quota within a warm instance.

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** Returns a predicate that reports whether an IP exceeded `max` hits in `windowMs`. */
export function createRateLimiter(windowMs: number, max: number) {
  const hits = new Map<string, number[]>();

  return function isRateLimited(ip: string): boolean {
    const now = Date.now();

    // Sweep keys whose hits have all aged out. Without this the Map grows
    // forever on a long-running instance (on serverless it dies with the
    // lambda). The sweep only runs once the map is large, so it stays cheap.
    if (hits.size > 1_000) {
      for (const [key, timestamps] of hits) {
        if (timestamps.every((t) => now - t >= windowMs)) hits.delete(key);
      }
    }

    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    return recent.length > max;
  };
}
