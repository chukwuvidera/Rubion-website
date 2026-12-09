import "server-only";

/**
 * Server-side throttle for form endpoints (PRD §4.2, §6.4).
 * In-memory sliding window per IP + form. On serverless hosting each instance
 * keeps its own window, so this limits bursts rather than guaranteeing a global
 * cap; swap in a shared store (e.g. Upstash Redis) if abuse becomes a problem.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return false;
}
