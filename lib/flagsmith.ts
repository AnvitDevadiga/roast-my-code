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

// Used only if Flagsmith is unreachable.
export const FALLBACK_PROMPT =
  "You are a senior engineer reviewing a pasted code snippet. Give the 2-3 most important improvements with short concrete fixes. Under 120 words, plain text.";

const buckets = new Map<string, number[]>();
/** Tiny in-memory sliding-window limiter: best effort on serverless, plus Groq's own limits. */
export function rateLimited(key: string, max = 8, windowMs = 60_000): boolean {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  buckets.set(key, hits);
  return hits.length > max;
}
