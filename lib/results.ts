import { admin, adminConfigured, ENV_KEY, EXPERIMENT_ID } from "@/lib/admin";

type Inference = { lift: number; ci_low: number; ci_high: number; chance_to_win: number };
type RawResults = {
  results?: {
    as_of?: string;
    payload?: {
      metrics?: {
        variants?: Record<string, { n: number; sum: number }>;
        inference?: Record<string, Inference>;
      }[];
    };
  };
};
type RawExperiment = { status?: string; rollout_decision?: string | null; hypothesis?: string };

export type Variant = {
  key: string;
  users: number;
  conversions: number;
  rate: number;
  lift?: number;
  ciLow?: number;
  ciHigh?: number;
  winProbability?: number;
};
export type War = {
  asOf: string | null;
  status: string;
  decision: string | null;
  hypothesis: string;
  seedUsers: number;
  variants: Variant[];
};

const TTL = 20_000;
let cache: { at: number; body: War } | null = null;
let inflight: Promise<War> | null = null;
let lastRefresh = 0;

async function build(): Promise<War> {
  const base = `environments/${ENV_KEY()}/experiments/${EXPERIMENT_ID()}`;
  // Flagsmith allows one results refresh per 5 minutes.
  if (Date.now() - lastRefresh > 5 * 60_000) {
    lastRefresh = Date.now();
    await admin(`${base}/results/refresh/`, { method: "POST" });
  }
  const [res, exp] = await Promise.all([
    admin<RawResults>(`${base}/results/`),
    admin<RawExperiment>(`${base}/`),
  ]);
  if (!res.ok || !res.json) throw new Error(`results ${res.status}`);

  const r = res.json.results;
  const m = r?.payload?.metrics?.[0];
  const variants = Object.entries(m?.variants ?? {}).map(([key, v]) => {
    const inf = m?.inference?.[key];
    return {
      key,
      users: v.n,
      conversions: v.sum,
      rate: v.n ? v.sum / v.n : 0,
      ...(inf && {
        lift: inf.lift,
        ciLow: inf.ci_low,
        ciHigh: inf.ci_high,
        winProbability: inf.chance_to_win,
      }),
    };
  });
  return {
    asOf: r?.as_of ?? null,
    status: exp.json?.status ?? "unknown",
    decision: exp.json?.rollout_decision ?? null,
    hypothesis: exp.json?.hypothesis ?? "",
    seedUsers: Number(process.env.SIM_SEED_USERS ?? 300),
    variants,
  };
}

/** Shared by the API route and the server-rendered War Room. Throws if Flagsmith is unreachable. */
export async function getResults(): Promise<War> {
  if (!adminConfigured()) throw new Error("not configured");
  // Every open page polls this: share one upstream fetch between all of them.
  if (cache && Date.now() - cache.at < TTL) return cache.body;
  try {
    inflight ??= build().finally(() => (inflight = null));
    const body = await inflight;
    cache = { at: Date.now(), body };
    return body;
  } catch (e) {
    console.error("results error", e);
    if (cache) return cache.body; // serve slightly stale data rather than fail
    throw e;
  }
}
