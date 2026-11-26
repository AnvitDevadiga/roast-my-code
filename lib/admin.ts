// Server-only helpers for the Flagsmith Admin API (needs an Organisation API key).
const BASE = "https://api.flagsmith.com/api/v1";
export const ENV_KEY = () => process.env.NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_ID!.trim();
export const EXPERIMENT_ID = () => (process.env.EXPERIMENT_ID ?? "538").trim();
export const SAVAGE_OPTION_ID = () => (process.env.WINNER_OPTION_ID ?? "37013").trim();

export function adminConfigured() {
  return Boolean(process.env.FLAGSMITH_ADMIN_KEY?.trim());
}

export async function admin<T = unknown>(path: string, init: RequestInit = {}) {
  const res = await fetch(`${BASE}/${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      authorization: `Api-Key ${process.env.FLAGSMITH_ADMIN_KEY!.trim()}`,
      "content-type": "application/json",
      ...init.headers,
    },
  });
  const text = await res.text();
  let json: T | null = null;
  try {
    json = JSON.parse(text) as T;
  } catch {}
  return { ok: res.ok, status: res.status, json, text };
}
