const globalStore = globalThis.__kkbRateLimit || new Map();
globalThis.__kkbRateLimit = globalStore;

/**
 * Simple sliding-window in-memory rate limiter.
 * Returns { allowed: boolean, remaining: number, retryAfterSeconds: number }.
 */
export function checkRateLimit(key, { limit = 5, windowMs = 15 * 60 * 1000 } = {}) {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (globalStore.get(key) || []).filter((ts) => ts > windowStart);

  if (timestamps.length >= limit) {
    const oldest = timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    globalStore.set(key, timestamps);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  timestamps.push(now);
  globalStore.set(key, timestamps);

  // Opportunistic cleanup to prevent unbounded memory growth
  if (globalStore.size > 5000) {
    for (const [entryKey, list] of globalStore.entries()) {
      if (!list.some((ts) => ts > windowStart)) {
        globalStore.delete(entryKey);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, limit - timestamps.length),
    retryAfterSeconds: 0,
  };
}

export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}
