import { Flagsmith } from "@flagsmith/nodejs";

const g = globalThis as unknown as { __fs?: Flagsmith };

export function fs(): Flagsmith {
  if (!g.__fs) {
    g.__fs = new Flagsmith({
      environmentKey: process.env.FLAGSMITH_SERVER_KEY!.trim(),
      enableEvents: true,
    });
  }
  return g.__fs;
}

export const PROMPT_FLAG = "review_prompt";
export const COPY_EVENT = "result_copied";

// Used only if Flagsmith is unreachable; such visitors are never enrolled in the experiment.
export const FALLBACK_PROMPT =
  "You are a senior engineer reviewing a pasted code snippet. Give the 2-3 most important improvements with short concrete fixes. Under 120 words, plain text.";

/** Visitor ids are random UUIDs generated in the browser. */
export const IDENTITY_RE = /^[A-Za-z0-9_-]{8,80}$/;

export function clientIp(req: Request): string {
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "local"
  );
}

const buckets = new Map<string, number[]>();
/**
 * Sliding-window limiter, best effort: state lives in one server instance's memory.
 * Key it on something the caller cannot cheaply rotate (the IP, or a constant for a global cap).
 */
export function rateLimited(key: string, max: number, windowMs = 60_000): boolean {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  }
  return hits.length > max;
}
