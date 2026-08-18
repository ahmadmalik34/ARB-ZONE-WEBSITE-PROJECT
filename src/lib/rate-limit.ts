/**
 * Small in-process rate limiter for the public form endpoints.
 *
 * Deliberately simple: a fixed window per client key, held in module memory.
 * That is enough to blunt casual abuse of a contact form. It does NOT survive
 * a restart and is not shared between instances — if this site is deployed
 * across several instances or on a serverless platform, put a real limiter
 * (Upstash, Redis, or the platform's WAF) in front of these routes.
 */

type Window = { count: number; resetAt: number };

const windows = new Map<string, Window>();

/** Keeps the map from growing without bound on a long-running server. */
function sweep(now: number) {
  if (windows.size < 500) return;
  for (const [key, window] of windows) {
    if (window.resetAt <= now) windows.delete(key);
  }
}

export function checkRateLimit(
  key: string,
  {
    limit = 5,
    windowMs = 10 * 60 * 1000,
    /** Test the budget without spending any of it. */
    peek = false,
  } = {},
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  sweep(now);

  const existing = windows.get(key);

  if (!existing || existing.resetAt <= now) {
    if (!peek) windows.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  const retryAfterSeconds = Math.ceil((existing.resetAt - now) / 1000);

  if (peek) {
    return { allowed: existing.count < limit, retryAfterSeconds };
  }

  existing.count += 1;

  if (existing.count > limit) {
    return { allowed: false, retryAfterSeconds };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

/** Best-effort client address from the usual proxy headers. */
export function clientAddress(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/**
 * Two budgets per form, because they guard different things.
 *
 * `requests` is a generous ceiling on hitting the endpoint at all — it stops
 * flooding without punishing someone who mistypes their email a few times.
 * `deliveries` is tight, and is only spent once a submission has validated and
 * is about to be emailed to us.
 */
export const FORM_LIMITS = {
  requests: { limit: 30, windowMs: 15 * 60 * 1000 },
  deliveries: { limit: 5, windowMs: 15 * 60 * 1000 },
} as const;
