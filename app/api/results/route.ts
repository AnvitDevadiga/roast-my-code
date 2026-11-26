import { admin, adminConfigured, ENV_KEY, EXPERIMENT_ID } from "@/lib/admin";

type Inference = { lift: number; ci_low: number; ci_high: number; chance_to_win: number };
type Results = {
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
type Experiment = { status?: string; rollout_decision?: string | null; hypothesis?: string };

const TTL = 20_000;
let cache: { at: number; body: unknown } | null = null;
let inflight: Promise<unknown> | null = null;
let lastRefresh = 0;

async function build() {
  const base = `environments/${ENV_KEY()}/experiments/${EXPERIMENT_ID()}`;
  // Flagsmith allows one results refresh per 5 minutes.
  if (Date.now() - lastRefresh > 5 * 60_000) {
    lastRefresh = Date.now();
    await admin(`${base}/results/refresh/`, { method: "POST" });
  }
  const [res, exp] = await Promise.all([
    admin<Results>(`${base}/results/`),
    admin<Experiment>(`${base}/`),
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
    variants,
  };
}

export async function GET() {
  if (!adminConfigured()) {
    return Response.json({ error: "Live results are not configured." }, { status: 503 });
  }
  // Every visitor's results page polls this: share one upstream fetch between all of them.
  if (cache && Date.now() - cache.at < TTL) return Response.json(cache.body);
  try {
    inflight ??= build().finally(() => (inflight = null));
    const body = await inflight;
    cache = { at: Date.now(), body };
    return Response.json(body);
  } catch (e) {
    console.error("results error", e);
    if (cache) return Response.json(cache.body); // serve slightly stale data rather than fail
    return Response.json({ error: "Results are temporarily unavailable." }, { status: 502 });
  }
}
