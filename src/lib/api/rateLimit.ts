export interface RateLimitConfig {
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const MAX_TRACKED_BUCKETS = 1000;

/**
 * Extracts a normalized client identifier from incoming request headers
 * for lightweight per-IP API rate limiting.
 */
export function getClientIdentifier(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "local";
}

/**
 * Creates a bounded in-memory sliding-window rate limiter safe for Next.js Route Handlers.
 */
export function createSlidingWindowRateLimiter() {
  const buckets = new Map<string, number[]>();

  function pruneExpired(cutoffBaseMs: number, windowMs: number): void {
    const cutoff = cutoffBaseMs - windowMs;
    for (const [key, timestamps] of buckets.entries()) {
      const active = timestamps.filter((ts) => ts > cutoff);
      if (active.length === 0) {
        buckets.delete(key);
      } else if (active.length !== timestamps.length) {
        buckets.set(key, active);
      }
    }
  }

  function check(
    key: string,
    config: RateLimitConfig,
    nowMs: number = Date.now()
  ): RateLimitResult {
    const limit = Math.max(1, Math.floor(config.limit));
    const windowMs = Math.max(1000, Math.floor(config.windowMs));
    const cutoff = nowMs - windowMs;

    if (buckets.size >= MAX_TRACKED_BUCKETS) {
      pruneExpired(nowMs, windowMs);
      while (buckets.size >= MAX_TRACKED_BUCKETS) {
        const oldestKey = buckets.keys().next().value;
        if (!oldestKey) break;
        buckets.delete(oldestKey);
      }
    }

    const existing = buckets.get(key) ?? [];
    const active = existing.filter((ts) => ts > cutoff);

    if (active.length >= limit) {
      buckets.set(key, active);
      const oldestActive = active[0] ?? nowMs;
      const retryMs = Math.max(1000, oldestActive + windowMs - nowMs);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryMs / 1000),
      };
    }

    active.push(nowMs);
    buckets.set(key, active);

    return {
      allowed: true,
      remaining: Math.max(0, limit - active.length),
      retryAfterSeconds: 0,
    };
  }

  function reset(): void {
    buckets.clear();
  }

  return { check, reset };
}

export const sharedApiRateLimiter = createSlidingWindowRateLimiter();
